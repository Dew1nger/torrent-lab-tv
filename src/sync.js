function serverHistory(L) {
  var pending=new Map(), saving=false, persisted=new Map(), savingDb=new Set();
  function enabled(name){
    try{
      var store=L.Storage, value=store.get(name);
      if(value==null&&store.field)value=store.field(name);
      return /^(true|1)$/.test(String(value))&&!!playbackBase(true);
    }catch(_){return false;}
  }
  function valid(h){return typeof h==='string'&&/^[a-f0-9]{40}$/.test(h);}
  async function load(hash,signal){
    var map=Object.create(null);
    if(!valid(hash)||!enabled('torrserver_tracktimecode'))return map;
    try{
      var rows=await json('/viewed',{action:'list',hash:hash},1800,signal);
      if(Array.isArray(rows))rows.forEach(function(r){
        if(r&&r.hash===hash&&Number.isSafeInteger(r.file_index)&&r.file_index>0&&
          Number.isFinite(r.timecode)&&r.timecode>0&&r.timecode<=864000)
          map[r.file_index]=Math.round(r.timecode);
      });
    }catch(_){}
    return map;
  }
  // Serialize writes. MatriX.150 replaces a map for the entire torrent on every set.
  async function flush(){
    if(saving)return;
    saving=true;
    try{
      while(pending.size){
        var key=pending.keys().next().value, job=pending.get(key);
        pending.delete(key);
        if(job.scope!==historyProfile(L)||!enabled('torrserver_tracktimecode'))continue;
        try{await json('/viewed',job.data,2300);}
        catch(_){
          if(!job.retry&&!pending.has(key)){
            job.retry=true;pending.set(key,job);
            await new Promise(function(done){setTimeout(done,350);});
          }
        }
      }
    }finally{saving=false;}
  }
  async function saveRelease(card,item,session){
    if(!enabled('torrserver_savedb')||persisted.get(item.hash)===session.started&&persisted.has(item.hash)||savingDb.has(item.hash))return;
    savingDb.add(item.hash);
    try{
      // Re-add an already loaded torrent only after actual progress. Never use
      // "set": it overwrites existing custom titles, artwork and categories.
      var movie={};
      ['id','source','media_type','name','original_name','poster_path','first_air_date','number_of_seasons'].forEach(function(k){
        if(typeof card[k]==='string'||typeof card[k]==='number')movie[k]=card[k];
      });
      var payload={action:'add',link:item.magnet&&infoHash(item.magnet)===item.hash?item.magnet:'magnet:?xt=urn:btih:'+item.hash,
        save_to_db:true,category:'tv',title:'[LAMPA] '+String(item.title||card.name||'').slice(0,200),
        poster:card.img||'',data:JSON.stringify({lampa:true,movie:movie})};
      for(var attempt=0;attempt<2;attempt++){
        if(attempt)await new Promise(function(done){setTimeout(done,750);});
        if(session.scope!==historyProfile(L)||!enabled('torrserver_savedb'))break;
        try{
          var result=await json('/torrents',payload,6500);
          if(result&&result.hash===item.hash){
            persisted.set(item.hash,session.started);
            if(persisted.size>100)persisted.delete(persisted.keys().next().value);
            break;
          }
        }catch(_){}
      }
    }catch(_){}finally{savingDb.delete(item.hash);}
  }
  function record(card,item,row,progress,session){
    if(!session||!session.launched||!session.scope||session.scope!==historyProfile(L)||!item||!valid(item.hash))return;
    var file=Number(row&&row.file&&row.file.id), sec=Math.round(progress.time);
    if(!Number.isSafeInteger(file)||file<1||!Number.isSafeInteger(sec)||sec<=0||sec>864000||
      !(progress.duration>0&&progress.time<=progress.duration+.5))return;
    if(isSeriesCard(card))saveRelease(card,item,session);
    if(!enabled('torrserver_tracktimecode'))return;
    pending.set(item.hash+':'+file,{scope:session.scope,data:{action:'set',hash:item.hash,file_index:file,timecode:sec}});
    flush();
  }
  return {load:load,record:record};
}
function scopedLabState(L,storage){
  var active,scope,ownerKey='labtv_v5_owner';
  function current(){
    var next=historyProfile(L);
    if(active&&scope===next)return active;
    scope=next;
    var legacy=false;
    try{
      if(scope&&storage){
        var owner=storage.getItem(ownerKey);
        if(!owner&&scope!=='guest'){
          storage.setItem(ownerKey,scope);owner=scope;
        }
        legacy=owner===scope;
      }
    }catch(_){}
    // Existing v5 belongs to the first signed-in profile. Guests never see it.
    var suffix=legacy?'':':'+scope;
    active=labState(scope&&storage?{
      getItem:function(k){return storage.getItem(k+suffix);},
      setItem:function(k,v){storage.setItem(k+suffix,v);}
    }:null);
    return active;
  }
  var api={};
  ['key','getQuality','setQuality','release','openedBefore','watched','lastEpisode','episode','remember'].forEach(function(k){
    api[k]=function(){var state=current();return state[k].apply(state,arguments);};
  });
  return api;
}
function resumePoint(timeline,entry,server){
  if(!timeline)return null;
  // A dated zero is an explicit reset. A linked native Timeline outranks the
  // local fallback, and the shared server has no timestamps for comparisons.
  if(timeline.updated>0||timeline.time>0||timeline.percent>0)return timeline;
  var t=Number(entry&&entry.seconds), duration=Number(entry&&entry.duration);
  if(entry&&entry.watched)return Object.assign({},timeline,{percent:100});
  if(!(t>0&&t<=864000)){t=Number(server);duration=0;}
  if(!(t>0&&t<=864000))return timeline;
  var known=duration>=t&&duration<=864000;
  return Object.assign({},timeline,{time:t,duration:known?duration:0,percent:known?Math.min(100,t*100/duration):0});
}
  function playbackServices(L){
    if(root.torrentLabBridgeServices)return root.torrentLabBridgeServices;
    var storage;
    try{storage=root.localStorage;}catch(_){}
    var services={state:scopedLabState(L,storage),server:serverHistory(L),history:null,onDirectProgress:null,watchJournal:localWatchJournal(storage)};
    services.history=installPlaybackHistory(L,function(card,item,row,progress,direct,session){
      services.state.remember(card,item,row,{seconds:progress.time,duration:progress.duration,percent:progress.percent});
      services.server.record(card,item,row,progress,session);
      services.watchJournal.remember(historyProfile(L),card,row,progress,session);
      if(direct&&services.onDirectProgress)services.onDirectProgress(card,item);
    },storage);
    root.torrentLabBridgeServices=services;
    return services;
  }
