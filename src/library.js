  function labState(storage) {
    var key='labtv_local_state_v5', previousKey='labtv_local_state_v4', oldKey='labtv_local_state_v3', data={quality:'',titles:{},hints:{},legacyRevision:''};
    function hash(h){return typeof h==='string'&&/^[a-f0-9]{40}$/.test(h);}
    function title(v){return typeof v==='string'?v.slice(0,200):'';}
    function id(v){return /^[0-9a-z_-]{1,60}$/i.test(String(v||''))?String(v):'';}
    function cardKey(card){
      card=card||{};
      var identifier=id(card.id), name=title(card.original_name||card.original_title||card.name||card.title).trim().toLowerCase();
      var year=String(card.first_air_date||card.release_date||card.year||'').slice(0,4);
      var source=id(card.source)||'tmdb';
      if(source.toLowerCase()==='cub'&&/^[1-9][0-9]*$/.test(identifier))source='tmdb';
      else if(source.toLowerCase()==='tmdb'&&/^[1-9][0-9]*$/.test(identifier))source='tmdb';
      return name||identifier ? JSON.stringify([isSeriesCard(card)?'tv':'movie',source,
        identifier?'id:'+identifier:'name:'+name+':'+year]) : '';
    }
    function quality(v){return ['high','4k','1080','all'].indexOf(v)>=0?v:'';}
    function age(x){return Number(x&&x.at)||0;}
    function trim(obj,n){Object.keys(obj).sort(function(a,b){return age(obj[b])-age(obj[a]);}).slice(n).forEach(function(k){delete obj[k];});}
    function integer(v,min){return v!=null&&v!==''&&Number.isSafeInteger(Number(v))&&Number(v)>=min?Number(v):null;}
    function safeMagnet(value,h){var s=typeof value==='string'?value:'';return s.length<=2048&&infoHash(s)===h?s:'';}
    function loadRaw(k,max){
      try{var raw=storage&&storage.getItem(k);return typeof raw==='string'&&raw.length<=max?raw:'';}catch(_){return '';}
    }
    function decode(raw){try{return raw?JSON.parse(raw):null;}catch(_){return null;}}
    function parse(k,max){return decode(loadRaw(k,max));}
    function revision(raw){
      var value=2166136261;
      for(var i=0;i<raw.length;i++)value=Math.imul(value^raw.charCodeAt(i),16777619);
      return raw.length+':'+(value>>>0).toString(16);
    }
    function write(){
      try{
        if(!storage)return;
        var raw=JSON.stringify(data);
        if(raw.length>900000){trim(data.titles,Math.floor(Object.keys(data.titles).length*.9));raw=JSON.stringify(data);}
        if(raw.length<=900000)storage.setItem(key,raw);
      }catch(_){}
    }
    function recordObject(value){return !!value&&typeof value==='object'&&!Array.isArray(value);}
    function canonicalStoredKey(k){
      try{
        var bits=JSON.parse(k);
        if(Array.isArray(bits)&&bits.length===3&&/^(?:tv|movie)$/.test(bits[0])&&
          /^(?:cub|tmdb)$/i.test(bits[1])&&/^id:[1-9][0-9]*$/.test(bits[2])){
          bits[1]='tmdb';return JSON.stringify(bits);
        }
      }catch(_){}
      return k;
    }
    function migrateTitles(titles,other){
      var merged=Object.create(null);
      // Process canonical/older keys first on a timestamp tie; no cross-catalog merging by name.
      var entries=Object.entries(titles).concat(other?Object.entries(other):[]);
      entries.sort(function(a,b){
        return Number(a[0]!==canonicalStoredKey(a[0]))-Number(b[0]!==canonicalStoredKey(b[0]));
      }).forEach(function(pair){
        var sk=canonicalStoredKey(pair[0]), incoming=pair[1];
        if(!recordObject(incoming)||!recordObject(incoming.releases))return;
        var target=merged[sk];
        if(!target){merged[sk]=incoming;return;}
        var old=target.releases;
        Object.keys(incoming.releases).forEach(function(h){
          var a=old[h],b=incoming.releases[h];
          if(!hash(h)||!recordObject(b)||b.hash!==h||!recordObject(b.episodes))return;
          if(!recordObject(a)||!recordObject(a.episodes)){old[h]=b;return;}
          var winner=age(b)>age(a)?b:a, loser=winner===a?b:a;
          var episodes=Object.assign(Object.create(null),loser.episodes,winner.episodes);
          Object.keys(winner.episodes).forEach(function(ep){
            var x=winner.episodes[ep],y=loser.episodes[ep];
            if(!recordObject(x)||!recordObject(y))return;
            var last=age(y)>age(x)?y:x;
            episodes[ep]=Object.assign({},last,{watched:!!(x.watched||y.watched)});
          });
          old[h]=Object.assign({},winner,{episodes:episodes,
            title: winner.title||loser.title, magnet: safeMagnet(winner.magnet,h)||safeMagnet(loser.magnet,h)});
        });
        if(hash(incoming.last)&&old[incoming.last]&&(!old[target.last]||age(incoming)>age(target))){
          target.last=incoming.last;target.at=age(incoming);
        }
      });
      return merged;
    }
    function titleState(card,create){
      var k=cardKey(card);
      if(!k)return null;
      if(create&&!data.titles[k])data.titles[k]={last:'',at:0,releases:{}};
      var t=data.titles[k];
      return t&&typeof t==='object'&&t.releases&&typeof t.releases==='object'?t:null;
    }
    function episodeKey(row){
      if(!row)return '';
      var s=integer(row.season,0),e=integer(row.episode,1),f=integer(row.file&&row.file.id,0);
      if(s!==null&&e!==null)return s+':'+e+(row.ambiguous&&f!==null?':'+f:'');
      return f===null?'':'file:'+f;
    }
    function record(card,item,row,position){
      if(!item||!hash(item.hash))return;
      var t=titleState(card,true);
      if(!t)return;
      var r=t.releases[item.hash];
      if(!r||!r.episodes)r=t.releases[item.hash]={hash:item.hash,title:'',magnet:'',episodes:{},at:0,episodeKey:''};
      var ek=episodeKey(row);
      var at=Date.now();
      r.title=title(item.title)||r.title;r.magnet=portable?'':safeMagnet(item.magnet,item.hash)||r.magnet;
      if(ek){
        var prior=r.episodes[ek]||{};
        var seconds=Number(position&&position.seconds), percent=Number(position&&position.percent);
        r.episodes[ek]={file:integer(row.file&&row.file.id,0),season:integer(row.season,0),episode:integer(row.episode,1),
          at:at,seconds:seconds>0&&isFinite(seconds)?seconds:prior.seconds||0,
          duration:Number(position&&position.duration)||prior.duration||0,
          watched:Number.isFinite(percent)?percent>=90&&percent<=100:!!prior.watched};
        r.episodeKey=ek;
        trim(r.episodes,200);
      }
      r.at=at;t.last=item.hash;t.at=at;
      trim(t.releases,16);trim(data.titles,200);write();
    }
    try{
      var current=parse(key,900000), rawPrevious=loadRaw(previousKey,900000);
      if(!current||!recordObject(current.titles))current=null;
      var priorRevision=revision(rawPrevious);
      var previous=current&&current.legacyRevision===priorRevision?null:decode(rawPrevious);
      if(!previous||!recordObject(previous.titles))previous=null;
      if(current||previous){
        var loaded=current||previous;
        data.titles=current&&previous?migrateTitles(current.titles,previous.titles):
          current?current.titles:migrateTitles(previous.titles);
        data.quality=quality(loaded.quality);
        if(recordObject(loaded.hints))data.hints=loaded.hints;
        data.legacyRevision=priorRevision;
        if(previous)write();
      }else{
        var old=parse(oldKey,18000);
        if(old&&typeof old==='object'){
          data.quality=quality(old.quality);
          Object.keys(old.shows||{}).slice(0,20).forEach(function(k){
            var v=old.shows[k];
            if(k.length<=270&&v&&hash(v.hash))Object.defineProperty(data.hints,k,{value:v.hash,configurable:true,enumerable:true});
          });
          var legacy=old.resume;
          if(legacy&&legacy.card&&hash(legacy.hash)&&integer(legacy.file,0)!==null&&Number.isFinite(legacy.at)){
            var k=(id(legacy.card.source)||'tmdb')+':'+(id(legacy.card.id)||title(legacy.card.original_name||legacy.card.name).toLowerCase());
            if(!Object.prototype.hasOwnProperty.call(data.hints,k))Object.defineProperty(data.hints,k,{value:legacy.hash,configurable:true,enumerable:true});
          }
          // v3 wrote resume before buffering; it is not evidence that video played.
          write();
        }
      }
    }catch(_){}
    function releaseFor(card,h){
      var t=titleState(card,false),r=t&&t.releases[h||t.last];
      return r&&hash(r.hash)&&r.episodes?r:null;
    }
    return {
      key:cardKey,
      getQuality:function(){return data.quality;},
      setQuality:function(v){data.quality=quality(v);write();},
      release:function(card,h){return releaseFor(card,h);},
      openedBefore:function(card){
        if(!isSeriesCard(card))return '';
        var k=(id(card.source)||'tmdb')+':'+(id(card.id)||title(card.original_name||card.name).toLowerCase());
        return Object.prototype.hasOwnProperty.call(data.hints,k)?data.hints[k]:'';
      },
      watched:function(card,row){
        var t=titleState(card,false), k=episodeKey(row);
        if(!t||!k||row.ambiguous||row.season==null||row.episode==null)return false;
        return Object.keys(t.releases).some(function(h){
          var ep=t.releases[h]&&t.releases[h].episodes;
          return !!(ep&&ep[k]&&ep[k].watched);
        });
      },
      lastEpisode:function(card,h){var r=releaseFor(card,h);return r&&r.episodes[r.episodeKey]||null;},
      episode:function(card,h,row){var r=releaseFor(card,h);return r&&r.episodes[episodeKey(row)]||null;},
      remember:record
    };
  }
  function isSeriesCard(movie){
    if(!movie)return false;
    var type=String(movie.media_type||movie.type||'').toLowerCase();
    if(/^(?:movie|film)$/.test(type))return false;
    return /^(?:tv|series|serial)$/.test(type)||movie.number_of_seasons>0||
      Array.isArray(movie.seasons)&&movie.seasons.length>0||!!(movie.first_air_date&&!movie.release_date);
  }
  function savedEpisodeIndex(rows,entry){
    if(!entry)return -1;
    return rows.findIndex(function(row){
      if(entry.season!==null&&entry.episode!==null)
        return row.season===entry.season&&row.episode===entry.episode&&(!row.ambiguous||Number(row.file.id)===entry.file);
      return entry.file!==null&&Number(row.file.id)===entry.file;
    });
  }
  function playbackProgress(L,item,file,card,season,episode,ambiguous){
    if(!L.Timeline||typeof L.Timeline.view!=='function')return null;
    // Keep the existing file key. Native Lampa can additionally bind it to a show/season/episode.
    try{
      var nativeCard=isSeriesCard(card)&&!card.original_name?
        Object.assign({},card,{original_name:card.name||card.original_title||card.title||'series'}):card;
      var meta=!ambiguous&&typeof L.Timeline.link==='function'&&season!==null&&episode!==null?L.Timeline.link(nativeCard,season,episode):null;
      var exact=L.Timeline.view(item.hash+':'+file.id,meta);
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
      return exact;
    }catch(_){return null;}
  }

  // Local confirmed sessions, separate from Timeline and from server-backed CUB history.
