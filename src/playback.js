  function installPlaybackHistory(L,onProgress,storage){
    var active=null, moviePending=null, handlerDepth=0, originalUpdate=L.Timeline&&L.Timeline.update;
    var resumeMarkers=new WeakMap();
    var stateKey='labtv_pending_playback_v1', maxAge=6*60*60*1000;
    function now(){return Date.now();}
    function clean(s,n){return typeof s==='string'?s.slice(0,n):'';}
    function validHash(s){return typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);}
    function timelineKey(s){return typeof s==='string'&&/^[a-z0-9_:-]{1,128}$/i.test(s)&&s!=='0';}
    function integer(n,lo){
      return n!=null&&n!==''&&Number.isSafeInteger(Number(n))&&Number(n)>=lo?Number(n):null;
    }
    function cardData(card){
      var copy={};card=card||{};
      ['id','source','media_type','name','original_name','title','original_title','poster_path','backdrop_path',
        'release_date','first_air_date','img','year','number_of_seasons'].forEach(function(k){
        if(k==='img'){
          var artwork=episodeArt({},card).url;
          if(artwork)copy.img=artwork;
        }else if(typeof card[k]==='string')copy[k]=clean(card[k],200);
        else if(typeof card[k]==='number'&&Number.isFinite(card[k]))copy[k]=card[k];
      });
      if(isSeriesCard(card)){
        copy.media_type='tv';
        if(!copy.original_name)copy.original_name=copy.name||copy.original_title||copy.title||'series';
      }
      return copy;
    }
    function identity(card){
      var source=String(card&&card.source||'tmdb').toLowerCase();
      return (source==='cub'?'tmdb':source)+':'+(isSeriesCard(card)?'tv':'movie')+':'+
        String(card&&(card.id||(card.original_name||card.original_title||card.name||card.title||'')+':'+
          (card.first_air_date||card.release_date||card.year||''))||'').trim().toLowerCase();
    }
    function itemData(item){
      if(!item||!validHash(item.hash))return null;
      return {hash:item.hash,title:clean(item.title,200)};
    }
    function markerRow(file,season,episode,ambiguous){
      var id=integer(file,0);
      return id===null?null:{file:{id:id},season:integer(season,0),episode:integer(episode,1),ambiguous:ambiguous===true};
    }
    function makeMarker(entry,asRow){
      var t=entry&&entry.timeline;
      if(!t||!timelineKey(t.hash))return null;
      var duration=Number(t.duration)||0,time=Number(t.time)||0,percent=Number(t.percent)||0;
      return {hash:t.hash,row:asRow,time:time,duration:duration,percent:percent,
        profile:integer(t.profile,0),seen:false,lastSavedTime:time};
    }
    function storePending(s){
      try{
        if(!storage)return;
        if(!s||!s.launched){if(typeof storage.removeItem==='function')storage.removeItem(stateKey);return;}
        var data=JSON.stringify(s);
        if(data.length<=24000)storage.setItem(stateKey,data);
      }catch(_){}
    }
    function revive(){
      try{
        var raw=storage&&storage.getItem(stateKey),s=raw&&raw.length<=24000&&JSON.parse(raw);
        if(!s||!s.launched||!(s.until>now()&&s.until<=now()+maxAge)||!Array.isArray(s.entries)||
          s.entries.length<1||s.entries.length>31||!timelineKey(s.current)||!s.card||
          !(s.started<=now()&&s.started>=s.until-maxAge))return;
        var item=itemData(s.item);
        if(!item)return;
        var entries=s.entries.map(function(x){
          if(!x||!timelineKey(x.hash))return null;
          var row=x.row&&x.row.file?markerRow(x.row.file.id,x.row.season,x.row.episode,x.row.ambiguous):null;
          var marker=makeMarker({timeline:x},row);
          if(marker){marker.seen=x.seen===true;marker.returned=x.returned===true;}
          return marker;
        }).filter(Boolean);
        if(s.scope!==historyProfile(L)){storePending(null);return;}
        if(entries.some(function(x){return x.hash===s.current;}))active={restored:true,
          item:item,card:cardData(s.card),entries:entries,current:s.current,
          nativeFilm:s.nativeFilm===true,bookmarked:s.bookmarked===true,
          started:s.started,until:s.until,launched:true,scope:typeof s.scope==='string'?s.scope:''
        };
      }catch(_){}
    }
    function stop(s){
      if(active===s){active=null;storePending(null);}
    }
    function linked(s,marker){
      if(!L.Timeline||typeof L.Timeline.link!=='function')return null;
      var r=marker.row;
      if(isSeriesCard(s.card)&&(!r||r.ambiguous||r.season===null||r.episode===null))return null;
      try{return L.Timeline.link(s.card,r&&r.season,r&&r.episode);}catch(_){return null;}
    }
    function validUpdate(s,m,p){
      if(!p||p.received||p.time==null||p.time===''||p.time<0||
        p.updated!=null&&Number(p.updated)<s.started)return null;
      var time=Number(p.time),duration=Number(p.duration),percent=p.percent!=null&&p.percent!==''?Number(p.percent):NaN;
      if(!Number.isFinite(time)||!Number.isFinite(duration)||duration<0||time>duration+.5)return null;
      if(p.profile!=null&&m.profile!==null&&Number(p.profile)!==m.profile)return null;
      if(!s.scope)return null;
      if(!Number.isFinite(percent))percent=duration>0?100*time/duration:0;
      if(percent<0||percent>100)return null;
      // Android may mark previous playlist entries at 100/0/0 before the returned item.
      // Only accept that event for the currently identified item, not an unopened sibling.
      var ended=time===0&&duration===0&&percent===100&&s.current===m.hash;
      if(time===0&&(!ended||!m.seen))return null;
      // Opening/closing a resumed player without playback often repeats the cached position.
      if(ended&&m.percent>=100||!ended&&Math.abs(time-m.time)<0.51&&(!m.seen||percent===m.percent))return null;
      return {time:time,duration:duration,percent:percent,ended:ended};
    }
    function confirm(s,m,progress,direct){
      if(active!==s||s.scope!==historyProfile(L))return;
      s.launched=true;
      var changedItem=s.current!==m.hash;
      s.current=m.hash;
      var previousPercent=m.percent;
      var first=!m.seen;
      if(progress.ended&&m.time>0&&m.duration>0){
        progress=Object.assign({},progress,{time:m.time,duration:m.duration});
      }
      m.seen=true;m.time=progress.time;m.duration=progress.duration;m.percent=progress.percent;
      if(!s.bookmarked&&!s.nativeFilm&&s.card.id&&L.Favorite&&typeof L.Favorite.add==='function'){
        try{L.Favorite.add('history',s.card,100);s.bookmarked=true;}catch(_){}
      }
      if(first||changedItem||direct||Math.abs(progress.time-m.lastSavedTime)>=5||progress.percent>=90&&previousPercent<90||progress.ended){
        m.lastSavedTime=progress.time;
        if(typeof onProgress==='function')try{onProgress(s.card,s.item,m.row,progress,direct===true,
          {scope:s.scope,started:s.started,marker:m.hash,launched:s.launched===true});}catch(_){}
        storePending(s);
      }
    }
    function bindHandler(entry,s,marker){
      var t=entry&&entry.timeline;
      if(!t||typeof t.handler!=='function'||!marker)return;
      var handler=t.handler;
      if(!s.nativeFilm&&(t.updated||t.time>0||t.percent>0))resumeMarkers.set(t,{session:s,marker:marker,updated:t.updated||0});
      t.handler=function(p,time,duration){
        var progress=active===s&&s.scope===historyProfile(L)&&s.until>now()?validUpdate(s,marker,{percent:p,time:time,duration:duration}):null;
        if(s.scope!==historyProfile(L))return;
        if(!s.scope)return handler.apply(this,arguments);
        if(active!==s)return;
        if(!progress&&s.until>now())return;
        var result;
        handlerDepth++;
        try{result=progress&&progress.ended?handler.call(this,100,marker.time,marker.duration):handler.apply(this,arguments);}finally{handlerDepth--;}
        if(progress)confirm(s,marker,progress,false);
        return result;
      };
    }
    function begin(item,card,files,asMovie,ambiguous){
      var digest=itemData(item),markers=[],seen=new Set();
      if(!digest)return function(){};
      // Keep trackers only in memory. A restored session uses the hash.
      if(item.magnet&&infoHash(item.magnet)===digest.hash)
        Object.defineProperty(digest,'magnet',{value:item.magnet,enumerable:false});
      var bound=[];
      (files||[]).slice(0,31).forEach(function(entry){
        var mark=makeMarker(entry,ambiguous&&asMovie?null:markerRow(entry.id,entry.season,entry.episode,ambiguous&&!asMovie));
        if(!mark||seen.has(mark.hash))return;
        seen.add(mark.hash);markers.push(mark);bound.push([entry,mark]);
      });
      if(!markers.length)return function(){};
      if(active)stop(active);
      var started=now();
      var s=active={item:digest,card:cardData(card),entries:markers,current:markers[0].hash,
        nativeFilm:asMovie===true,bookmarked:false,started:started,until:started+maxAge,launched:false,scope:historyProfile(L)};
      bound.forEach(function(a){bindHandler(a[0],s,a[1]);});
      return function(){stop(s);};
    }
    function doesMatch(s,data){
      return !!(data&&data.torrent_hash&&s.item.hash===String(data.torrent_hash).toLowerCase()&&
        data.card&&identity(data.card)===identity(s.card)&&data.timeline&&s.entries.some(function(m){return m.hash===data.timeline.hash;}));
    }
    // Augment ONLY a confirmed, scoped playback event before the upstream update so
    // native storage, premium timeline sync and the non-premium 90% gate still own the write.
    if(typeof originalUpdate==='function')try{
      L.Timeline.update=function(p){
        var s=active, m=s&&s.launched&&s.scope===historyProfile(L)&&s.until>now()&&p&&s.entries.find(function(x){return x.hash===p.hash;});
        var progress=m&&validUpdate(s,m,p), change=p;
        if(m&&!progress&&!p.received&&Number(p.percent)===100&&Number(p.time)===0&&Number(p.duration)===0)return;
        if(progress){
          var meta=linked(s,m);
          if(meta&&p.card&&p.card!==meta.card)progress=null;
          else{
            if(meta)change=Object.assign({},p,meta);
            if(progress.ended)change=Object.assign({},change,{time:m.time,duration:m.duration});
          }
        }
        var result=originalUpdate.apply(this,[change].concat(Array.prototype.slice.call(arguments,1)));
        if(progress)confirm(s,m,progress,handlerDepth===0);
        return result;
      };
    }catch(_){}
    revive();
    // Android reads the same timeline object again immediately before opening
    // ViMu. Only supply a fallback for that exact object, never for a raw hash.
    var originalView=L.Timeline&&L.Timeline.view;
    if(typeof originalView==='function')try{
      L.Timeline.view=function(hash,meta){
        var t=originalView.apply(this,arguments), x=meta&&resumeMarkers.get(meta);
        if(!x||!t||x.session!==active||active.scope!==historyProfile(L)||active.until<=now()||
           x.marker.hash!==hash||active.launched||(x.updated?x.updated<=Number(t.updated||0):t.updated||t.time||t.percent))return t;
        return Object.assign({},t,{time:x.marker.time,duration:x.marker.duration,percent:x.marker.percent});
      };
    }catch(_){}
    // Reload destroys Android's in-memory timeCallback map. Recover only an
    // exact, once-only callback for a persisted, still-live Lab session.
    var android=L.Android, originalCall=android&&android.timeCall;
    if(typeof originalCall==='function'&&typeof originalUpdate==='function')try{
      android.timeCall=function(p){
        var s=active, m=s&&s.launched&&s.until>now()&&p&&
          s.entries.find(function(x){return x.hash===p.hash&&!x.returned;});
        if(m){
          m.returned=true;
          storePending(s);
        }
        var result=originalCall.apply(this,arguments);
        if(m&&s.restored&&active===s&&s.scope===historyProfile(L)&&validUpdate(s,m,p)){
          // A newer manual reset or synced position wins over a delayed callback.
          var current=originalView&&originalView.call(L.Timeline,m.hash);
          if(!current||!(current.updated>s.started))
            L.Timeline.update({hash:m.hash,percent:p.percent,time:p.time,duration:p.duration,profile:m.profile});
        }
        return result;
      };
    }catch(_){}
    if(L.Listener&&typeof L.Listener.follow==='function')L.Listener.follow('torrent_file',function(e){
      if(!e||!moviePending)return;
      if(e.type==='list_close'){moviePending=null;return;}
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
      }
      if(e.type!=='render'||now()>moviePending.until)return;
      var entry=e.element,card=e.params&&e.params.movie;
      var m=makeMarker(entry,null);
      if(!m||!card||identity(card)!==identity(moviePending.card)||
        String(entry.torrent_hash||'').toLowerCase()!==moviePending.item.hash)return;
      var id=integer(entry.id,0);
      if(id===null)return;
      var bucket=moviePending.hashes[m.hash]||(moviePending.hashes[m.hash]=new Set());
      bucket.add(id);
    });
    if(L.Player&&L.Player.listener&&typeof L.Player.listener.follow==='function'){
      L.Player.listener.follow('create',function(e){
        var data=e&&e.data;
        if(moviePending&&moviePending.until>now()&&data&&data.card&&
          identity(data.card)===identity(moviePending.card)&&
          String(data.torrent_hash||'').toLowerCase()===moviePending.item.hash&&
          data.timeline&&moviePending.hashes[data.timeline.hash]){
          var bucket=moviePending.hashes[data.timeline.hash];
          // Stock may use one Timeline hash for multiple files. Exact id is safe
          // only when the chosen file is unambiguous in its own rendered list.
          begin(moviePending.item,moviePending.card,[data],true,bucket.size!==1);
        }else if(active&&!doesMatch(active,data))stop(active);
        moviePending=null;
      });
      function launched(event){
        var data=event&&event.data||event;
        if(active&&active.scope===historyProfile(L)&&doesMatch(active,data)){
          active.launched=true;active.current=data.timeline.hash;storePending(active);
        }
      }
      L.Player.listener.follow('external',launched);
      L.Player.listener.follow('start',launched);
    }
    return {
      startSeries:function(queue,item,card,ambiguous){
        moviePending=null;
        return begin(item,card,queue,false,ambiguous===true);
      },
      expectMovie:function(item,card){
        if(active)stop(active);
        var digest=itemData(item);
        if(!digest||!card)return function(){};
        var expected=moviePending={item:digest,card:card,until:now()+10*60000,hashes:Object.create(null)};
        return function(){if(moviePending===expected)moviePending=null;};
      }
    };
  }
  function watchedFromTimeline(value){
    var pct=Number(value&&value.percent);
    return Number.isFinite(pct)&&pct>=90&&pct<=100;
  }
