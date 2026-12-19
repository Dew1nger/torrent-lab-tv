'use strict';
const fs=require('node:fs'),path=require('node:path');
for(const kind of ['home','public']){
  const file=version=>path.join(__dirname,'torrent-lab-tv-'+kind+'-3.2.0-rc.'+version+'.js');
  // Keep the installed strict audio policy, including the same gate on launch.
  let s=fs.readFileSync(file(4),'utf8').replace(/\r/g,'').replaceAll('3.2.0-rc.4','3.2.0-rc.6');
  if(kind==='public'){
    const home=fs.readFileSync(file(4).replace('tv-public-','tv-home-'),'utf8').replace(/\r/g,'');
    const block=/      function seriesFiles\([\s\S]*?(?=      async function openSeriesFile\()/;
    s=s.replace(block,()=>home.match(block)[0]);
  }
  s=require('./history.cjs')(require('./ui.cjs')(s,kind),kind);
  function edit(a,b){
    if(s.split(a).length!==2)throw Error(kind+' ambiguous or missing: '+a.slice(0,100));
    s=s.replace(a,()=>b);
  }
  const shared=Object.values(require('./sync.cjs')).map(f=>f.toString()).join('\n').replace(/\r/g,'');
  edit('  function playbackServices(L){',shared+'\n  function playbackServices(L){');
  edit('return await r.json();',"if(path==='/viewed'&&data&&data.action==='set')return true;\n      return await r.json();");
  edit('state:labState(storage),history:null','state:scopedLabState(L,storage),server:serverHistory(L),history:null');
  edit('services.state.remember(card,item,row,{seconds:progress.time,percent:progress.percent});',
    `services.state.remember(card,item,row,{seconds:progress.time,duration:progress.duration,percent:progress.percent});
      services.server.record(card,item,row,progress,session);`);
  edit('watched:!!(prior.watched||(percent>=90&&percent<=100))',
    `duration:Number(position&&position.duration)||prior.duration||0,
          watched:Number.isFinite(percent)?percent>=90&&percent<=100:!!prior.watched`);
  edit('var parts=[\'Продолжить\'];',"var parts=[last&&last.watched?'Просмотрено':'Продолжить'];");
  edit('if(isFinite(s)&&s>0){','if(isFinite(s)&&s>0&&!last.watched){');
  edit('var meta=typeof L.Timeline.link===', 'var meta=!arguments[6]&&typeof L.Timeline.link===');
  edit('function playbackProgress(L,item,file,card,season,episode){','function playbackProgress(L,item,file,card,season,episode,ambiguous){');
  edit('var meta=!arguments[6]','var meta=!ambiguous');
  edit('var data=releaseEpisodeRows(L,files,movie,o.title,chosenSeason), meta=Object.create(null);',
    `var data=releaseEpisodeRows(L,files,movie,o.title,chosenSeason), meta=Object.create(null);
          var serverTimes=Object.create(null), scope=historyProfile(L);
          var remote=services.server.load(o.hash,ctl.signal);`);
  edit('function initial(){',`function point(r){
            var t=playbackProgress(L,o,r.file,movie,r.season,r.episode,r.ambiguous);
            var entry=saved.episode(movie,o.hash,r);
            return resumePoint(t,entry,0);
          }
          function completed(r,t){
            return t&&(t.updated>0||t.time>0||t.percent>0)?watchedFromTimeline(t):saved.watched(movie,r);
          }
          function initial(){`);
  edit(`if(exactIndex>=0)return exactIndex;
            var first=data.rows.findIndex(function(r){
              var entry=saved.episode(movie,o.hash,r);
              return !(entry&&entry.watched)&&!saved.watched(movie,r)&&!watchedFromTimeline(playbackProgress(L,o,r.file,movie,r.season,r.episode));
            });`,
    `if(exactIndex>=0){
              var last=data.rows[exactIndex];
              if(!completed(last,point(last))||last.ambiguous)return exactIndex;
              var next=data.rows[exactIndex+1];
              if(next&&!next.ambiguous&&next.season===last.season&&next.episode===last.episode+1&&!completed(next,point(next)))return exactIndex+1;
              return exactIndex;
            }
            var first=data.rows.findIndex(function(r){return !completed(r,point(r));});`);
  edit(`var entry=saved.episode(movie,o.hash,row);
            var watched=(entry&&entry.watched)||saved.watched(movie,row)||watchedFromTimeline(playbackProgress(L,o,row.file,movie,row.season,row.episode));`,
    `var t=point(row), watched=completed(row,t);
            var remoteTime=serverTimes[row.file.id];
            if(!watched&&t&&t.time>0)label+=' · '+continueLabel({seconds:t.time});
            else if(!watched&&remoteTime&&t&&!t.updated)label+=' · TorrServer '+continueLabel({seconds:remoteTime}).split(' · ').pop();`);
  edit('entry.f=function(){\n                openSeriesFile(o,row,files,data.maps[row.season],function(){',
    `entry.f=function(){
                if(scope!==historyProfile(L))return backToReleaseList();
                var t=point(row), sec=serverTimes[row.file.id];
                function launch(serverTime){
                  if(scope!==historyProfile(L))return backToReleaseList();
                  openSeriesFile(o,row,files,data.maps[row.season],function(){`);
  edit('},backToReleaseList);\n              };',`},backToReleaseList,false,serverTime);
                }
                if(sec&&t&&!t.updated&&!t.time&&!t.percent&&!completed(row,t)){
                  show('Позиция общего TorrServer',[
                    {t:continueLabel({seconds:sec}),f:function(){launch(sec);}},
                    {t:'С начала',f:function(){launch(0);}}
                  ],function(){choose(row.file.id);},true);
                }else launch(0);
              };`);
  edit('function metadata(payload){',`remote.then(function(times){
            if(ctl.signal.aborted||scope!==historyProfile(L))return;
            serverTimes=times;
            if(started&&Object.keys(times).length)metadata(null);
          });
          function metadata(payload){`);
  edit('timer=setTimeout(open,1500);','timer=setTimeout(open,240);');
  edit('async function openSeriesFile(o,row,files,nativeMap,reopen,backToList,continueExisting){',
       'async function openSeriesFile(o,row,files,nativeMap,reopen,backToList,continueExisting,serverTime){');
  edit('var timeline=playbackProgress(L,o,x.file,movie,season,x.episode);',
    `var timeline=playbackProgress(L,o,x.file,movie,season,x.episode,row.ambiguous);
            var localEntry=saved.episode(movie,o.hash,{file:x.file,season:season,episode:x.episode,ambiguous:row.ambiguous});
            timeline=resumePoint(timeline,localEntry,x.file.id===file.id?serverTime:0);`);
  s=s.replaceAll('openSeriesFile(o,row,files,nativeMap,reopen,backToList,true);','openSeriesFile(o,row,files,nativeMap,reopen,backToList,true,serverTime);')
     .replaceAll('openSeriesFile(o,row,files,nativeMap,reopen,backToList);','openSeriesFile(o,row,files,nativeMap,reopen,backToList,false,serverTime);');
  edit('back:function(){L.Activity.backward();if(Screen.returnFocus)', 'back:function(){if(Screen.onLeave)Screen.onLeave();L.Activity.backward();if(Screen.returnFocus)');
  edit('},onDestroy:function(){if(ownObservation)ownObservation.abort();if(request)request.abort();}};',
    `},onLeave:function(){
            if(ownObservation)ownObservation.abort();
            if(request)request.abort();
            if(fileRequest)fileRequest.abort();
          },onDestroy:function(){this.onLeave();}};`);
  edit('var fileFailures=Object.create(null);','var fileRequest=null, fileFailures=Object.create(null);');
  edit("if(loading)L.Loading.start(function(){ctl.abort();},'Получаю список серий…');",
    "if(fileRequest)fileRequest.abort();fileRequest=ctl;\n        if(loading)L.Loading.start(function(){ctl.abort();},'Получаю список серий…');");
  edit("function metadata(payload){","function metadata(payload){\n            if(ctl.signal.aborted||scope!==historyProfile(L)||screen&&screen.dead)return;");
  edit("if(started)return;\n            if(ctl.signal.aborted||", "if(started)return;\n            if(scope!==historyProfile(L)||ctl.signal.aborted||");
  edit('var stateKey=','var resumeMarkers=new WeakMap();\n    var stateKey=');
  edit('var handler=t.handler;',`var handler=t.handler;
      if(!s.nativeFilm&&t.time>0&&!t.updated)resumeMarkers.set(t,{session:s,marker:marker});`);
  edit('var result;\n        handlerDepth++;',`if(active!==s||s.scope!==historyProfile(L)||!s.scope)return;
        if(!progress&&Number(p)===100&&Number(time)===0&&Number(duration)===0)return;
        var result;
        handlerDepth++;`);
  edit('try{result=handler.apply(this,arguments);}',`try{result=progress&&progress.ended?handler.call(this,100,marker.time,marker.duration):handler.apply(this,arguments);}`);
  edit('var progress=m&&validUpdate(s,m,p), change=p;',
    `var progress=m&&validUpdate(s,m,p), change=p;
        if(m&&!progress&&!p.received&&Number(p.percent)===100&&Number(p.time)===0&&Number(p.duration)===0)return;`);
  edit('else if(meta)change=Object.assign({},p,meta);',`else{
            if(meta)change=Object.assign({},p,meta);
            if(progress.ended)change=Object.assign({},change,{time:m.time,duration:m.duration});
          }`);
  edit('if(entries.some(function(x){return x.hash===s.current;}))active={',
       'if(entries.some(function(x){return x.hash===s.current;}))active={restored:true,');
  edit('    revive();',`    revive();
    // Android reads the same timeline object again immediately before opening
    // ViMu. Only supply a fallback for that exact object, never for a raw hash.
    var originalView=L.Timeline&&L.Timeline.view;
    if(typeof originalView==='function')try{
      L.Timeline.view=function(hash,meta){
        var t=originalView.apply(this,arguments), x=meta&&resumeMarkers.get(meta);
        if(!x||!t||x.session!==active||active.scope!==historyProfile(L)||active.until<=now()||
           x.marker.hash!==hash||active.launched||t.updated||t.time||t.percent)return t;
        return Object.assign({},t,{time:x.marker.time,duration:x.marker.duration,percent:x.marker.percent});
      };
    }catch(_){}
    // Reload destroys Android's in-memory timeCallback map. Recover only an
    // exact, once-only callback for a persisted, still-live Lab session.
    var android=L.Android, originalCall=android&&android.timeCall;
    if(typeof originalCall==='function'&&typeof originalUpdate==='function')try{
      android.timeCall=function(p){
        var s=active, m=s&&s.restored&&s.launched&&s.scope===historyProfile(L)&&s.until>now()&&p&&
          s.entries.find(function(x){return x.hash===p.hash&&!x.returned;});
        var result=originalCall.apply(this,arguments);
        if(m&&active===s&&validUpdate(s,m,p)){
          m.returned=true;
          L.Timeline.update({hash:m.hash,percent:p.percent,time:p.time,duration:p.duration,profile:m.profile});
        }
        return result;
      };
    }catch(_){}`);
  edit('if(marker)marker.seen=x.seen===true;', 'if(marker){marker.seen=x.seen===true;marker.returned=x.returned===true;}');
  edit("if(e.type==='list_close'){moviePending=null;return;}",`if(e.type==='list_close'){moviePending=null;return;}
      // Lampa imports server times while constructing the native movie list.
      // Keep local progress (including a dated reset) for this Lab request.
      if(e.type==='list_open'&&moviePending.until>now()&&e.params&&Array.isArray(e.params.viewed)&&
         Array.isArray(e.items)&&identity(e.params.movie)===identity(moviePending.card)&&
         L.Torserver&&typeof L.Torserver.parse==='function'&&L.Timeline&&L.Timeline.view){
        var byId=new Map();
        e.items.forEach(function(f){if(f)byId.set(Number(f.id),f);});
        e.params.viewed=e.params.viewed.map(function(v){
          if(!v||v.hash!==moviePending.item.hash||!(v.timecode>0))return v;
          var f=byId.get(Number(v.file_index));
          if(!f)return v;
          try{
            var info=L.Torserver.parse({movie:e.params.movie,files:e.items,filename:f.path_human,path:f.path,
              is_file:/[.](vob|m2ts)$/i.test(f.path)});
            var meta=info.by_title&&!info.serial&&L.Timeline.link?L.Timeline.link(e.params.movie):null;
            var t=L.Timeline.view(info.hash,meta);
            if(t&&(t.updated>0||t.time>0||t.percent>0))return Object.assign({},v,{timecode:0});
          }catch(_){}
          return v;
        });
      }`);
  edit('if(active!==s||s.scope!==historyProfile(L)||!s.scope)return;',`if(s.scope!==historyProfile(L))return;
        if(!s.scope)return handler.apply(this,arguments);
        if(active!==s)return;`);
  edit("if(!progress&&Number(p)===100&&Number(time)===0&&Number(duration)===0)return;",
    `if(!progress&&s.until>now()&&(!Number.isFinite(Number(time))||!Number.isFinite(Number(duration))||
          Number(time)<0||Number(duration)<0||Number(time)>Number(duration)+.5||
          Number(time)===0&&Number(duration)===0))return;`);
  edit("if(first||changedItem||Math.abs(progress.time-m.lastSavedTime)>=5", "if(first||changedItem||direct||Math.abs(progress.time-m.lastSavedTime)>=5");
  edit("var s=Math.floor(Number(last&&last.seconds)||0);","var s=Math.round(Number(last&&last.seconds)||0);");
  edit("return L.Timeline.view(item.hash+':'+file.id,meta);",`var exact=L.Timeline.view(item.hash+':'+file.id,meta);
      // The standard episode card and this file can have different hashes.
      // Compare only linked episodes. Preserve this file's handler and identity.
      if(exact&&meta&&typeof L.Timeline.watchedEpisode==='function'&&
         Number.isInteger(season)&&Number.isInteger(episode)&&episode>0){
        try{
          var linked=L.Timeline.watchedEpisode(nativeCard,season,episode,true);
          if(linked&&linked.hash!==exact.hash&&linked.updated>Number(exact.updated||0)&&
             (linked.profile==null||exact.profile==null||Number(linked.profile)===Number(exact.profile))&&
             Number.isFinite(linked.time)&&linked.time>=0&&Number.isFinite(linked.percent)&&linked.percent>=0&&linked.percent<=100)
            return Object.assign({},exact,{updated:linked.updated,time:linked.time,duration:linked.duration,percent:linked.percent});
        }catch(_){}
      }
      return exact;`);
  edit("if(!s.nativeFilm&&t.time>0&&!t.updated)resumeMarkers.set(t,{session:s,marker:marker});",
       "if(!s.nativeFilm&&(t.updated||t.time>0||t.percent>0))resumeMarkers.set(t,{session:s,marker:marker,updated:t.updated||0});");
  edit("x.marker.hash!==hash||active.launched||t.updated||t.time||t.percent)return t;",
       "x.marker.hash!==hash||active.launched||(x.updated?x.updated<=Number(t.updated||0):t.updated||t.time||t.percent))return t;");
  edit("return {key:'lab-continue',t:continueLabel(last),f:function(){",`var label=continueLabel(last);
        if(serial&&last&&last.file>0){
          var ambiguous=String(previous.episodeKey).split(':').length>2;
          var t=resumePoint(playbackProgress(L,item,{id:last.file},movie,last.season,last.episode,ambiguous),last,0);
          if(t){
            label=continueLabel(Object.assign({},last,{seconds:t.time,watched:watchedFromTimeline(t)}));
            if(t.updated>0&&!t.time&&!t.percent)label=label.replace('Продолжить','Выбрать серию');
          }
        }
        return {key:'lab-continue',t:label,f:function(){`);
  edit("var remote=services.server.load(o.hash,ctl.signal);","var remote=services.server.load(o.hash,ctl.signal), remoteReady=false;");
  edit('serverTimes=times;', 'remoteReady=true;serverTimes=times;');
  edit('var t=point(row), sec=serverTimes[row.file.id];',`var t=point(row);
                if(!remoteReady&&t&&!t.time&&!t.percent&&!t.updated){
                  remote.then(function(){
                    if(ctl.signal.aborted||scope!==historyProfile(L)||screen&&!screen.isActive())return;
                    entry.f();
                  });
                  return;
                }
                var sec=serverTimes[row.file.id];`);
  edit("if(ctl.signal.aborted||scope!==historyProfile(L))return;\n            remoteReady=true;serverTimes=times;",
    "remoteReady=true;\n            if(ctl.signal.aborted||scope!==historyProfile(L))return;\n            serverTimes=times;");
  edit("if(scope!==historyProfile(L))return backToReleaseList();\n                var t=point(row);",
    "if(ctl.signal.aborted||scope!==historyProfile(L))return backToReleaseList();\n                var t=point(row);");
  edit('row.ambiguous=!!row.key&&flat[row.key]>1;', 'row.ambiguous=row.numbers.length>1||!!row.key&&flat[row.key]>1;');
  edit('if(!next)break;\n      if(!used[next.id])',`if(!next||readEpisodeMarkers(next.path||next.name).some(function(m){return m.episodes.length>1;}))break;
      if(!used[next.id])`);
  edit("if(!digest)return function(){};\n      var bound=[];",`if(!digest)return function(){};
      // Keep trackers only in memory. A restored session uses the hash.
      if(item.magnet&&infoHash(item.magnet)===digest.hash)
        Object.defineProperty(digest,'magnet',{value:item.magnet,enumerable:false});
      var bound=[];`);
  edit('module.exports={releaseSeasons:', 'module.exports={serverHistory,scopedLabState,resumePoint,continueLabel,playbackServices,releaseSeasons:');
  new (require('node:vm').Script)(s);
  fs.writeFileSync(file(6),s);
}
