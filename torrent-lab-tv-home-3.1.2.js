/* Torrent Lab TV 3.1.2: Lampa extension. Local TorrServer only; no companion server. */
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
        /\bRUS\b|русск|дубляж/i.test(audioLabelText(title))?'RU':'',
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
    return items.filter(function(o){return seasonMatch(o,filters.season)&&(filters.language!=='ru-only'||o.russian===true)&&(filters.resolution==='all'||(filters.resolution==='4k'?o.ultra:filters.resolution==='1080'?o.resolution==='1080p':o.ultra||o.resolution==='1080p'))&&(!filters.hideCam||!o.low)&&
      (filters.format==='all'||(filters.format==='hdr'?!!o.range&&o.range!=='SDR':o.range==='SDR'));}).slice()
      .sort(function(a,b){
        if(filters.language==='ru'){
          var prefer=Number(b.russian===true)-Number(a.russian===true);
          if(prefer)return prefer;
        }
        var aa=isFresh(a,now), bb=isFresh(b,now);
        var m=(bb?b.measured.mbps:0)-(aa?a.measured.mbps:0);
        var tie=b.seeds-a.seeds||Number(b.ultra)-Number(a.ultra)||a.title.localeCompare(b.title);
        return filters.sort==='seeds'?b.seeds-a.seeds||m||tie:Number(bb)-Number(aa)||m||tie;
      });
  }
  function normalize(sets) {
    var map = Object.create(null);
    sets.forEach(function (set) {
      set.rows.slice(0,1000).forEach(function (item) {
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
        labels.seasons=releaseSeasons(title);labels.russian=russianAudio(title);
        if (!m) m=map[id]=Object.assign({hash:id,magnet:magnet,title:title,size:sizeText(item.Size),seeds:0,sources:[]},labels);
        else {
          ['resolution','range','quality','audio'].forEach(function(k){if(!m[k])m[k]=labels[k];});
          // Same infohash may have conflicting titles. Keep seasons from the displayed title;
          // only adopt a marked alias if we also display that title.
          if(!m.seasons.length&&labels.seasons.length){m.seasons=labels.seasons;m.title=title;}
          m.russian=m.russian||labels.russian;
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

  // Only label seasons when the release title explicitly says so.
  function releaseSeasons(title){
    var s=String(title||'').slice(0,240), ids=new Set(), ranges=[];
    function add(a,b){
      a=Number(a);b=b===undefined?a:Number(b);
      if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<a||b>199||b-a>49)return;
      for(var n=a;n<=b;n++)ids.add(n);
    }
    function collect(re,read){
      var m;while((m=re.exec(s)))read(m);
    }
    function numeric(spec){
      var tokens=spec.match(/\d{1,3}(?:\s*[-–—]\s*\d{1,3})?/g)||[];
      tokens.forEach(function(token){var values=token.split(/\s*[-–—]\s*/);add(values[0],values[1]);});
    }
    collect(/(?:^|[^\p{L}\p{N}])s(\d{1,3})\s*[-–—]\s*s?(\d{1,3})(?![a-z0-9])/giu,function(m){add(m[1],m[2]);ranges.push([m.index,m.index+m[0].length]);});
    collect(/(?:^|[^\p{L}\p{N}])s(\d{1,3})(?=e\d|[^a-z0-9]|$)/giu,function(m){
      if(!ranges.some(function(r){return m.index>=r[0]&&m.index<r[1];}))add(m[1]);
    });
    collect(/(?:^|[^\p{L}\p{N}])(?:seasons?|сезон(?:ы|ов|а)?)[ ._:]*(\d{1,3}(?:\s*[-–—,+&]\s*\d{1,3}|\s+(?:and|и)\s+\d{1,3})*)(?![\p{L}\p{N}])/giu,function(m){
      var tail=s.slice(m.index+m[0].length);
      // "2 сезон: 1–9 серии" is season 2, not seasons 1 through 9.
      // Keep genuine "Season 2 Episodes 1–9", where there is no postfix-season cue.
      var before=s.slice(0,m.index+1);
      var postfix=/(?:^|[^\p{L}\p{N}])\d{1,3}(?:[- ]?(?:й|ые))?[ ._]*$/iu.test(before);
      var episodeUnit=/^\s*(?:сер(?:ия|ии|ию|ий|ие|иям)|эпизод(?:ы|ов|а)?|episodes?|eps?\.?)(?![\p{L}\p{N}])/iu.test(tail);
      if(episodeUnit&&(m[0].indexOf(':')>=0||postfix))return;
      numeric(m[1]);
    });
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,3}(?:\s*[-–—,+&]\s*\d{1,3}|\s+(?:and|и)\s+\d{1,3})*)[ ._]*(?:-?(?:й|ые)[ ._]*)?(?:seasons?|сезон(?:ы|ов|а)?)(?![\p{L}\p{N}])/giu,function(m){numeric(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,2})x(\d{2,3})(?![a-z0-9])/giu,function(m){if(Number(m[2])>0&&Number(m[2])<200)add(m[1]);});
    return Array.from(ids).sort(function(a,b){return a-b;});
  }
  function audioLabelText(title){
    return String(title||'').replace(/(?:^|[\s|;(/\[])\s*(?:subs?(?:titles?)?|субтитры|суб)\s*[:=]\s*[^|;\])]*(?=$|[|;\])])/gi,' ');
  }
  function russianAudio(title){
    return /(?:^|[^\p{L}\p{N}])(?:rus(?:sian)?|ru|рус(?:ская|ский|ское)?|на русском|русская озвучка|дубляж|многоголосый|двухголосый|одноголосый|lost[ ._-]*film|hdrezka|new[ ._-]*studio|кубик в кубе|амедиатека|кравец|гоблин|твшоу|tvshows|red[ ._-]*head[ ._-]*sound)(?:$|[^\p{L}\p{N}])/iu.test(audioLabelText(title));
  }
  function russianFirst(names){
    var seen=new Set(), ru=[], rest=[];
    names.forEach(function(n){
      n=cleanTitle(n);
      var key=n.toLowerCase();
      if(!n||seen.has(key))return;
      seen.add(key);
      (/[а-яё]/i.test(n)?ru:rest).push(n);
    });
    return ru.concat(rest);
  }
  function seasonMatch(o,choice){
    var known=o.seasons||[];
    return choice===undefined||choice==='all'||(choice==='unknown'?!known.length:known.indexOf(choice)>=0);
  }
  function seasonName(value){return value==='all'?'Все сезоны':value==='unknown'?'Сезон не указан':value===0?'Спецвыпуски':'Сезон '+value;}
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
    var labeled=releaseSeasons(releaseTitle);
    var seasons=new Set(labeled), oneSeason=labeled.length===1?labeled[0]:null;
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
    var results=await Promise.all(russianFirst(names).map(function(q){return search(q,opts);}));
    var by=Object.create(null), sources=Object.create(null), entries=[];
    results.forEach(function(row){
      row.entries.forEach(function(it){
        var old=by[it.hash];
        if(!old){by[it.hash]=it;entries.push(it);return;}
        old.seeds=Math.max(old.seeds,it.seeds);
        if(!old.seasons.length&&it.seasons.length){old.seasons=it.seasons;old.title=it.title;}
        old.russian=old.russian||it.russian;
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
      var direct=officialPoster(value);
      return direct?direct.replace(/\/t\/p\/[^/]+\//,'/t/p/'+size+'/'):'';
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
  function labState(storage) {
    var key='labtv_local_state_v4', oldKey='labtv_local_state_v3', data={quality:'',titles:{},hints:{}};
    function hash(h){return typeof h==='string'&&/^[a-f0-9]{40}$/.test(h);}
    function title(v){return typeof v==='string'?v.slice(0,200):'';}
    function id(v){return /^[0-9a-z_-]{1,60}$/i.test(String(v||''))?String(v):'';}
    function cardKey(card){
      card=card||{};
      var identifier=id(card.id), name=title(card.original_name||card.original_title||card.name||card.title).trim().toLowerCase();
      var year=String(card.first_air_date||card.release_date||card.year||'').slice(0,4);
      return name||identifier ? JSON.stringify([isSeriesCard(card)?'tv':'movie',id(card.source)||'tmdb',
        identifier?'id:'+identifier:'name:'+name+':'+year]) : '';
    }
    function quality(v){return ['high','4k','1080','all'].indexOf(v)>=0?v:'';}
    function age(x){return Number(x&&x.at)||0;}
    function trim(obj,n){Object.keys(obj).sort(function(a,b){return age(obj[b])-age(obj[a]);}).slice(n).forEach(function(k){delete obj[k];});}
    function integer(v,min){return v!=null&&v!==''&&Number.isSafeInteger(Number(v))&&Number(v)>=min?Number(v):null;}
    function safeMagnet(value,h){var s=typeof value==='string'?value:'';return s.length<=2048&&infoHash(s)===h?s:'';}
    function parse(k,max){var raw=storage&&storage.getItem(k);return raw&&raw.length<=max?JSON.parse(raw):null;}
    function write(){
      try{
        if(!storage)return;
        var raw=JSON.stringify(data);
        if(raw.length>900000){trim(data.titles,Math.floor(Object.keys(data.titles).length*.9));raw=JSON.stringify(data);}
        if(raw.length<=900000)storage.setItem(key,raw);
      }catch(_){}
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
      r.title=title(item.title)||r.title;r.magnet=safeMagnet(item.magnet,item.hash)||r.magnet;
      if(ek){
        var prior=r.episodes[ek]||{};
        var seconds=Number(position&&position.seconds), percent=Number(position&&position.percent);
        r.episodes[ek]={file:integer(row.file&&row.file.id,0),season:integer(row.season,0),episode:integer(row.episode,1),
          at:at,seconds:seconds>0&&isFinite(seconds)?seconds:prior.seconds||0,
          watched:!!(prior.watched||(percent>=90&&percent<=100))};
        r.episodeKey=ek;
        trim(r.episodes,200);
      }
      r.at=at;t.last=item.hash;t.at=at;
      trim(t.releases,16);trim(data.titles,200);write();
    }
    try{
      var current=parse(key,900000);
      if(current&&typeof current.titles==='object'&&current.titles){
        data.titles=current.titles;data.quality=quality(current.quality);
        if(current.hints&&typeof current.hints==='object')data.hints=current.hints;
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
    return !!(movie&&(movie.media_type==='tv'||movie.media_type==='series'||movie.number_of_seasons>0||
      Array.isArray(movie.seasons)&&movie.seasons.length>0||movie.first_air_date&&!movie.release_date));
  }
  function savedEpisodeIndex(rows,entry){
    if(!entry)return -1;
    return rows.findIndex(function(row){
      if(entry.season!==null&&entry.episode!==null)
        return row.season===entry.season&&row.episode===entry.episode&&(!row.ambiguous||Number(row.file.id)===entry.file);
      return entry.file!==null&&Number(row.file.id)===entry.file;
    });
  }
  function playbackProgress(L,item,file,card,season,episode){
    if(!L.Timeline||typeof L.Timeline.view!=='function')return null;
    // Keep the existing file key. Native Lampa can additionally bind it to a show/season/episode.
    try{
      var nativeCard=isSeriesCard(card)&&!card.original_name?
        Object.assign({},card,{original_name:card.name||card.original_title||card.title||'series'}):card;
      var meta=typeof L.Timeline.link==='function'&&season!==null&&episode!==null?L.Timeline.link(nativeCard,season,episode):null;
      return L.Timeline.view(item.hash+':'+file.id,meta);
    }catch(_){return null;}
  }
  function installPlaybackHistory(L,onProgress,storage){
    var active=null, moviePending=null, originalUpdate=L.Timeline&&L.Timeline.update;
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
          return makeMarker({timeline:x},row);
        }).filter(Boolean);
        if(entries.some(function(x){return x.hash===s.current;}))active={
          item:item,card:cardData(s.card),entries:entries,current:s.current,
          nativeFilm:s.nativeFilm===true,bookmarked:s.bookmarked===true,
          started:s.started,until:s.until,launched:true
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
      if(!Number.isFinite(time)||!Number.isFinite(duration)||duration<0)return null;
      if(p.profile!=null&&m.profile!==null&&Number(p.profile)!==m.profile)return null;
      if(!Number.isFinite(percent))percent=duration>0?100*time/duration:0;
      if(percent<0||percent>100)return null;
      // Android may mark previous playlist entries at 100/0/0 before the returned item.
      // Only accept that event for the currently identified item, not an unopened sibling.
      var ended=time===0&&duration===0&&percent===100&&s.current===m.hash;
      if(time===0&&!ended)return null;
      // Opening/closing a resumed player without playback often repeats the cached position.
      if(ended&&m.percent>=100||!ended&&Math.abs(time-m.time)<0.51&&(!m.seen||percent===m.percent))return null;
      return {time:time,duration:duration,percent:percent,ended:ended};
    }
    function confirm(s,m,progress){
      if(active!==s)return;
      s.launched=true;
      var changedItem=s.current!==m.hash;
      s.current=m.hash;
      var previousPercent=m.percent;
      var first=!m.seen;
      m.seen=true;m.time=progress.time;m.duration=progress.duration;m.percent=progress.percent;
      if(!s.bookmarked&&!s.nativeFilm&&s.card.id&&L.Favorite&&typeof L.Favorite.add==='function'){
        try{L.Favorite.add('history',s.card,100);s.bookmarked=true;}catch(_){}
      }
      if(first||changedItem||Math.abs(progress.time-m.lastSavedTime)>=5||progress.percent>=90&&previousPercent<90||progress.ended){
        m.lastSavedTime=progress.time;
        if(typeof onProgress==='function')try{onProgress(s.card,s.item,m.row,progress);}catch(_){}
        storePending(s);
      }
    }
    function bindHandler(entry,s,marker){
      var t=entry&&entry.timeline;
      if(!t||typeof t.handler!=='function'||!marker)return;
      var handler=t.handler;
      t.handler=function(p,time,duration){
        var progress=active===s&&s.until>now()?validUpdate(s,marker,{percent:p,time:time,duration:duration}):null;
        var result=handler.apply(this,arguments);
        if(progress)confirm(s,marker,progress);
        return result;
      };
    }
    function begin(item,card,files,asMovie,ambiguous){
      var digest=itemData(item),markers=[],seen=new Set();
      if(!digest)return function(){};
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
        nativeFilm:asMovie===true,bookmarked:false,started:started,until:started+maxAge,launched:false};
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
        var s=active, m=s&&s.launched&&s.until>now()&&p&&s.entries.find(function(x){return x.hash===p.hash;});
        var progress=m&&validUpdate(s,m,p), change=p;
        if(progress){
          var meta=linked(s,m);
          if(meta&&p.card&&p.card!==meta.card)progress=null;
          else if(meta)change=Object.assign({},p,meta);
        }
        var result=originalUpdate.apply(this,[change].concat(Array.prototype.slice.call(arguments,1)));
        if(progress)confirm(s,m,progress);
        return result;
      };
    }catch(_){}
    revive();
    if(L.Listener&&typeof L.Listener.follow==='function')L.Listener.follow('torrent_file',function(e){
      if(!e||!moviePending)return;
      if(e.type==='list_close'){moviePending=null;return;}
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
      function launched(data){
        if(active&&doesMatch(active,data)){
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
    return pct>=90&&pct<=100;
  }
  async function serverReady(signal){
    try{return Array.isArray(await json('/torrents',{action:'list'},1900,signal));}
    catch(_){return false;}
  }
  function failedBuffer(code){
    return new Error(code==='server'?'Локальный TorrServer недоступен':
      code==='peers'?'Буфер остановился: от пиров не поступают нужные данные':
      'TorrServer отвечает, но не вернул прогресс буфера');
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
  function watchPlaybackReturn(L,screen,reopen) {
    var d=root.document, hidden=false, listener=L.Player&&L.Player.listener;
    var timeout=null, closed=false;
    function clear(){
      if(timeout!==null)clearTimeout(timeout);
      if(d&&d.removeEventListener)d.removeEventListener('visibilitychange',onVisibility);
      if(listener&&listener.remove)listener.remove('destroy',after);
    }
    function after(){if(closed)return;closed=true;clear();setTimeout(function(){if(restorePlaybackFocus(L,screen)&&reopen)reopen();},180);}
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
        await wait(700,signal);
      } while(Date.now()<deadline && !(signal && signal.aborted));
    }
    if(signal&&signal.aborted)throw new Error('Запуск отменён');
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
    var started=Date.now(), lastProgress=started, lastBytes=-1, first=true, errors=0, stats=false;
    while(Date.now()-started<120000 && Date.now()-lastProgress<30000){
      var s=null;
      try{s=await json(route+(first?'&preload':'')+'&stat',null,2600,signal);}
      catch(e){if(signal.aborted)throw e;if(++errors>=3&&!await serverReady(signal))throw failedBuffer('server');}
      if(s){first=false;errors=0;}
      if(signal.aborted)throw new Error('Предзагрузка отменена');
      if(s){
        var bytes=finite(s.preloaded_bytes), target=finite(s.preload_size);
        var pct=target?Math.min(100,100*bytes/target):0;
        stats=stats||target>0;
        if(bytes>lastBytes){lastBytes=bytes;lastProgress=Date.now();}
        L.Loading.setProgress(pct,finite(s.download_speed)?(s.download_speed*8/1e6).toFixed(1)+' Мбит/с':
          target?'Ждём данные от пиров':'Ждём статистику TorrServer');
        if(target&&pct>=95)return;
      }
      await wait(850,signal);
    }
    if(!await serverReady(signal))throw failedBuffer('server');
    throw failedBuffer(stats?'peers':'stats');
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
      var rowHeight=5.35, stride=rowHeight+.38;
      var css=$('<style></style>').text(
        '.torrent-lab-tv-full{width:100%;padding:1.05em 2em 0;box-sizing:border-box;background:linear-gradient(135deg,#242527,#1c1e20 67%,#222427);color:#f5f5f4}' +
        '.torrent-lab-tv-full .lab-shell{margin:0 3px .74em 0;padding:.82em 1em .74em;border-radius:.9em;background:#333537;background:linear-gradient(115deg,#3b3e40,#303234 68%);border:1px solid rgba(255,255,255,.15);box-shadow:inset 0 1px rgba(255,255,255,.08)}' +
        '.torrent-lab-tv-full .lab-head{font-size:1.68em;font-weight:600;line-height:1.17;color:#fafafa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.torrent-lab-tv-full .lab-sub{font-size:.77em;color:#d0d2d3;line-height:1.34;margin:.34em 0 .58em}' +
        '.torrent-lab-tv-full .lab-tools{display:flex;flex-wrap:wrap;gap:.45em}' +
        '.torrent-lab-tv-full .lab-tools:empty{display:none}' +
        '.torrent-lab-tv-full .lab-viewport{width:100%;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y;padding:3px;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#797d80 transparent}' +
        '.torrent-lab-tv-full .lab-viewport::-webkit-scrollbar{width:5px}' +
        '.torrent-lab-tv-full .lab-viewport::-webkit-scrollbar-thumb{background:#797d80;border-radius:4px}' +
        '.torrent-lab-tv-full .lab-items{position:relative;box-sizing:border-box}' +
        '.torrent-lab-tv-full .lab-items>.lab-button{position:absolute;left:0;right:6px;height:' + rowHeight + 'em;overflow:hidden}' +
        '.torrent-lab-tv-full .lab-button{box-sizing:border-box;border:2px solid rgba(255,255,255,.08)!important;outline:none!important;box-shadow:none!important;background:#282a2d!important;color:#ededed!important;border-radius:.76em;transition:none!important}' +
        '.torrent-lab-tv-full .lab-button.lab-current{border-color:#fff!important;background:#424649!important;box-shadow:inset 0 0 0 2px #292b2d!important;color:#fff!important}' +
        '.torrent-lab-tv-full .lab-tool{padding:.49em .83em;font-size:.81em;background:#292b2d!important;white-space:nowrap;border-radius:2em}' +
        '.torrent-lab-tv-full .lab-tool.lab-selected:not(.lab-current){background:#50555a!important;color:#fff!important;border-color:#747a80!important}' +
        '.torrent-lab-tv-full .lab-tool.lab-more{margin-left:auto}' +
        '.torrent-lab-tv-full .lab-row{display:grid;grid-template-columns:4.15em minmax(0,1fr) 5.3em 3.25em;align-items:center;gap:.78em;padding:.43em .82em;min-height:0}' +
        '.torrent-lab-tv-full .lab-left{min-width:0}' +
        '.torrent-lab-tv-full .lab-title{color:#f8f8f8;font-size:.97em;font-weight:600;line-height:1.2;max-height:2.4em;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:break-word}' +
        '.torrent-lab-tv-full .lab-meta{color:#d1d3d5;font-size:.71em;line-height:1.2;max-height:2.4em;margin-top:.24em;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:break-word}' +
        '.torrent-lab-tv-full .lab-meta:empty{display:none}' +
        '.torrent-lab-tv-full .lab-tag{text-align:center;justify-self:start;white-space:nowrap;font-size:.77em;color:#ededed;background:#3a3d40;border:1px solid #52565a;border-radius:2em;padding:.24em .44em;letter-spacing:.015em;font-weight:650}' +
        '.torrent-lab-tv-full .lab-tag.is-uhd{color:#f3e5b3;background:#484031;border-color:#6b5a3f}' +
        '.torrent-lab-tv-full .lab-tag.is-unknown{color:#d0d2d5;background:transparent;border-color:transparent}' +
        '.torrent-lab-tv-full .lab-stat{white-space:nowrap;text-align:right;font-size:.83em;font-weight:650;color:#f1f1f2;font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis}' +
        '.torrent-lab-tv-full .lab-stat small{display:block;margin-top:.12em;color:#d0d2d4;font-size:.72em;font-weight:450}' +
        '.torrent-lab-tv-full .lab-seeds{color:#c6e2d2}' +
        '.torrent-lab-tv-full .lab-bottom{padding:.55em .85em;display:flex;align-items:center}' +
        '.torrent-lab-tv-full .lab-continue{gap:.7em;font-weight:600;background:#303a38!important;border-color:#485b54!important}' +
        '.torrent-lab-tv-full .lab-continue:before{content:"";flex:none;width:0;height:0;border-top:.30em solid transparent;border-bottom:.30em solid transparent;border-left:.47em solid #d5efdc}' +
        '.torrent-lab-tv-full .lab-continue>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;line-height:1.24;min-width:0}' +
        '@supports ((backdrop-filter:blur(4px)) or (-webkit-backdrop-filter:blur(4px))){.torrent-lab-tv-full .lab-shell{background:linear-gradient(115deg,rgba(255,255,255,.12),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}}' +
        '@media(max-width:780px){.torrent-lab-tv-full{padding:.7em .62em 0}.torrent-lab-tv-full .lab-shell{padding:.58em .65em .56em}.torrent-lab-tv-full .lab-head{font-size:1.37em}.torrent-lab-tv-full .lab-row{grid-template-columns:3.25em minmax(0,1fr) 4.15em 2.3em;gap:.35em;padding:.38em .5em}.torrent-lab-tv-full .lab-title{font-size:.88em}.torrent-lab-tv-full .lab-stat{font-size:.72em}}'
      );
      var header=$('<div class="lab-head"></div>');
      var sub=$('<div class="lab-sub"></div>');
      var tools=$('<div class="lab-tools"></div>');
      var viewport=$('<div class="lab-viewport"></div>');
      var content=$('<div class="lab-items"></div>');
      frame.append(css,$('<div class="lab-shell"></div>').append(header,sub,tools),viewport);
      viewport.append(content);
      var last=-1, lastTool=0, items=[], toolCount=0, disposed=false, started=false, lastTitle='', layoutTimer, pending=[], makeWindow=null, scrollListener, total=0;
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
        if(!total)return;
        last=Math.max(0,Math.min(i,total-1));
        if(last<toolCount)lastTool=last;
        items.forEach(function(row,k){row.toggleClass('lab-current',k===last);});
      }
      function focus(i) {
        if(!total)return;
        i=Math.max(0,Math.min(i,total-1));
        if(i>=toolCount&&makeWindow)makeWindow(i-toolCount);
        repaint(i);
        if(!items[last])return;
        ctl.collectionFocus(items[last][0],frame);
        if(last>=toolCount)keepVisible(items[last]);
      }
      function setup(){
        ctl.add('content',{
          toggle:function(){ctl.collectionSet(frame);focus(last);},
          up:function(){if(last===toolCount&&toolCount)focus(lastTool);else if(last>toolCount||!toolCount)focus(last-1);},
          down:function(){
            if(last<toolCount){if(total>toolCount)focus(toolCount);}
            else focus(last+1);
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
        var oldKey=items[last]&&items[last].attr('data-lab-key')||(last>=toolCount&&pending[last-toolCount]&&pending[last-toolCount].release||{}).hash;
        lastTitle=title;
        header.text(meta.title||title.replace(/^Торрент Lab TV:\s*/,''));
        sub.text([typeof meta.count==='number'?'Раздач: '+meta.count:'',meta.rule,meta.page].filter(Boolean).join('  ·  '));
        content.empty();tools.empty();
        var top=rows.filter(function(r){return r.tool;});
        pending=rows.filter(function(r){return !r.tool;});
        toolCount=top.length;lastTool=Math.min(lastTool,Math.max(0,toolCount-1));
        items=[];
        total=toolCount+pending.length;
        function add(r,i){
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
            desc.text([o.range,o.quality,o.audio,r.remembered?'Последняя раздача':r.opened?'Ранее открывали':'',m?'Замер: '+m.mbps.toFixed(1)+' Мбит/с':''].filter(Boolean).join('  ·  '));
            left.append($('<div class="lab-title"></div>').attr('title',o.title).text(o.title),desc);
            var size=$('<div class="lab-stat lab-size"></div>').text(o.size||'—').append($('<small></small>').text('Размер'));
            var seeds=$('<div class="lab-stat lab-seeds"></div>').text(o.seeds).append($('<small></small>').text('Сиды'));
            label.addClass('lab-row').append(tag,left,size,seeds);
          }else{
            label.addClass('lab-bottom');
            if(r.key==='lab-continue')label.addClass('lab-continue').append($('<span></span>').text(r.t));
            else label.text(r.t);
          }
          if(!r.tool){
            var next=i+1;
            while(next<Math.min(total,i+pageSize+1)&&!items[next])next++;
            if(items[next])label.insertBefore(items[next]);else content.append(label);
          }
          if(!r.tool)label.css('top',((i-toolCount)*stride)+'em');
          label.on('hover:focus',function(){repaint(i);if(i>=toolCount)keepVisible(label);});
          label.on('hover:enter',function(){repaint(i);if(r.f)r.f();});
          items[i]=label;
        }
        top.forEach(add);
        var from=-1, to=-1;
        content.css('height',(pending.length*stride+.5)+'em');
        makeWindow=function(index){
          var begin=Math.max(0,Math.min(Math.floor((index-8)/8)*8,pending.length-pageSize));
          var end=Math.min(begin+pageSize,pending.length);
          if(from===begin&&to===end)return;
          for(var j=from;j>=0&&j<to;j++){
            if(j<begin||j>=end){var k=j+toolCount;if(items[k]){items[k].remove();delete items[k];}}
          }
          for(var k=begin;k<end;k++)if(!items[k+toolCount])add(pending[k],k+toolCount);
          from=begin;to=end;
        };
        if(scrollListener)viewport[0].removeEventListener('scroll',scrollListener);
        scrollListener=function(){
          if(!pending.length)return;
          var v=viewport[0], rowHeight=content[0].offsetHeight/(pending.length+.5/stride);
          if(!rowHeight)return;
          var index=Math.floor(v.scrollTop/rowHeight);
          if(index>=from+12||index<from)makeWindow(index+5);
          if(last>=toolCount&&items[last])repaint(last);
        };
        viewport[0].addEventListener('scroll',scrollListener,{passive:true});
        var oldTool=oldKey?top.findIndex(function(r){return r.key===oldKey;}):-1;
        function rowKey(r){return r.key||r.release&&r.release.hash;}
        var prev=reset?-1:pending.findIndex(function(r){return rowKey(r)===oldKey;});
        var preferred=!meta.reset&&meta.preferred?pending.findIndex(function(r){return rowKey(r)===meta.preferred;}):-1;
        var chosen=prev>=0?prev:preferred>=0?preferred:0;
        makeWindow(chosen);
        last=oldTool>=0?oldTool:pending.length?toolCount+chosen:0;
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
  function playbackServices(L){
    if(root.torrentLabBridgeServices)return root.torrentLabBridgeServices;
    var storage;
    try{storage=root.localStorage;}catch(_){}
    var state=labState(storage);
    var history=installPlaybackHistory(L,function(card,item,row,progress){
      state.remember(card,item,row,{seconds:progress.time,percent:progress.percent});
    },storage);
    root.torrentLabBridgeServices={state:state,history:history};
    return root.torrentLabBridgeServices;
  }
  function boot() {
    var L=root.Lampa;
    if(!L || !root.$ || root.torrentLabTVLoaded) return;
    root.torrentLabTVLoaded=true;
    installPosterRecovery();
    var hasScreen=registerScreen(L), services=playbackServices(L);
    var saved=services.state, playbackHistory=services.history;
    var toast=function(s){if(L.Noty && L.Noty.show)L.Noty.show(escape(s));};
    function escape(s) {var d=document.createElement('span');d.textContent=String(s);return d.innerHTML;}
    var closeArtView=null;
    var episodePlaceholder='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 160 90%22%3E%3Crect width=%22160%22 height=%2290%22 fill=%22%23323842%22/%3E%3Cpath d=%22M73 33l20 12-20 12z%22 fill=%22%23969fab%22/%3E%3C/svg%3E';
    function stopImages(){if(closeArtView){closeArtView();closeArtView=null;}}
    function show(title, rows, back, fullsize) {
      stopImages();
      var active=true, images=null;
      var artJobs=new WeakMap();
      if(typeof root.IntersectionObserver==='function'&&rows.some(function(r){return !!r.art;})){
        images=new root.IntersectionObserver(function(entries,obs){
          entries.forEach(function(e){
            if(!active||!e.isIntersecting||!e.target.isConnected)return;
            obs.unobserve(e.target);
            var job=artJobs.get(e.target);
            if(job)job();
          });
        },{rootMargin:'90px'});
      }
      closeArtView=function(){active=false;if(images)images.disconnect();};
      L.Select.show({title:escape(title),fullsize:!!fullsize,items:rows.map(function(a){
        var it={title:escape(a.t),run:a.f,selected:a.selected===true};
        if(a.art){
          // Reserve the thumbnail slot even while episode metadata is still loading.
          it.thumbnail=episodePlaceholder;
          it.onDraw=function(row){
            var label=row.find('.selectbox-item__title')[0];
            var img=row.find('.selectbox-item__icon img')[0];
            var content='', visible=!images;
            if(img){
              img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';
              img.loading=images?'eager':'lazy';
              img.style.width='6em';img.style.height='3.375em';img.style.objectFit='cover';
              img.style.backgroundColor='#323436';img.style.borderRadius='.48em';
            }
            function refresh(){
              if(!img||!visible||content===a.art.url)return;
              content=a.art.url;
              img.onerror=null;
              if(!content){img.src=episodePlaceholder;return;}
              img.onerror=function(){
                this.onerror=null;
                if(a.art.fallback&&a.art.fallback!==content){
                  this.onerror=function(){this.onerror=null;this.src=episodePlaceholder;};
                  this.src=a.art.fallback;
                }else this.src=episodePlaceholder;
              };
              img.src=content;
            }
            if(img&&images){
              artJobs.set(img,function(){visible=true;refresh();});
              images.observe(img);
            }else refresh();
            // Update only this live row, not the Select screen: focus and scroll stay intact.
            a.refresh=function(){
              if(!active)return;
              if(label&&label.isConnected&&label.textContent!==a.t)label.textContent=a.t;
              if(img&&img.isConnected)refresh();
            };
          };
        }
        return it;
      }),
        onSelect:function(x){stopImages();if(x.run)setTimeout(x.run,80);},
        onBack:function(){stopImages();if(back)setTimeout(back,80);else L.Controller.toggle('content');}});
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
      var selection={resolution:saved.getQuality()||(on(setting('labtv_hd_default',true))?'high':'all'),hideCam:true,format:'all',sort:'speed',season:'all',language:'ru'};
      var previous=saved.release(movie), returnToEmpty=null;
      function backToReleaseList(){
        if(screen)return restorePlaybackFocus(L,screen);
        if(returnToEmpty)return returnToEmpty();
        return list();
      }
      function fromHistory(r){
        return Object.assign(tags(r.title,0),{hash:r.hash,magnet:r.magnet||'magnet:?xt=urn:btih:'+r.hash,
          title:r.title||'Сохранённая раздача',sources:[],size:'',seeds:0});
      }
      function continueRow(){
        if(!previous)return null;
        var last=previous.episodes[previous.episodeKey];
        var detail=last&&last.season!==null&&last.episode!==null?' · С'+last.season+' Э'+last.episode:'';
        return {key:'lab-continue',t:'Продолжить'+detail+' · '+(previous.title||'сохранённая раздача'),f:function(){
          var item=res.entries.find(function(o){return o.hash===previous.hash;})||fromHistory(previous);
          if(serial)seriesFiles(item,last,true);else playMovie(item);
        }};
      }
      if(!res.entries.length) {
        var sources=res.sources||[];
        var unavailable=sources.some(function(s){return s.error&&!/^HTTP 400$/.test(s.error);});
        var title=res.localOffline?'Локальный TorrServer недоступен':
          unavailable?'Не все источники ответили':'Раздачи не найдены';
        function empty(){
          var rows=[{t:'Повторить поиск',f:retry}];
          var keep=continueRow();
          if(keep)rows.unshift(keep);
          if(sources.length)rows.push({t:'Состояние источников',f:function(){
            show('Источники',sources.map(function(s){
              var detail=s.error?(s.error==='HTTP 400'&&s.name!=='Парсер Lampa'?'отключён или не настроен':'не ответил'):
                (s.count?'получено: '+s.count+' · нет подходящих раздач':'нет результатов');
              return {t:s.name+' · '+detail,f:empty};
            }),empty,true);
          }});
          show(title,rows,null,true);
        }
        returnToEmpty=empty;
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
              if(selection.resolution!==v[0]){selection.resolution=v[0];saved.setQuality(v[0]);list(true);}
              else if(!hasScreen)list();
            }};
        });
        if(serial)menu.push({key:'season',tool:selection.season==='all'?'Сезон: все':seasonName(selection.season),t:'Сезон: '+seasonName(selection.season),
          selected:selection.season!=='all',f:chooseSeason});
        previous=saved.release(movie);
        var preferred=previous&&previous.hash;
        var advanced=selection.format!=='all'||!selection.hideCam||selection.sort!=='speed'||selection.language!=='ru';
        menu.push({key:'more',tool:advanced?'Ещё •':'Ещё',t:advanced?'Ещё · фильтры активны':'Ещё',more:true,f:more});
        var keep=continueRow();
        if(keep)menu.push(keep);
        ranked.forEach(function(o){
          var tag=[o.resolution,o.range,o.quality,o.audio,o.size].filter(Boolean).join(' · ');
          var m=isFresh(o,Date.now())?o.measured:null;
          var speed=m?' · было '+m.mbps.toFixed(1)+' Мбит/с':'';
          menu.push({release:o,measurement:m,remembered:o.hash===preferred,opened:!previous&&o.hash===saved.openedBefore(movie),t:(tag?'['+tag+'] ':'')+o.title+' · сиды '+o.seeds+speed,f:function(){
            if(serial)seriesFiles(o);else playMovie(o);
          }});
        });
        if(!ranked.length)menu.push({t:(typeof selection.season==='number'?'Нет раздач: '+seasonName(selection.season):'Ничего под эти фильтры')+' · Показать все',f:function(){
          selection.resolution='all';selection.format='all';selection.hideCam=false;selection.season='all';selection.language='all';list(true);
        }});
        present('Торрент Lab TV: '+q,menu,{
          title:q,count:ranked.length,
          rule:[serial?'Выбери раздачу — откроются серии':'Выбери раздачу — начнётся предзагрузка',
            selection.language==='ru'?'Русский в приоритете':selection.language==='ru-only'?'Только с пометкой о русской озвучке':'',
            selection.format==='hdr'?'HDR / Dolby Vision':selection.format==='sdr'?'SDR':''].filter(Boolean).join('  ·  '),
          reset:reset===true, preferred:previous?'lab-continue':preferred
        });
      }
      function chooseSeason(){
        var available=Object.create(null), unknown=0;
        var eligible=rank(res.entries,Object.assign({},selection,{season:'all'}),Date.now());
        // Count visible matches for the current quality and language, but do not hide seasons
        // detected under another quality: the user can still select them.
        res.entries.forEach(function(o){(o.seasons||[]).forEach(function(n){available[n]=0;});});
        (Array.isArray(movie.seasons)?movie.seasons:[]).slice(0,100).forEach(function(entry){
          if(!entry||entry.season_number==null)return;
          var n=Number(entry.season_number);
          if(Number.isInteger(n)&&n>=0&&n<=199)available[n]=0;
        });
        var catalog=Number(movie.number_of_seasons);
        if(Number.isInteger(catalog)&&catalog>0&&catalog<=50)for(var n=1;n<=catalog;n++)available[n]=0;
        eligible.forEach(function(o){if(!(o.seasons||[]).length)unknown++;else o.seasons.forEach(function(n){available[n]++;});});
        var values=['all'].concat(Object.keys(available).map(Number).sort(function(a,b){return a-b;}));
        if(res.entries.some(function(o){return !(o.seasons||[]).length;}))values.push('unknown');
        show('Сезон в раздаче',values.map(function(v){
          var count=v==='all'?eligible.length:v==='unknown'?unknown:available[v];
          return {t:seasonName(v)+' · '+count,selected:selection.season===v,f:function(){selection.season=v;list(true);}};
        }),function(){list();},true);
      }
      function more(){
        var rows=[
          {t:'Язык: '+({ru:'русский в приоритете','ru-only':'только с пометкой о русской озвучке',all:'любой'}[selection.language]),
            f:function(){selection.language=({ru:'ru-only','ru-only':'all',all:'ru'}[selection.language]);list(true);}},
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
      function seriesFiles(o,exact,fromContinue){
        if(launching||serialLaunching)return toast('Уже открываю раздачу');
        if(!playbackBase(true))return toast('В Lampa должен быть выбран TorrServer на этом телевизоре');
        if(batch)batch.abort();
        launching=true;
        var ctl=new AbortController(), loading=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.stop==='function';
        if(loading)L.Loading.start(function(){ctl.abort();},'Получаю список серий…');
        findVideos(o,ctl.signal).then(function(files){
          if(ctl.signal.aborted){if(loading)L.Loading.stop();return;}
          var data=releaseEpisodeRows(L,files,movie,o.title), meta=Object.create(null);
          var chosenSeason=!exact&&typeof selection.season==='number'?selection.season:null;
          var chosenRows=chosenSeason===null?[]:data.rows.filter(function(row){return row.season===chosenSeason;});
          if(chosenRows.length)data.rows=chosenRows;
          var seasonIds=Array.from(new Set(data.rows.map(function(row){return row.season;}).filter(function(n){return n!==null;}))).slice(0,20);
          var lastEpisode=exact||saved.lastEpisode(movie,o.hash);
          var exactIndex=savedEpisodeIndex(data.rows,lastEpisode);
          if(exact&&exactIndex<0)throw new Error('Сохранённая серия недоступна в этой раздаче');
          var filePage=0, started=false, timer, resolved;
          function initial(){
            if(exactIndex>=0)return exactIndex;
            var first=data.rows.findIndex(function(r){
              var entry=saved.episode(movie,o.hash,r);
              return !(entry&&entry.watched)&&!saved.watched(movie,r)&&!watchedFromTimeline(playbackProgress(L,o,r.file,movie,r.season,r.episode));
            });
            return first<0?0:first;
          }
          var ready=new Promise(function(done){resolved=done;});
          function open(){
            if(started)return;
            if(ctl.signal.aborted||(screen&&screen.dead)||(screen&&screen.isActive&&!screen.isActive())){started=true;clearTimeout(timer);if(loading)L.Loading.stop();resolved();return;}
            started=true;clearTimeout(timer);if(loading)L.Loading.stop();var i=initial();filePage=Math.floor(i/12);choose(data.rows[i]&&data.rows[i].file.id);resolved();
          }
          var visibleEpisodeRows=[];
          function decorate(row,o){
            var ep=meta[row.season+':'+row.episode]||{};
            var num=row.numbers.length>1?row.numbers.join(', '):row.episode;
            var label=row.episode===null?row.name:
              'Сезон '+row.season+' · '+(row.numbers.length>1?'Серии ':'Серия ')+num+
              (ep.name?' · '+ep.name:'')+(row.ambiguous?' · '+row.name:'');
            var entry=saved.episode(movie,o.hash,row);
            var watched=(entry&&entry.watched)||saved.watched(movie,row)||watchedFromTimeline(playbackProgress(L,o,row.file,movie,row.season,row.episode));
            var last=saved.lastEpisode(movie,o.hash)||lastEpisode;
            return {t:(watched?'✓ ':'')+label+(last&&savedEpisodeIndex([row],last)>=0?' · Последняя серия':''),art:episodeArt(ep,movie)};
          }
          function choose(focused){
            visibleEpisodeRows=[];
            var rows=data.rows.slice(filePage*12,(filePage+1)*12).map(function(row,index){
              var entry=decorate(row,o);
              entry.selected=focused==null?index===0:Number(row.file.id)===Number(focused);
              entry.f=function(){
                openSeriesFile(o,row,files,data.maps[row.season],function(){
                  var i=savedEpisodeIndex(data.rows,saved.lastEpisode(movie,o.hash));
                  if(i>=0){filePage=Math.floor(i/12);choose(data.rows[i].file.id);}
                  else choose(row.file.id);
                },backToReleaseList);
              };
              visibleEpisodeRows.push({row:row,entry:entry});
              return entry;
            });
            if(filePage)rows.unshift({t:'Предыдущие серии',f:function(){filePage--;choose();}});
            if((filePage+1)*12<data.rows.length)rows.push({t:'Следующие серии',f:function(){filePage++;choose();}});
            show('Серии в раздаче'+(chosenRows.length?' · '+seasonName(chosenSeason):chosenSeason!==null?' · Не удалось однозначно определить сезон':''),rows,backToReleaseList,true);
          }
          function metadata(payload){
            seasonIds.forEach(function(n){
              var eps=payload&&payload[n]&&payload[n].episodes;
              if(Array.isArray(eps))eps.forEach(function(ep){if(ep&&Number(ep.episode_number)>0)meta[n+':'+ep.episode_number]=ep;});
            });
            if(!started){open();return;}
            visibleEpisodeRows.forEach(function(x){
              var detail=decorate(x.row,o);
              x.entry.t=detail.t;x.entry.art=detail.art;
              if(x.entry.refresh)x.entry.refresh();
            });
          }
          if(!seasonIds.length||!movie.id||!L.Api||typeof L.Api.seasons!=='function'){open();return ready;}
          timer=setTimeout(open,1500);
          try{L.Api.seasons(movie,seasonIds,metadata);}catch(_){open();}
          return ready;
        }).catch(function(e){
          if(loading)L.Loading.stop();
          if(!ctl.signal.aborted)return serverReady(ctl.signal).then(function(online){
            if(ctl.signal.aborted||(screen&&!screen.isActive()))return;
            show(online?(exact?'Не удалось восстановить сохранённую серию':'Не получен список файлов раздачи'):'Локальный TorrServer недоступен',[
              {t:'Повторить',f:function(){seriesFiles(o,exact,fromContinue);}},
              {t:fromContinue?'Повторить поиск раздач':'К раздачам',f:function(){if(fromContinue){if(screen&&!screen.dead)L.Activity.backward();retry();}else backToReleaseList();}}
            ],backToReleaseList,true);
          });
        }).finally(function(){launching=false;});
      }
      async function openSeriesFile(o,row,files,nativeMap,reopen,backToList){
          if(serialLaunching)return toast('Уже запускаю серию');
          serialLaunching=true;
          try {
          var file=row.file, season=row.season, episode=row.episode;
          var ordered=season!==null&&episode!==null&&!row.ambiguous ?
            episodeQueue(files,file,season,episode,null,nativeMap) : [{file:file,episode:episode}];
          var queue=ordered.map(function(x){
            var title=x.episode===null?String(x.file.path||x.file.name).split(/[\\/]/).pop():('Сезон '+season+' · Серия '+x.episode);
            var entry={title:escape(title),url:stream(o,x.file),torrent_hash:o.hash,id:Number(x.file.id),season:season,episode:x.episode,card:movie,path:x.file.path||x.file.name};
            var timeline=playbackProgress(L,o,x.file,movie,season,x.episode);
            if(timeline)entry.timeline=timeline;
            return entry;
          });
          var ctrl=new AbortController(), hw=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.setProgress==='function'&&typeof L.Loading.stop==='function';
          if(!hw)return toast('В этой версии Lampa недоступно окно предзагрузки серии');
          restorePlaybackFocus(L,screen);
          {
            L.Loading.start(function(){ctrl.abort();},'Предзагрузка серии…',{media:queue[0]});
            var error;
            try{await preloadEpisode(o,file,L,ctrl.signal);}
            catch(e){error=e;}
            finally{L.Loading.stop();}
            if(ctrl.signal.aborted){if(reopen)reopen();return;}
            if(error){
              show(error.message,[
                {t:'Повторить',f:function(){openSeriesFile(o,row,files,nativeMap,reopen,backToList);}},
                {t:'К раздачам',f:backToList}
              ],reopen,true);
              return;
            }
          }
          if(!ctrl.signal.aborted){
            restorePlaybackFocus(L,screen);
            var clearReturn=watchPlaybackReturn(L,screen,reopen);
            var cancelHistory=playbackHistory.startSeries(queue,o,movie,row.ambiguous);
            try{L.Player.play(Object.assign({},queue[0],{playlist:queue}));}
            catch(err){cancelHistory();clearReturn();throw err;}
          }
          } catch(e){toast(e.message);} finally{serialLaunching=false;}
        }
      function playMovie(o){
        if(busyOpening&&lastPlayed===o.hash)return;
        if(batch)batch.abort();
        busyOpening=true;lastPlayed=o.hash;
        var cancelTracking=playbackHistory.expectMovie(o,movie);
        try{nativeTorrent(L,o,movie);}
        catch(e){cancelTracking();toast(e.message);}
        finally{setTimeout(function(){busyOpening=false;},500);}
      }
      list();

    }
    async function queryForCard(names,options){
      var results=await searchReleases(names,options);
      var locals=results.sources.filter(function(s){return s.name==='RuTor'||s.name==='Torznab';});
      if(!results.entries.length&&locals.length===2&&locals.every(function(s){return s.error&&!/^HTTP 400$/.test(s.error);}))
        results.localOffline=!await serverReady();
      return results;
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
        var names=russianFirst([movie.title||movie.name,movie.original_title||movie.original_name]);
        var serial=isSeriesCard(movie);
        async function work(q){
          if(searching)return;
          searching=true;
          toast('Ищу через TorrServer на телевизоре…');
          var opts={L:on(setting('labtv_parser',false))?L:null,force:true};
          var retry=function(){return work(q);};
          try{
            var r=await queryForCard(names,opts);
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
  if(typeof module==='object'&&module.exports) module.exports={releaseSeasons:releaseSeasons,russianAudio:russianAudio,russianFirst:russianFirst,seasonMatch:seasonMatch,labState:labState,savedEpisodeIndex:savedEpisodeIndex,installPlaybackHistory:installPlaybackHistory,playbackProgress:playbackProgress,watchedFromTimeline:watchedFromTimeline,serverReady:serverReady,releaseEpisodeRows:releaseEpisodeRows,searchSeriesReleases:searchReleases,episodeQueries:episodeQueries,pickEpisodeFile:pickEpisodeFile,episodeQueue:episodeQueue,nativeEpisodeMap:nativeEpisodeMap,selectSeriesFile:selectSeriesFile,episodeArt:episodeArt,restorePlaybackFocus:restorePlaybackFocus,focusNewCard:focusNewCard,preloadEpisode:preloadEpisode,normalize:normalize,infoHash:infoHash,videoFiles:videoFiles,search:search,observe:observe,tags:tags,rank:rank,nativeTorrent:nativeTorrent,registerScreen:registerScreen,officialPoster:officialPoster,installPosterRecovery:installPosterRecovery};
  if(root.Lampa && root.Lampa.Listener && !root.torrentLabTVLoaded) {
    if(!root.torrentLabEarlyInit&&root.Lampa.Timeline&&root.Lampa.Player){
      root.torrentLabEarlyInit=true;
      playbackServices(root.Lampa);
    }
    installPosterRecovery();
    if(root.appready)boot();
    else root.Lampa.Listener.follow('app',function(e){if(e.type==='ready')boot();});
  }
}(typeof window==='object'?window:globalThis));
