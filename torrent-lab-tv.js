/* Torrent Lab TV 2.8.0: Lampa extension. Local TorrServer only; no companion server. */
(function (root) {
  'use strict';
  var local = 'http://127.0.0.1:8090';
  var cap = 4 * 1024 * 1024;
  var observing = false, launching = false, serialLaunching = false;
  var observationTTL = 2*60000;
  var pageSize = 24;
  function finite(n) { n=Number(n); return isFinite(n) && n > 0 ? n : 0; }
  function infoHash(magnet) {
    if (!/^magnet:\?/i.test(magnet || '')) return '';
    try {
      var values = new URLSearchParams(magnet.slice(magnet.indexOf('?') + 1)).getAll('xt');
      for (var index=0; index<values.length; index++) {
        var v = values[index].replace(/^urn:btih:/i, '');
        if (/^[0-9a-f]{40}$/i.test(v)) return v.toLowerCase();
        if (/^[a-z2-7]{32}$/i.test(v)) {
          var bits=0, b=0, out='', alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
          for (var i=0;i<v.length;i++) {
            b=(b<<5)|alphabet.indexOf(v[i].toUpperCase());bits+=5;
            if (bits>=8) {bits-=8; out+=('0'+((b>>bits)&255).toString(16)).slice(-2);}
          }
          return out;
        }
      }
    } catch (_) {}
    return '';
  }
  function cleanMagnet(x,h) {
    if (!x || infoHash(x) !== h) return 'magnet:?xt=urn:btih:'+h;
    var params = new URLSearchParams(x.slice(x.indexOf('?')+1));
    var tr=params.getAll('tr').filter(function (v) {
      // Preserve tracker hints, not webseeds/exact-source directives.
      return /^(https?|udp):\/\//i.test(v) && v.length <= 512;
    }).slice(0,20);
    return 'magnet:?xt=urn:btih:'+h+tr.map(function(v){return '&tr='+encodeURIComponent(v);}).join('');
  }
  var sourceState=Object.create(null);
  var samplePattern=/(?:^|[\s._-])(?:sample|trailer|teaser|extras?|тизер|трейлер|сэмпл|бонус)(?=$|[\s._-])/i;
  function tags(title, hint) {
    var q=finite(hint);
    var resolution=/(?:2160p|\b4k\b|\bUHD\b)/i.test(title)?'4K':
      /1080[pi]|\bFHD\b|Full[ ._-]*HD/i.test(title)?'1080p':
      /720p/i.test(title)?'720p': q>=300&&q<=308?'4K':q>=200&&q<=203?'1080p':q>=100&&q<=102?'720p':'';
    return {ultra:resolution==='4K', resolution:resolution,
      range:/dolby[ ._-]*vision|\bdo?vi\b|\bDV\b/i.test(title)?'Dolby Vision':
        /HDR10\+|HDR10PLUS/i.test(title)?'HDR10+':/\bHDR10\b/i.test(title)?'HDR10':
        /\bHDR\b/i.test(title)?'HDR':/\bSDR\b/i.test(title)?'SDR':
        [302,305,308].indexOf(q)>=0?'Dolby Vision':[301,304,307].indexOf(q)>=0?'HDR':[300,303,306].indexOf(q)>=0?'SDR':'',
      quality:/\bREMUX\b/i.test(title)?'REMUX':/WEB[ ._-]*DL/i.test(title)?'WEB-DL':
        /WEB[ ._-]*RIP/i.test(title)?'WEBRip':'',
      audio:/HDrezka/i.test(title)?'HDrezka':/lost[ ._-]*film/i.test(title)?'LostFilm':
        /\bRUS\b|русск|дубляж/i.test(title)?'RU':'',
      low:/\b(?:HDCAM|CAMRIP|CAM|HDTS|TELESYNC|TELECINE|TC)\b/i.test(title)};
  }
  function sizeText(n) {
    if(typeof n==='number' && n>10000) return (n/1073741824).toFixed(1)+' ГиБ';
    return String(n||'').slice(0,30);
  }
  function isFresh(item,now) {
    var m=item.measured;
    return !!(m&&m.at&&Number.isFinite(m.mbps)&&now>=m.at&&now-m.at<observationTTL);
  }
  function rank(items, filters, now) {
    return items.filter(function(o){return (filters.resolution==='all'||(filters.resolution==='4k'?o.ultra:filters.resolution==='1080'?o.resolution==='1080p':o.ultra||o.resolution==='1080p'))&&(!filters.hideCam||!o.low)&&
      (filters.format==='all'||(filters.format==='hdr'?!!o.range&&o.range!=='SDR':o.range==='SDR'));}).slice()
      .sort(function(a,b){
        var aa=isFresh(a,now), bb=isFresh(b,now);
        var m=(bb?b.measured.mbps:0)-(aa?a.measured.mbps:0);
        var tie=b.seeds-a.seeds||Number(b.ultra)-Number(a.ultra)||a.title.localeCompare(b.title);
        return filters.sort==='seeds'?b.seeds-a.seeds||m||tie:Number(bb)-Number(aa)||m||tie;
      });
  }
  function normalize(sets) {
    var map = Object.create(null);
    sets.forEach(function (set) {
      set.rows.slice(0,100).forEach(function (item) {
        if (!item || typeof item !== 'object') return;
        var raw=String(item.Magnet || item.MagnetUri || (String(item.Link || '').indexOf('magnet:')===0 ? item.Link : '') || '');
        var hint=String(item.Hash || item.InfoHash || '').toLowerCase();
        var id=infoHash(raw) || (/^[0-9a-f]{40}$/.test(hint) ? hint : '');
        if (!id) return;
        var title=String(item.Title || item.Name || 'Без названия').slice(0,200);
        var source=String(item.Tracker || item.TrackerId || set.source).slice(0,55);
        var m=map[id];
        var magnet=cleanMagnet(raw,id);
        var labels=tags(title,item.VideoQuality);
        if (!m) m=map[id]=Object.assign({hash:id,magnet:magnet,title:title,size:sizeText(item.Size),seeds:0,sources:[]},labels);
        else {
          ['resolution','range','quality','audio'].forEach(function(k){if(!m[k])m[k]=labels[k];});
          m.ultra=m.resolution==='4K'; m.low=m.low||labels.low;
          if(!m.size)m.size=sizeText(item.Size);
        }
        if (magnet.length>m.magnet.length) m.magnet=magnet;
        m.seeds=Math.max(m.seeds,finite(item.Seed || item.Seeders));
        if (m.sources.indexOf(source)<0) m.sources.push(source);
      });
    });
    return Object.keys(map).map(function(k){return map[k];}).sort(function(a,b){
      return Number(b.ultra)-Number(a.ultra)||b.seeds-a.seeds||a.title.localeCompare(b.title);
    });
  }
  async function json(path, data, ms, signal) {
    var ctl=new AbortController(), timer=setTimeout(function(){ctl.abort();},ms||6000);
    var kill=function(){ctl.abort();}; if(signal){if(signal.aborted)kill();else signal.addEventListener('abort',kill,{once:true});}
    try {
      var opt={signal:ctl.signal,mode:'cors',credentials:'omit',cache:'no-store',redirect:'error'};
      if (data) {opt.method='POST';opt.headers={'Content-Type':'application/json'};opt.body=JSON.stringify(data);}
      var r=await fetch(local+path,opt);
      if (!r.ok) throw new Error('HTTP '+r.status);

      return await r.json();
    } finally {clearTimeout(timer);if(signal)signal.removeEventListener('abort',kill);}
  }
  function existingParser(q, L) {
    return new Promise(function (resolve,reject) {
      var t=setTimeout(function(){reject(new Error('тайм-аут'));},9000);
      var ok=function(d){clearTimeout(t);resolve(d && Array.isArray(d.Results)?d.Results:[]);};
      var fail=function(){clearTimeout(t);reject(new Error('парсер не ответил'));};
      try { L.Parser.get({search:q,other:true,from_search:true},ok,fail); }
      catch (_) {fail();}
    });
  }
  async function sourceQuery(src, q, run, force) {
    var key=src+'\n'+q.toLowerCase(), now=Date.now();
    Object.keys(sourceState).forEach(function(k){if(sourceState[k]<=now)delete sourceState[k];});
    if(!force&&sourceState[key]>now)return {source:src,rows:[],error:'пауза после ошибки'};
    try {
      var rows=await run();
      if(!Array.isArray(rows))throw new Error('некорректный ответ');
      delete sourceState[key];
      return {source:src,rows:rows};
    } catch(e) {
      var keys=Object.keys(sourceState);if(keys.length>=64)delete sourceState[keys[0]];
      sourceState[key]=Date.now()+(/HTTP 400/.test(e.message)?120000:60000);
      return {source:src,rows:[],error:e.message};
    }
  }
  async function search(title, opts) {
    var q=String(title || '').trim().slice(0,150);
    if (!q) return {entries:[],failures:[],sources:[]};
    var force=!!(opts&&opts.force);
    var types=[['/search/','RuTor'],['/torznab/search/','Torznab']];
    var jobs=types.map(function(t) {
      return sourceQuery(t[1],q,function(){return json(t[0]+'?query='+encodeURIComponent(q),null,11000);},force);
    });
    if(opts&&opts.L&&opts.L.Parser&&typeof opts.L.Parser.get==='function') {
      jobs.push(sourceQuery('Парсер Lampa',q,function(){return existingParser(q,opts.L);},force));
    }
    var tables=await Promise.all(jobs);
    return {entries:normalize(tables), failures:tables.filter(function(t){return !!t.error;}).map(function(t){return t.source;}),
      sources:tables.map(function(t){return {name:t.source,count:t.rows.length,error:t.error||''};})};
  }
  function cleanTitle(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  function episodeQueries(title, season, episode, episodeTitle) {
    title = cleanTitle(title);
    season = Number(season);
    episode = Number(episode);
    if (!title || !Number.isInteger(season) || season < 0 || !Number.isInteger(episode) || episode < 1) return [];
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var out = [title + ' S' + pad(season) + 'E' + pad(episode), title + ' сезон ' + season, title];
    var name = cleanTitle(episodeTitle);
    if (name && name !== title) out.splice(2, 0, title + ' ' + name);
    return out;
  }

  function readEpisodeMarkers(filename) {
    var name = String(filename || '').split(/[\\/]/).pop() || '';
    var markers = [];
    var pattern = /(?:^|[^a-z0-9])s(\d{1,3})[ ._-]*e(\d{1,4})(?!\d)((?:[ ._-]*e\d{1,4}(?!\d))*)(?:[ ._]*-[ ._]*e?(\d{1,4})(?!\d))?/gi;
    var m;
    while ((m = pattern.exec(name))) {
      var from = Number(m[2]), to = Number(m[4] || from);
      var list = [from];
      (m[3].match(/e\d{1,4}/gi) || []).forEach(function (token) {list.push(Number(token.slice(1)));});
      if (to > from && to - from <= 100) for(var i=from+1;i<=to;i++) list.push(i);
      markers.push({season:Number(m[1]),episodes:list});
    }
    var extra = /(?:^|[^a-z0-9])(\d{1,3})x(\d{1,4})(?!\d)/gi;
    while ((m=extra.exec(name))) markers.push({season:Number(m[1]),episodes:[Number(m[2])]});
    var russian = /(?:сезон[ ._-]*(\d{1,3})|(?:^|\D)(\d{1,3})[ ._-]*сезон)[ ._-]*(?:серия[ ._-]*(\d{1,4})|(\d{1,4})[ ._-]*серия)/gi;
    while ((m=russian.exec(name))) markers.push({season:Number(m[1]||m[2]),episodes:[Number(m[3]||m[4])]});
    return markers;
  }

  function pickEpisodeFile(files, season, episode) {
    season = Number(season);
    episode = Number(episode);
    if (!Number.isInteger(season)||season<0||!Number.isInteger(episode)||episode<1)return null;
    var hits=(files||[]).filter(function(f) {
      var markers=readEpisodeMarkers(f.path||f.name);
      return markers.some(function(m){return m.season===season&&m.episodes.indexOf(episode)!==-1;});
    });
    return hits.length===1 ? hits[0] : null;
  }
  function nativeEpisodeMap(L,files,movie,season,releaseSeason){
    var map=Object.create(null), tor=L.Torserver||L.TorrServer;
    if(!tor||typeof tor.parse!=='function'||!Number.isInteger(season))return map;
    var all=files.slice(0,200).map(function(f){return {id:Number(f.id),path:String(f.path||f.name||'').replace(/\\/g,'/')};});
    if(typeof tor.clearFileName==='function'){try{tor.clearFileName(all);}catch(_){}}
    var fallback=[];
    all.forEach(function(f){
      if(readEpisodeMarkers(f.path).length)return;
      var name=f.path.split('/').pop();
      var explicit=/\b(?:episode|ep|e)[ ._-]*\d{1,4}\b|серия[ ._-]*\d{1,4}|\d{1,4}[ ._-]*серия/i.test(name);
      var anime=/(?:\s-\s|^0)\d{1,3}(?=\s|\[|\.|$)/.test(name);
      var folder=/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,3})(?:\/|$)/i.exec(f.path);
      var single=(season===1&&Number(movie.number_of_seasons)===1)||season===releaseSeason;
      if(!(folder?Number(folder[1])===season:single)||(!explicit&&!anime))return;
      try{
        var parsed=tor.parse({movie:movie,files:all,filename:f.path_human||name,path:f.path});
        var n=Number(parsed.episode);
        if(Number(parsed.season)===season&&Number.isInteger(n)&&n>0){
          if(explicit)map[f.id]=n;
          else fallback.push({id:f.id,number:n});
        }
      }catch(_){}
    });
    if(fallback.length>=2&&new Set(fallback.map(function(x){return x.number;})).size===fallback.length){
      fallback.forEach(function(x){map[x.id]=x.number;});
    }
    return map;
  }
  function selectSeriesFile(files,season,episode,nativeMap){
    var hits=files.filter(function(f){
      var markers=readEpisodeMarkers(f.path||f.name);
      if(markers.length)return markers.some(function(m){return m.season===season&&m.episodes.indexOf(episode)!==-1;});
      return nativeMap&&nativeMap[f.id]===episode;
    });
    return hits.length===1 ? hits[0] : null;
  }
  function releaseEpisodeRows(L,files,movie,releaseTitle){
    var seasons=new Set(), hints=String(releaseTitle||'');
    readEpisodeMarkers(hints).forEach(function(m){seasons.add(m.season);});
    var match=hints.match(/(?:^|[^a-z0-9])s(\d{1,3})(?![a-z0-9])|(?:сезон[ ._-]*(\d{1,3})|(\d{1,3})[ ._-]*сезон)/i);
    var oneSeason=match&&!(hints.match(/(?:^|[^a-z0-9])s\d{1,3}(?![a-z0-9])/gi)||[]).slice(1).length&&!/(?:s\d{1,3}|сезон\s*\d{1,3})\s*[-–]\s*(?:s|сезон\s*)?\d{1,3}/i.test(hints) ? Number(match[1]||match[2]||match[3]) : null;
    if(oneSeason!==null)seasons.add(oneSeason);
    if(Number(movie.number_of_seasons)===1)seasons.add(1);
    files.forEach(function(f){
      readEpisodeMarkers(f.path||f.name).forEach(function(m){seasons.add(m.season);});
      var n=String(f.path||f.name||'').replace(/\\/g,'/').match(/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,3})(?:\/|$)/i);
      if(n)seasons.add(Number(n[1]));
    });
    var maps=Object.create(null), flat=Object.create(null);
    Array.from(seasons).slice(0,20).forEach(function(n){maps[n]=nativeEpisodeMap(L,files,movie,n,seasons.size===1?oneSeason:null);});
    var rows=files.map(function(file){
      var marks=readEpisodeMarkers(file.path||file.name), season=null, numbers=[];
      if(marks.length&&marks.every(function(m){return m.season===marks[0].season;})){
        season=marks[0].season;
        numbers=Array.from(new Set([].concat.apply([],marks.map(function(m){return m.episodes;})))).filter(function(n){return n>0;}).sort(function(a,b){return a-b;});
      }else if(!marks.length){
        var guessed=Object.keys(maps).filter(function(n){return maps[n][file.id];});
        if(guessed.length===1){season=Number(guessed[0]);numbers=[maps[season][file.id]];}
      }
      var episode=numbers.length?numbers[0]:null;
      var name=String(file.path||file.name||'').split(/[\\/]/).pop();
      var key=episode===null?'':season+':'+episode;
      if(key)flat[key]=(flat[key]||0)+1;
      return {file:file,season:episode===null?null:season,episode:episode,numbers:numbers,name:name,key:key};
    });
    rows.forEach(function(row){row.ambiguous=!!row.key&&flat[row.key]>1;});
    rows.sort(function(a,b){
      return (a.season===null?Infinity:a.season)-(b.season===null?Infinity:b.season)||
        (a.episode||0)-(b.episode||0)||a.name.localeCompare(b.name,undefined,{numeric:true});
    });
    return {rows:rows,maps:maps};
  }
  async function searchReleases(names,opts){
    var results=await Promise.all(names.map(function(q){return search(q,opts);}));
    var by=Object.create(null), sources=Object.create(null), entries=[];
    results.forEach(function(row){
      row.entries.forEach(function(it){
        var old=by[it.hash];
        if(!old){by[it.hash]=it;entries.push(it);return;}
        old.seeds=Math.max(old.seeds,it.seeds);
        it.sources.forEach(function(s){if(old.sources.indexOf(s)===-1)old.sources.push(s);});
        if(it.magnet.length>old.magnet.length)old.magnet=it.magnet;
      });
      row.sources.forEach(function(s){
        if(!sources[s.name]){sources[s.name]=Object.assign({},s);return;}
        sources[s.name].count+=s.count;if(!s.error)sources[s.name].error='';
      });
    });
    var report=Object.keys(sources).map(function(n){return sources[n];});
    return {entries:entries,sources:report,failures:report.filter(function(s){return !!s.error;}).map(function(s){return s.name;})};
  }
  function episodeArt(ep,movie){
    function image(path,size){
      var value=String(path||'').trim();
      if(/^\/[a-z0-9_-]+\.(?:jpe?g|png|webp)$/i.test(value))return 'https://image.tmdb.org/t/p/'+size+value;
      return officialPoster(value);
    }
    var poster=image(movie.poster_path,'w185')||image(movie.img,'w185');
    var still=image(ep.still_path,'w300')||image(ep.img,'w300');
    return {url:still||poster,fallback:poster};
  }
  function episodeQueue(files, selected, season, episode, episodeNumbers,nativeMap) {
    var items=[{file:selected,episode:episode}];
    var used=Object.create(null);
    used[selected.id]=true;
    var known=Array.isArray(episodeNumbers)&&episodeNumbers.length ? episodeNumbers : null;
    for(var n=episode+1;n<=episode+30;n++){
      if(known&&known.indexOf(n)===-1)break;
      var next=selectSeriesFile(files,season,n,nativeMap);
      if(!next)break;
      if(!used[next.id]){used[next.id]=true;items.push({file:next,episode:n});}
    }
    return items;
  }
  function restorePlaybackFocus(L,screen) {
    var ctl=L.Controller;
    if(!ctl||typeof ctl.toggle!=='function'||typeof ctl.enabled!=='function')return false;
    if(screen){
      if(screen.dead||typeof screen.isActive!=='function'||!screen.isActive())return false;
    }
    if(L.Select&&typeof L.Select.opened==='function'&&L.Select.opened())return false;
    var name=ctl.enabled().name;
    if(['content','select','loading','player'].indexOf(name)===-1)return false;
    if(name==='player')return false;
    ctl.toggle('content');
    return true;
  }
  function watchPlaybackReturn(L,screen) {
    var d=root.document, hidden=false, listener=L.Player&&L.Player.listener;
    var timeout=null, closed=false;
    function clear(){
      if(timeout!==null)clearTimeout(timeout);
      if(d&&d.removeEventListener)d.removeEventListener('visibilitychange',onVisibility);
      if(listener&&listener.remove)listener.remove('destroy',after);
    }
    function after(){if(closed)return;closed=true;clear();setTimeout(function(){restorePlaybackFocus(L,screen);},180);}
    function onVisibility(){
      if(d.hidden)hidden=true;
      else if(hidden)after();
    }
    if(d&&d.addEventListener)d.addEventListener('visibilitychange',onVisibility);
    if(listener&&listener.follow)listener.follow('destroy',after);
    if(L.Player&&typeof L.Player.callback==='function')L.Player.callback(after);
    if((d&&d.addEventListener)||(listener&&listener.follow)){
      timeout=setTimeout(clear,6*60*60*1000);
      if(timeout&&typeof timeout.unref==='function')timeout.unref();
    }
    return clear;
  }
  function focusNewCard(L,body,area,button) {
    var ctl=L.Controller, node=body&&body[0];
    if(!node||!node.isConnected||!ctl||typeof ctl.enabled!=='function')return false;
    var mode=ctl.enabled().name;
    if(mode!=='content'&&mode!=='full_start')return false;
    var active=L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;
    var render=active&&active.activity&&active.activity.render&&active.activity.render();
    var top=render&&(render[0]||render);
    if(top&&top!==node&&(!top.contains||!top.contains(node))&&(!node.contains||!node.contains(top)))return false;
    var current=body.find('.selector.focus').filter(function(){return this.offsetParent!==null;});
    if(current.length||typeof ctl.collectionFocus!=='function')return false;
    var visible=function(){return this.offsetParent!==null;};
    var target=area.find('.button--play.selector').filter(visible).first();
    if(!target.length)target=area.find('.selector').filter(visible).first();
    if(!target.length)return false;
    if(mode==='full_start'&&typeof ctl.toggle==='function')ctl.toggle('full_start');
    current=body.find('.selector.focus').filter(visible);
    if(current.length)return true;
    ctl.collectionFocus(target[0],node,true);
    return true;
  }
  function videoFiles(details) {
    return (Array.isArray(details.file_stats)?details.file_stats:[]).filter(function(f) {
      var p=String(f.path || f.name || '');
      return Number(f.id)>0 && !samplePattern.test(p.split('/').pop()) && finite(f.length)>=cap &&
        /\.(mkv|mp4|m4v|webm|mov|avi|ts|m2ts|mpg|mpeg)$/i.test(p);
    }).slice().sort(function(a,b){return Number(b.length)-Number(a.length);});
  }
  async function findVideos(item, signal) {
    var details;
    try {details=await json('/torrents',{action:'get',hash:item.hash},2800,signal);} catch (_) {}
    if (!details || !videoFiles(details).length) {
      if(signal&&signal.aborted)throw new Error('Запуск отменён');
      await json('/torrents',{action:'add',link:item.magnet,save_to_db:false},4000,signal);
      var deadline=Date.now()+18000;
      do {
        try {
          details=await json('/torrents',{action:'get',hash:item.hash},2500,signal);
          if (videoFiles(details).length) break;
        } catch (_) {}
        await new Promise(function(r){setTimeout(r,700);});
      } while(Date.now()<deadline && !(signal && signal.aborted));
    }
    var files=videoFiles(details||{});
    if (!files.length) throw new Error('Не получен список видеофайлов');
    return files;
  }
  function playbackBase(requireConfigured) {
    var L=root.Lampa, S=L&&L.Storage;
    if(!S||typeof S.get!=='function')return requireConfigured?'':local;
    var one=S.get('torrserver_url'), two=S.get('torrserver_url_two');
    var prefer=typeof S.field==='function'?S.field('torrserver_use_link'):S.get('torrserver_use_link');
    var raw=String((prefer==='two'?two||one:one||two)||'').trim();
    if(!/^(?:https?:\/\/)?(?:127\.0\.0\.1|localhost|\[::1\]):8090\/?$/i.test(raw))return requireConfigured?'':local;
    return (/^https?:\/\//i.test(raw)?raw:'http://'+raw).replace(/\/$/,'');
  }
  function stream(item,f) {
    var filename=String(f.path||f.name||'video.mkv').split(/[\\/]/).pop()||'video.mkv';
    // Match Lampa's own media URL, preserving the filename extension for ViMu.
    // The full magnet makes TorrServer recover the torrent if ads outlast the session.
    return playbackBase()+'/stream/'+encodeURIComponent(filename)+'?link='+
      encodeURIComponent(encodeURIComponent(item.magnet))+'&index='+Number(f.id)+'&play';
  }
  async function preloadEpisode(item,file,L,signal) {
    var route=stream(item,file).split(playbackBase())[1].replace(/&play$/,'');
    var started=Date.now(), lastProgress=started, lastBytes=-1, first=true;
    while(Date.now()-started<120000 && Date.now()-lastProgress<30000){
      var s;
      try{s=await json(route+(first?'&preload':'')+'&stat',null,2600,signal);}
      catch(e){if(signal.aborted)throw e;}
      if(s)first=false;
      if(signal.aborted)throw new Error('Предзагрузка отменена');
      if(s){
        var bytes=finite(s.preloaded_bytes), target=finite(s.preload_size);
        var pct=target?Math.min(100,100*bytes/target):0;
        if(bytes>lastBytes){lastBytes=bytes;lastProgress=Date.now();}
        L.Loading.setProgress(pct,finite(s.download_speed)?(s.download_speed*8/1e6).toFixed(1)+' Мбит/с':'');
        if(target&&pct>=95)return;
      }
      await wait(850,signal);
    }
    throw new Error('Предзагрузка серии не завершилась. Можно повторить или открыть без предзагрузки.');
  }
  function wait(ms,signal) {
    return new Promise(function(resolve,reject){
      function finish(f){clearTimeout(timer);if(signal)signal.removeEventListener('abort',cancel);f();}
      function cancel(){finish(function(){reject(new Error('Наблюдение отменено'));});}
      var timer=setTimeout(function(){finish(resolve);},ms);
      if(signal){if(signal.aborted)cancel();else signal.addEventListener('abort',cancel,{once:true});}
    });
  }
  function snapshot(rows, targets) {
    if(!Array.isArray(rows))throw new Error('TorrServer не вернул статистику');
    var map=Object.create(null), duplicate=Object.create(null);
    rows.forEach(function(r){
      if(!r||typeof r.hash!=='string')return;
      var h=r.hash.toLowerCase();
      if(!targets[h])return;
      if(map[h]||duplicate[h]){delete map[h];duplicate[h]=true;return;}
      var state=Number(r.stat), bytes=r.bytes_read_useful_data, stamps=r.timestamp;
      // MatriX.150 omits counters equal to 0; absent useful bytes are never
      // substituted with total bytes or cache size. A later positive count is
      // required to establish a result.
      if(bytes===undefined)bytes=0;
      if([2,3].indexOf(state)<0||!Number.isSafeInteger(bytes)||bytes<0||
        !Number.isSafeInteger(stamps)||stamps<=0)return;
      map[h]={bytes:bytes,stamp:stamps,peers:finite(r.active_peers)};
    });
    return map;
  }
  function summarize(samples,hash,at) {
    var totals=[], peers=0, stalled=0, bytes=0, elapsed=0, prev=null, stamp=null;
    for(var i=0;i<samples.length;i++){
      var row=samples[i].rows[hash];
      if(!row||stamp!==null&&row.stamp!==stamp)return null;
      stamp=row.stamp;peers=Math.max(peers,row.peers);
      if(prev){
        var dt=(samples[i].ms-prev.ms)/1000, delta=row.bytes-prev.bytes;
        if(!Number.isFinite(dt)||dt<0.7||dt>3.5||delta<0||delta>2147483648*dt)return null;
        totals.push(delta*8/dt/1000000);elapsed+=dt;bytes+=delta;
        if(delta===0)stalled++;
      }
      prev={ms:samples[i].ms,bytes:row.bytes};
    }
    if(totals.length<3||elapsed<3||!bytes)return null;
    return {at:at,mbps:bytes*8/elapsed/1000000,seconds:elapsed,bytes:bytes,
      lowMbps:Math.min.apply(null,totals),stalled:stalled,intervals:totals.length,peers:peers};
  }
  async function observe(items, signal, testClock) {
    if(observing)throw new Error('Уже читаю статистику');
    if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
    var targets=Object.create(null), ids=[];
    items.slice(0,300).forEach(function(item){
      var h=String(item&&item.hash||'').toLowerCase();
      if(/^[a-f0-9]{40}$/.test(h)&&!targets[h]){targets[h]=true;ids.push(h);}
    });
    var out=Object.create(null);
    if(!ids.length)return out;
    observing=true;
    try {
      var clock=testClock||{
        now:function(){return typeof performance!=='undefined'&&performance.now?performance.now():Date.now();},
        wait:wait
      };
      var samples=[];
      for(var i=0;i<5;i++){
        if(i)await clock.wait(1000,signal);
        if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
        // On this path the only request is the read-only list API.
        var raw=await json('/torrents',{action:'list'},1900,signal);
        if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
        var rows=snapshot(raw,targets);
        samples.push({ms:clock.now(),rows:rows});
        if(i===0&&!Object.keys(rows).length)return out;
      }
      ids.forEach(function(h){var m=summarize(samples,h,Date.now());if(m)out[h]=m;});
      return out;
    } catch(e) {
      if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
      throw e;
    } finally {observing=false;}
  }
  function nativeTorrent(L,item,movie) {
    if(!L.Torrent||typeof L.Torrent.start!=='function')throw new Error('В этой версии Lampa нет штатного торрент-окна');
    if(!playbackBase(true))throw new Error('В Lampa должен быть выбран TorrServer на этом телевизоре');
    if(infoHash(item.magnet)!==item.hash)throw new Error('Некорректная magnet-ссылка');
    var card=Object.assign({},movie||{});
    L.Torrent.start({
      title:item.title, Title:item.title, MagnetUri:item.magnet, Link:item.magnet,
      InfoHash:item.hash, Seeders:item.seeds, poster:card.img||''
    },card);
  }
  function registerScreen(L) {
    if(!L.Component||!L.Component.add||!L.Activity||!L.Activity.push)return false;
    L.Component.add('torrent_lab_tv_list',function(params){
      var ctl=L.Controller, $=root.$, Screen=params.labScreen;
      var frame=$('<div class="torrent-lab-tv-full"></div>');
      var css=$('<style></style>').text(
        '.torrent-lab-tv-full{width:100%;padding:1.15em 2em 0;box-sizing:border-box}' +
        '.torrent-lab-tv-full .lab-head{font-size:1.65em;font-weight:650;line-height:1.25;color:#f5fbff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.torrent-lab-tv-full .lab-sub{font-size:.77em;color:#a6b5c5;line-height:1.35;margin:.38em 0 .85em}' +
        '.torrent-lab-tv-full .lab-tools{display:flex;flex-wrap:wrap;gap:.45em;margin-bottom:.72em}' +
        '.torrent-lab-tv-full .lab-tools:empty{display:none}' +
        '.torrent-lab-tv-full .lab-viewport{width:100%;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y;padding:3px;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#7793a9 transparent}' +
        '.torrent-lab-tv-full .lab-viewport::-webkit-scrollbar{width:5px}' +
        '.torrent-lab-tv-full .lab-viewport::-webkit-scrollbar-thumb{background:#7793a9;border-radius:4px}' +
        '.torrent-lab-tv-full .lab-items{display:flex;flex-direction:column;gap:.38em;padding:0 6px .6em 0;box-sizing:border-box}' +
        '.torrent-lab-tv-full .lab-button{box-sizing:border-box;border:2px solid transparent!important;outline:none!important;box-shadow:none!important;background:#19232f!important;color:#e3edf3!important;border-radius:.54em;transition:none!important}' +
        '.torrent-lab-tv-full .lab-button.lab-current{border-color:#9bdfff!important;background:#223b50!important;box-shadow:inset 4px 0 0 #83d9ff!important;color:#fff!important}' +
        '.torrent-lab-tv-full .lab-tool{padding:.42em .74em;font-size:.81em;background:#1c2936!important;white-space:nowrap}' +
        '.torrent-lab-tv-full .lab-tool.lab-selected{background:#294958!important;color:#d4fcff!important}' +
        '.torrent-lab-tv-full .lab-tool.lab-more{margin-left:auto}' +
        '.torrent-lab-tv-full .lab-row{display:grid;grid-template-columns:4.15em minmax(0,1fr) 5.3em 3.25em;align-items:center;gap:.78em;padding:.43em .65em;min-height:3.1em}' +
        '.torrent-lab-tv-full .lab-left{min-width:0}' +
        '.torrent-lab-tv-full .lab-title{color:#f4f9fc;font-size:.97em;font-weight:620;line-height:1.2;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}' +
        '.torrent-lab-tv-full .lab-meta{color:#adbece;font-size:.71em;line-height:1.25;margin-top:.25em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.torrent-lab-tv-full .lab-meta:empty{display:none}' +
        '.torrent-lab-tv-full .lab-tag{text-align:center;justify-self:start;white-space:nowrap;font-size:.77em;color:#def1ff;background:#30445a;border-radius:.35em;padding:.24em .44em;letter-spacing:.015em;font-weight:700}' +
        '.torrent-lab-tv-full .lab-tag.is-uhd{color:#e1faff;background:#245269}' +
        '.torrent-lab-tv-full .lab-tag.is-unknown{color:#adc0d0;background:transparent}' +
        '.torrent-lab-tv-full .lab-stat{white-space:nowrap;text-align:right;font-size:.83em;font-weight:650;color:#f0f6fc;font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis}' +
        '.torrent-lab-tv-full .lab-stat small{display:block;margin-top:.10em;color:#a8bccd;font-size:.72em;font-weight:450}' +
        '.torrent-lab-tv-full .lab-seeds{color:#b4edcf}' +
        '.torrent-lab-tv-full .lab-bottom{padding:.55em .75em;font-size:.88em}' +
        '@media(max-width:780px){.torrent-lab-tv-full{padding:.8em .65em 0}.torrent-lab-tv-full .lab-row{grid-template-columns:3.25em minmax(0,1fr) 4.15em 2.3em;gap:.35em;padding:.48em .5em}.torrent-lab-tv-full .lab-title{font-size:.88em}.torrent-lab-tv-full .lab-stat{font-size:.72em}}'
      );
      var header=$('<div class="lab-head"></div>');
      var sub=$('<div class="lab-sub"></div>');
      var tools=$('<div class="lab-tools"></div>');
      var viewport=$('<div class="lab-viewport"></div>');
      var content=$('<div class="lab-items"></div>');
      frame.append(css,header,sub,tools,viewport);
      viewport.append(content);
      var last=-1, lastTool=0, items=[], toolCount=0, disposed=false, started=false, lastTitle='', layoutTimer, pending=[], addRows=null, scrollListener;
      function keepVisible(row){
        if(!row||!row[0]||!viewport[0])return;
        var vp=viewport[0], a=vp.getBoundingClientRect(), b=row[0].getBoundingClientRect();
        if(!a.height)return;
        var pad=5;
        if(b.bottom>a.bottom-pad)vp.scrollTop+=b.bottom-a.bottom+pad;
        else if(b.top<a.top+pad)vp.scrollTop-=a.top+pad-b.top;
      }
      function layout(){
        if(disposed||!viewport[0]||!viewport[0].isConnected)return;
        var vp=viewport[0], top=vp.getBoundingClientRect().top;
        var height=Math.max(80,Math.floor(root.innerHeight-top-12));
        viewport.css('height',height+'px');
        if(last>=toolCount)keepVisible(items[last]);
      }
      function planLayout(){
        clearTimeout(layoutTimer);layoutTimer=setTimeout(layout,0);
      }
      root.addEventListener('resize',planLayout);
      function repaint(i) {
        if(!items.length)return;
        last=Math.max(0,Math.min(i,items.length-1));
        if(last<toolCount)lastTool=last;
        items.forEach(function(row,k){row.toggleClass('lab-current',k===last);});
      }
      function focus(i) {
        if(!items.length)return;
        repaint(i);
        ctl.collectionFocus(items[last][0],frame);
        if(last>=toolCount)keepVisible(items[last]);
      }
      function setup(){
        ctl.add('content',{
          toggle:function(){ctl.collectionSet(frame);focus(last);},
          up:function(){if(last===toolCount&&toolCount)focus(lastTool);else if(last>toolCount||!toolCount)focus(last-1);},
          down:function(){
            if(last<toolCount){if(items.length>toolCount)focus(toolCount);}
            else {if(last+1>=items.length&&addRows)addRows();focus(last+1);}
          },
          left:function(){if(last<toolCount)focus(Math.max(0,last-1));},
          right:function(){if(last<toolCount)focus(Math.min(toolCount-1,last+1));},
          back:function(){L.Activity.backward();}
        });
        ctl.toggle('content');
      }
      function draw(title,rows,meta) {
        if(disposed)return;
        meta=meta||{};
        var reset=!!meta.reset||lastTitle!==title;
        var oldKey=items[last]&&items[last].attr('data-lab-key');
        lastTitle=title;
        header.text(meta.title||title.replace(/^Торрент Lab TV:\s*/,''));
        sub.text([typeof meta.count==='number'?'Раздач: '+meta.count:'',meta.rule,meta.page].filter(Boolean).join('  ·  '));
        content.empty();tools.empty();
        var top=rows.filter(function(r){return r.tool;});
        pending=rows.filter(function(r){return !r.tool;});
        toolCount=top.length;lastTool=Math.min(lastTool,Math.max(0,toolCount-1));
        items=[];
        function add(r){
          var i=items.length;
          var label=$('<div class="selector lab-button"></div>');
          if(r.key||r.release)label.attr('data-lab-key',r.key||r.release.hash);
          if(r.tool){
            label.addClass('lab-tool').text(r.tool);
            if(r.more)label.addClass('lab-more');
            if(typeof r.selected==='boolean')label.toggleClass('lab-selected',r.selected).attr('aria-pressed',String(r.selected));
            tools.append(label);
          }else if(r.release){
            var o=r.release, m=r.measurement;
            var left=$('<div class="lab-left"></div>');
            var desc=$('<div class="lab-meta"></div>');
            var tag=$('<div class="lab-tag"></div>').text(o.resolution||'—');
            if(o.resolution==='4K')tag.addClass('is-uhd');
            if(!o.resolution)tag.addClass('is-unknown').attr('aria-label','Разрешение не указано');
            desc.text([o.range,o.quality,o.audio,m?'Замер: '+m.mbps.toFixed(1)+' Мбит/с':''].filter(Boolean).join('  ·  '));
            left.append($('<div class="lab-title"></div>').text(o.title),desc);
            var size=$('<div class="lab-stat lab-size"></div>').text(o.size||'—').append($('<small></small>').text('Размер'));
            var seeds=$('<div class="lab-stat lab-seeds"></div>').text(o.seeds).append($('<small></small>').text('Сиды'));
            label.addClass('lab-row').append(tag,left,size,seeds);
            content.append(label);
          }else{
            label.addClass('lab-bottom').text(r.t);
            content.append(label);
          }
          label.on('hover:focus',function(){repaint(i);if(i>=toolCount)keepVisible(label);});
          label.on('hover:enter',function(){repaint(i);if(r.f)r.f();});
          items.push(label);
        }
        top.forEach(add);
        var at=0;
        addRows=function(){
          var total=Math.min(at+pageSize,pending.length);
          while(at<total)add(pending[at++]);
        };
        var prev=reset?-1:pending.findIndex(function(r){return r.release&&r.release.hash===oldKey;});
        addRows();
        while(at<=prev)addRows();
        if(scrollListener)viewport[0].removeEventListener('scroll',scrollListener);
        scrollListener=function(){
          var v=viewport[0];
          if(at<pending.length&&v.scrollHeight-v.clientHeight-v.scrollTop<96)addRows();
        };
        viewport[0].addEventListener('scroll',scrollListener,{passive:true});
        var restored=oldKey?items.findIndex(function(row,i){return (!reset||i<toolCount)&&row.attr('data-lab-key')===oldKey;}):-1;
        last=restored>=0?restored:items.length>toolCount?toolCount:0;
        if(reset)viewport[0].scrollTop=0;
        repaint(last);
        planLayout();
      }
      Screen.update=function(title,rows,meta){
        draw(title,rows,meta);
        if(started)setup();
      };
      Screen.isActive=function(){
        var current=L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;
        return !disposed&&(current?current.labScreen===Screen:started);
      };
      this.create=function(){draw(Screen.title,Screen.rows,Screen.meta);return frame;};
      this.render=function(){return frame;};
      this.start=function(){started=true;layout();setup();planLayout();};
      this.pause=function(){started=false;};
      this.stop=function(){started=false;};
      this.destroy=function(){disposed=true;started=false;Screen.dead=true;if(Screen.onDestroy)Screen.onDestroy();clearTimeout(layoutTimer);root.removeEventListener('resize',planLayout);frame.remove();};
    });
    return true;
  }
  function officialPoster(value) {
    var m=String(value||'').trim().match(/^https?:\/\/image\.tmdb\.org\/t\/p\/(w\d{2,4}|original)\/([a-z0-9_-]+\.(?:jpe?g|png|webp))(?:[?#].*)?$/i);
    if(!m)return '';
    return 'https://image.tmdb.org/t/p/'+m[1]+'/'+m[2];
  }
  function installPosterRecovery() {
    var T=root.Lampa&&root.Lampa.TMDB, d=root.document;
    if(T&&typeof T.image==='function'&&!T.image.labHttps){
      var old=T.image;
      var wrap=function(){
        var url=old.apply(this,arguments);
        return officialPoster(url)||url;
      };
      wrap.labHttps=true;
      T.image=wrap;
    }
    if(!d||!d.body||!root.MutationObserver||!root.Image||root.torrentLabPosters)return;
    var state=root.torrentLabPosters={seen:0,recovered:0,failed:0};
    var marked=new WeakMap(), queue=[], active=0, cap=3;
    function done(){active--;pump();}
    function pump(){
      while(active<cap&&queue.length){
        var job=queue.shift();
        if(!job.marker.isConnected||job.img!==job.marker.previousElementSibling)continue;
        active++;
        request(job,0);
      }
    }
    function request(job,attempt){
      var img=job.img, mark=job.marker, src=job.url;
      if(!mark.isConnected||mark.previousElementSibling!==img){done();return;}
      if(attempt){
        src=src.replace(/\/t\/p\/(w\d{2,4}|original)\//,function(_,s){return '/t/p/'+(s==='w342'?'w300':'w342')+'/';});
      }
      var x=new root.Image(), settled=false;
      var timer=setTimeout(function(){finish(false);},3800);
      function finish(ok){
        if(settled)return;
        settled=true;clearTimeout(timer);x.onload=null;x.onerror=null;
        if(!mark.isConnected||mark.previousElementSibling!==img){done();return;}
        if(!ok){
          if(!attempt){setTimeout(function(){request(job,1);},550);return;}
          state.failed++;done();return;
        }
        // Restore only the placeholder attached to this exact card.
        if(!/\/img_broken\.svg(?:[?#]|$)/i.test(img.getAttribute('src')||'')){done();return;}
        var swapTimer=setTimeout(cleanup,3500);
        function cleanup(){clearTimeout(swapTimer);img.removeEventListener('load',loaded);img.removeEventListener('error',cleanup);}
        function loaded(){
          if(img.naturalWidth&&img.getAttribute('src')===src&&mark.isConnected){mark.remove();state.recovered++;}
          cleanup();
        }
        img.addEventListener('load',loaded);
        img.addEventListener('error',cleanup);
        img.src=src;
        done();
      }
      x.referrerPolicy='no-referrer';
      x.onload=function(){finish(true);};
      x.onerror=function(){finish(false);};
      x.src=src;
    }
    function add(mark){
      if(marked.has(mark)||queue.length>=40)return;
      var img=mark.previousElementSibling;
      if(!img||img.tagName!=='IMG'||!img.classList.contains('card__img'))return;
      var match=(mark.textContent||'').match(/https?:\/\/image\.tmdb\.org\/t\/p\/[a-z0-9]+\/[a-z0-9_-]+\.(?:jpe?g|png|webp)/i);
      var src=match&&officialPoster(match[0]);
      if(!src)return;
      marked.set(mark,true);state.seen++;queue.push({marker:mark,img:img,url:src});
    }
    function scan(n){
      if(n.nodeType!==1)return;
      if(n.matches('.card__img-broken'))add(n);
      var list=n.querySelectorAll('.card__img-broken');
      for(var i=0;i<list.length&&i<40;i++)add(list[i]);
    }
    var mo=new root.MutationObserver(function(records){
      records.forEach(function(r){Array.prototype.forEach.call(r.addedNodes,scan);});
      pump();
    });
    mo.observe(d.body,{childList:true,subtree:true});
    scan(d.body);pump();
  }
  function boot() {
    var L=root.Lampa;
    if(!L || !root.$ || root.torrentLabTVLoaded) return;
    root.torrentLabTVLoaded=true;
    installPosterRecovery();
    var hasScreen=registerScreen(L);
    var toast=function(s){if(L.Noty && L.Noty.show)L.Noty.show(escape(s));};
    function escape(s) {var d=document.createElement('span');d.textContent=String(s);return d.innerHTML;}
    function show(title, rows, back, fullsize) {
      L.Select.show({title:escape(title),fullsize:!!fullsize,items:rows.map(function(a){
        var it={title:escape(a.t),run:a.f};
        if(a.art&&a.art.url){
          it.thumbnail=a.art.url;
          it.onDraw=function(row){
            var img=row.find('.selectbox-item__icon img')[0];
            if(!img)return;
            img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
            img.style.objectFit='cover';img.style.aspectRatio='16 / 9';
            img.onerror=function(){
              if(a.art.fallback&&a.art.fallback!==a.art.url){
                this.onerror=function(){this.onerror=null;this.style.visibility='hidden';};
                this.src=a.art.fallback;
              }else{this.onerror=null;this.style.visibility='hidden';}
            };
          };
        }
        return it;
      }),
        onSelect:function(x){if(x.run)setTimeout(x.run,80);},
        onBack:back?function(){setTimeout(back,80);}:function(){L.Controller.toggle('content');}});
    }
    var batch=null, memo=Object.create(null);
    function setting(key, d) {
      if(!L.Storage || typeof L.Storage.get!=='function')return d;
      var x=L.Storage.get(key,d);
      return x===null||typeof x==='undefined'?d:x;
    }
    function on(value) {return value===true||value===1||value==='true'||value==='1';}
    function register() {
      if(!L.SettingsApi||!L.SettingsApi.addComponent||!L.SettingsApi.addParam)return;
      try {
        L.SettingsApi.addComponent({component:'torrent_lab_tv',name:'Торрент Lab TV'});
        [
          ['labtv_hd_default',true,'Начинать с 4K и 1080p','Если таких раздач нет, показываются все разрешения'],
          ['labtv_parser',false,'Использовать настроенный парсер Lampa','Запрос уйдёт только в парсер, который уже выбран вами; выключено по умолчанию']
        ].forEach(function(a){L.SettingsApi.addParam({component:'torrent_lab_tv',
          param:{name:a[0],type:'trigger',default:a[1]},field:{name:a[2],description:a[3]}});});
      }catch(_){}
    }
    register();
    function listing(res,q,movie,serial,retry) {
      var screen=null, ownObservation=null;
      function present(title,rows,meta){
        if(!hasScreen)return show(title,rows,null,true);
        if(screen&&screen.dead)return;
        if(!screen){
          screen={title:title,rows:rows,meta:meta,onDestroy:function(){if(ownObservation)ownObservation.abort();}};
          L.Activity.push({component:'torrent_lab_tv_list',title:'Торрент Lab TV',labScreen:screen});
        }else if(screen.update)screen.update(title,rows,meta);
      }
      var selection={resolution:on(setting('labtv_hd_default',true))?'high':'all',hideCam:true,format:'all',sort:'speed'};
      if(!res.entries.length) {
        var sources=res.sources||[];
        var unavailable=sources.some(function(s){return s.error&&!/^HTTP 400$/.test(s.error);});
        var title=unavailable?'Не все источники ответили':'Раздачи не найдены';
        function empty(){
          var rows=[{t:'Повторить поиск',f:retry}];
          if(sources.length)rows.push({t:'Состояние источников',f:function(){
            show('Источники',sources.map(function(s){
              var detail=s.error?(s.error==='HTTP 400'&&s.name!=='Парсер Lampa'?'отключён или не настроен':'не ответил'):
                (s.count?'получено: '+s.count+' · нет подходящих раздач':'нет результатов');
              return {t:s.name+' · '+detail,f:empty};
            }),empty,true);
          }});
          show(title,rows,null,true);
        }
        return empty();
      }
      var now=Date.now();
      Object.keys(memo).forEach(function(k){if(now-memo[k].at>=observationTTL)delete memo[k];});
      res.entries.forEach(function(o){o.measured=memo[o.hash]||null;});
      if(selection.resolution==='high'&&!res.entries.some(function(o){return (o.ultra||o.resolution==='1080p')&&!o.low;}))selection.resolution='all';
      var specs=[['high','4K + 1080p'],['4k','4K'],['1080','1080p'],['all','Все']];
      var lastPlayed='', busyOpening=false;
      function list(reset) {
        var ranked=rank(res.entries,selection,Date.now());
        var menu=specs.map(function(v){
          return {key:v[0],tool:v[1],t:'Качество: '+v[1]+(v[0]===selection.resolution?' ✓':''),
            selected:v[0]===selection.resolution,f:function(){
              if(selection.resolution!==v[0]){selection.resolution=v[0];list(true);}
              else if(!hasScreen)list();
            }};
        });
        var advanced=selection.format!=='all'||!selection.hideCam||selection.sort!=='speed';
        menu.push({key:'more',tool:advanced?'Ещё •':'Ещё',t:advanced?'Ещё · фильтры активны':'Ещё',more:true,f:more});
        ranked.forEach(function(o){
          var tag=[o.resolution,o.range,o.quality,o.audio,o.size].filter(Boolean).join(' · ');
          var m=isFresh(o,Date.now())?o.measured:null;
          var speed=m?' · было '+m.mbps.toFixed(1)+' Мбит/с':'';
          menu.push({release:o,measurement:m,t:(tag?'['+tag+'] ':'')+o.title+' · сиды '+o.seeds+speed,f:function(){
            if(serial)seriesFiles(o);else playMovie(o);
          }});
        });
        if(!ranked.length)menu.push({t:'Ничего под эти фильтры · Показать все',f:function(){
          selection.resolution='all';selection.format='all';selection.hideCam=false;list(true);
        }});
        present('Торрент Lab TV: '+q,menu,{
          title:q,count:ranked.length,
          rule:[serial?'Выбери раздачу — откроются серии':'Выбери раздачу — начнётся предзагрузка',
            selection.format==='hdr'?'HDR / Dolby Vision':selection.format==='sdr'?'SDR':''].filter(Boolean).join('  ·  '),
          reset:reset===true
        });
      }
      function more(){
        var rows=[
          {t:'Цвет: '+({all:'любой',hdr:'HDR / Dolby Vision',sdr:'SDR'}[selection.format]),
            f:function(){selection.format=({all:'hdr',hdr:'sdr',sdr:'all'}[selection.format]);list(true);}},
          {t:'Экранки: '+(selection.hideCam?'скрыты':'видны'),f:function(){selection.hideCam=!selection.hideCam;list(true);}},
          {t:'Порядок: '+(selection.sort==='speed'?'по замерам, иначе по сидам':'по сидам'),f:function(){selection.sort=selection.sort==='speed'?'seeds':'speed';list(true);}},
          {t:'Повторить поиск',f:function(){
            if(batch)batch.abort();
            if(screen&&!screen.dead)L.Activity.backward();
            retry();
          }},
          {t:'Источники',f:function(){
            show('Источники',(res.sources||[]).map(function(x){
              return {t:x.name+' · '+(x.error?'недоступен: '+x.error:x.count+' результатов до очистки дублей'),f:more};
            }),more,true);
          }}
        ];
        if(batch)rows.push({t:'Остановить замер скорости',f:function(){batch.abort();list();}});
        else rows.push({t:'Проверить скорость активных раздач',f:function(){runObserve(rank(res.entries,selection,Date.now()));list();}});
        show('Фильтры и источники',rows,list,true);
      }
      function runObserve(rows) {
        if(batch||observing)return toast('Уже читаю статистику');
        if(!rows.length)return toast('Нет раздач под эти фильтры');
        var ctrl=new AbortController(), timeLimit=setTimeout(function(){ctrl.abort();},14000);
        batch=ownObservation=ctrl;
        toast('Проверяю только активные раздачи…');
        (async function(){
          try{
            var results=await observe(rows,ctrl.signal);
            if(ctrl.signal.aborted)return;
            rows.forEach(function(r){
              if(results[r.hash])r.measured=memo[r.hash]=results[r.hash];
              else {r.measured=null;delete memo[r.hash];}
            });
            var count=Object.keys(results).length;
            toast(count?'Получена скорость активных раздач: '+count:
              'Нет новых замеров. Сравнивай по сидам.');
          }catch(e){if(!ctrl.signal.aborted)toast(e.message);}
          finally {
            clearTimeout(timeLimit);batch=null;ownObservation=null;
            if(!launching&&!busyOpening&&screen&&screen.isActive&&screen.isActive()&&
              (!L.Controller.enabled||(L.Controller.enabled()||{}).name==='content'))list();
          }
        }());
      }
      function seriesFiles(o){
        if(launching||serialLaunching)return toast('Уже открываю раздачу');
        if(!playbackBase(true))return toast('В Lampa должен быть выбран TorrServer на этом телевизоре');
        if(batch)batch.abort();
        launching=true;
        var ctl=new AbortController(), loading=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.stop==='function';
        if(loading)L.Loading.start(function(){ctl.abort();},'Получаю список серий…');
        findVideos(o,ctl.signal).then(function(files){
          if(ctl.signal.aborted){if(loading)L.Loading.stop();return;}
          var data=releaseEpisodeRows(L,files,movie,o.title), meta=Object.create(null);
          var seasonIds=Array.from(new Set(data.rows.map(function(row){return row.season;}).filter(function(n){return n!==null;}))).slice(0,20);
          var filePage=0, started=false, timer, resolved;
          var ready=new Promise(function(done){resolved=done;});
          function open(){
            if(started)return;
            if(ctl.signal.aborted||(screen&&screen.dead)||(screen&&screen.isActive&&!screen.isActive())){started=true;clearTimeout(timer);if(loading)L.Loading.stop();resolved();return;}
            started=true;clearTimeout(timer);if(loading)L.Loading.stop();choose();resolved();
          }
          function choose(){
            var rows=data.rows.slice(filePage*24,(filePage+1)*24).map(function(row){
              var ep=meta[row.season+':'+row.episode]||{};
              var num=row.numbers.length>1?row.numbers.join(', '):row.episode;
              var label=row.episode===null?row.name:
                'Сезон '+row.season+' · '+(row.numbers.length>1?'Серии ':'Серия ')+num+
                (ep.name?' · '+ep.name:'')+(row.ambiguous?' · '+row.name:'');
              return {t:label,art:episodeArt(ep,movie),f:function(){openSeriesFile(o,row,files,data.maps[row.season]);}};
            });
            if(filePage)rows.unshift({t:'Предыдущие серии',f:function(){filePage--;choose();}});
            if((filePage+1)*24<data.rows.length)rows.push({t:'Следующие серии',f:function(){filePage++;choose();}});
            show('Серии в раздаче',rows,screen?function(){restorePlaybackFocus(L,screen);}:list,true);
          }
          function metadata(payload){
            seasonIds.forEach(function(n){
              var eps=payload&&payload[n]&&payload[n].episodes;
              if(Array.isArray(eps))eps.forEach(function(ep){if(ep&&Number(ep.episode_number)>0)meta[n+':'+ep.episode_number]=ep;});
            });
            open();
          }
          if(!seasonIds.length||!movie.id||!L.Api||typeof L.Api.seasons!=='function'){open();return ready;}
          timer=setTimeout(open,1500);
          try{L.Api.seasons(movie,seasonIds,metadata);}catch(_){open();}
          return ready;
        }).catch(function(e){
          if(loading)L.Loading.stop();
          if(!ctl.signal.aborted)toast(e.message);
        }).finally(function(){launching=false;});
      }
      async function openSeriesFile(o,row,files,nativeMap){
          if(serialLaunching)return toast('Уже запускаю серию');
          serialLaunching=true;
          try {
          var file=row.file, season=row.season, episode=row.episode;
          var ordered=season!==null&&episode!==null&&!row.ambiguous ?
            episodeQueue(files,file,season,episode,null,nativeMap) : [{file:file,episode:episode}];
          var queue=ordered.map(function(x){
            var title=x.episode===null?String(x.file.path||x.file.name).split(/[\\/]/).pop():('Сезон '+season+' · Серия '+x.episode);
            var entry={title:escape(title),url:stream(o,x.file),torrent_hash:o.hash,id:Number(x.file.id),season:season,episode:x.episode,card:movie,path:x.file.path||x.file.name};
            if(L.Timeline&&typeof L.Timeline.view==='function')entry.timeline=L.Timeline.view(o.hash+':'+x.file.id);
            return entry;
          });
          var ctrl=new AbortController(), hw=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.setProgress==='function'&&typeof L.Loading.stop==='function';
          if(!hw)return toast('В этой версии Lampa недоступно окно предзагрузки серии');
          restorePlaybackFocus(L,screen);
          {
            L.Loading.start(function(){ctrl.abort();},'Предзагрузка серии…',{media:queue[0]});
            try{await preloadEpisode(o,file,L,ctrl.signal);}
            catch(e){if(!ctrl.signal.aborted)toast(e.message);return;}
            finally{L.Loading.stop();}
          }
          if(!ctrl.signal.aborted){
            restorePlaybackFocus(L,screen);
            var clearReturn=watchPlaybackReturn(L,screen);
            try{L.Player.play(Object.assign({},queue[0],{playlist:queue}));}
            catch(err){clearReturn();throw err;}
          }
          } catch(e){toast(e.message);} finally{serialLaunching=false;}
        }
      function playMovie(o){
        if(busyOpening&&lastPlayed===o.hash)return;
        if(batch)batch.abort();
        busyOpening=true;lastPlayed=o.hash;
        try{nativeTorrent(L,o,movie);}
        catch(e){toast(e.message);}
        finally{setTimeout(function(){busyOpening=false;},500);}
      }
      list();
    }
    L.Listener.follow('full',function(e) {
      if(e.type!=='complite'||!e.data||!e.data.movie)return;
      var movie=e.data.movie, body=e.body?root.$(e.body):null;
      if((!body||!body.length)&&e.object&&e.object.activity)body=e.object.activity.render();
      if(!body||!body.length)return;
      var direct=body.find('.full-start-new__buttons, .full-start__buttons').first();
      var area=direct.length?direct:body.find('.buttons--container').first();
      if(!area.length||body.find('.view--torrent-lab-tv').length)return;
      var el=root.$('<div class="full-start__button selector view--torrent-lab-tv"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v15m-4-4 4 4 4-4m6 7V6m-4 4 4-4 4 4"/></svg><span>Торрент Lab TV</span></div>');
      if(direct.length){
        el.addClass('labtv-direct').css({display:'inline-flex',width:'auto',maxWidth:'none',gap:'.4em',alignItems:'center',padding:'0 .72em',whiteSpace:'nowrap'});
        el.find('span').attr('style','display:block!important;position:static!important;padding:0!important;margin:0!important;font-size:.92em;');
        el.find('svg').attr('style','display:block!important;width:1em;height:1em;flex:none;margin:0!important;');
      }
      var searching=false;
      el.on('hover:enter',function(){
        var names=[movie.title||movie.name,movie.original_title||movie.original_name].filter(function(x,i,a){return x&&a.indexOf(x)===i;});
        var serial=movie.media_type==='tv'||movie.number_of_seasons>0||Array.isArray(movie.seasons)&&movie.seasons.length>0||!!(movie.first_air_date&&!movie.release_date);
        async function work(q){
          if(searching)return;
          searching=true;
          toast('Ищу через TorrServer на телевизоре…');
          var opts={L:on(setting('labtv_parser',false))?L:null,force:true};
          var retry=function(){return work(q);};
          try{
            var r=await searchReleases(names,opts);
            if(!body[0]||body[0].isConnected!==false)listing(r,q,movie,serial,retry);
          }catch(e){
            if(!body[0]||body[0].isConnected!==false)show('Не удалось выполнить поиск',[{t:'Повторить поиск',f:retry}],null,true);
          }finally{searching=false;}
        }
        if(searching)return;
        if(!names.length)return;
        return work(names[0]);
      });
      var watch=direct.length?direct.find('.button--play').first():null;
      if(watch&&watch.length)el.insertAfter(watch);
      else if(direct.length)area.prepend(el);
      else area.append(el);
      if(direct.length){
        setTimeout(function(){focusNewCard(L,body,area,el);},115);
        setTimeout(function(){focusNewCard(L,body,area,el);},420);
      }
      if(direct.length){
        function hideModsButton(){
          direct.children('.full-start__button').each(function(){
            var b=root.$(this);
            var label=String(b.text()||b.attr('aria-label')||'').trim().toLowerCase().replace(/[\s'’]/g,'');
            if(label==='mods'||label==='modss'){
              b.removeClass('selector');
              this.style.setProperty('display','none','important');
            }
          });
        }
        hideModsButton();
        if(root.MutationObserver){
          var cardObserver=new root.MutationObserver(hideModsButton);
          cardObserver.observe(direct[0],{childList:true,subtree:true});
        }
      }
    });
  }
  if(typeof module==='object'&&module.exports) module.exports={releaseEpisodeRows:releaseEpisodeRows,searchSeriesReleases:searchReleases,episodeQueries:episodeQueries,pickEpisodeFile:pickEpisodeFile,episodeQueue:episodeQueue,nativeEpisodeMap:nativeEpisodeMap,selectSeriesFile:selectSeriesFile,episodeArt:episodeArt,restorePlaybackFocus:restorePlaybackFocus,focusNewCard:focusNewCard,preloadEpisode:preloadEpisode,normalize:normalize,infoHash:infoHash,videoFiles:videoFiles,search:search,observe:observe,tags:tags,rank:rank,nativeTorrent:nativeTorrent,registerScreen:registerScreen,officialPoster:officialPoster,installPosterRecovery:installPosterRecovery};
  if(root.Lampa && root.Lampa.Listener) {
    installPosterRecovery();
    if(root.appready)boot();
    else root.Lampa.Listener.follow('app',function(e){if(e.type==='ready')boot();});
  }
}(typeof window==='object'?window:globalThis));
