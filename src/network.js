  async function json(path, data, ms, signal) {
    var ctl=new AbortController(), timer=setTimeout(function(){ctl.abort();},ms||6000);
    var kill=function(){ctl.abort();}; if(signal){if(signal.aborted)kill();else signal.addEventListener('abort',kill,{once:true});}
    try {
      var opt={signal:ctl.signal,mode:'cors',credentials:'omit',cache:'no-store',redirect:'error'};
      if (data) {opt.method='POST';opt.headers={'Content-Type':'application/json'};opt.body=JSON.stringify(data);}
      var r=await fetch(local+path,opt);
      if (!r.ok) throw new Error('HTTP '+r.status);

      if(path==='/viewed'&&data&&data.action==='set')return true;
      return await r.json();
    } finally {clearTimeout(timer);if(signal)signal.removeEventListener('abort',kill);}
  }

  function existingParser(q, L, signal) {
    return new Promise(function (resolve,reject) {
      var t, settled=false;
      function settle(value,error){
        if(settled)return;
        settled=true;clearTimeout(t);
        if(signal)signal.removeEventListener('abort',cancel);
        if(error)reject(error);else resolve(value);
      }
      function cancel(){settle(null,new Error('Поиск отменён'));}
      if(signal&&signal.aborted){cancel();return;}
      if(signal)signal.addEventListener('abort',cancel,{once:true});
      t=setTimeout(function(){settle(null,new Error('тайм-аут'));},9000);
      var ok=function(d){settle(d&&Array.isArray(d.Results)?d.Results:[]);};
      var fail=function(){settle(null,new Error('парсер не ответил'));};
      try{L.Parser.get({search:q,other:true,from_search:true},ok,fail);}
      catch(_){fail();}
    });
  }
  async function sourceQuery(src, q, run, opts) {
    var signal=opts&&opts.signal, force=!!(opts&&opts.force);
    var key=src+'\n'+q.toLowerCase(), now=Date.now();
    function result(rows,error){return {source:src,rows:rows,error:error||'',elapsedMs:Math.max(0,Date.now()-now)};}
    if(signal&&signal.aborted)return result([],'Поиск отменён');
    Object.keys(sourceState).forEach(function(k){if(sourceState[k]<=now)delete sourceState[k];});
    if(!force&&sourceState[key]>now)return result([],'пауза после ошибки');
    try{
      var rows=await run();
      if(signal&&signal.aborted)return result([],'Поиск отменён');
      if(!Array.isArray(rows))throw new Error('некорректный ответ');
      delete sourceState[key];
      return result(rows);
    }catch(e){
      if(signal&&signal.aborted)return result([],'Поиск отменён');
      var keys=Object.keys(sourceState);if(keys.length>=64)delete sourceState[keys[0]];
      var message=e&&e.message||'источник не ответил';
      sourceState[key]=Date.now()+(/HTTP 400/.test(message)?120000:60000);
      return result([],message);
    }
  }
  function searchJobs(q, opts){
    opts=opts||{};
    var types=[['/search/','RuTor'],['/torznab/search/','Torznab']];
    var jobs=types.filter(function(t){return !opts.disabled||!opts.disabled[t[1]];}).map(function(t) {
      return sourceQuery(t[1],q,function(){return json(t[0]+'?query='+encodeURIComponent(q),null,11000,opts.signal);},opts);
    });
    if(opts.L&&opts.L.Parser&&typeof opts.L.Parser.get==='function'){
      jobs.push(sourceQuery('Парсер Lampa',q,function(){return existingParser(q,opts.L,opts.signal);},opts));
    }
    return jobs;
  }
  function searchSnapshot(entries,sources,pending){
    var report=Object.keys(sources).map(function(n){var s=sources[n];return Object.assign({},s,{error:s.success?'':s.error});});
    var hashes=Object.keys(entries),visible=[];
    hashes.forEach(function(h){if(entries[h].audioState==='ru')visible.push(entries[h]);});
    return {entries:visible,excludedAudio:hashes.length-visible.length,sources:report,
      failures:report.filter(function(s){return !!s.error;}).map(function(s){return s.name;}),pending:pending};
  }
  async function search(title, opts) {
    var q=String(title||'').trim().slice(0,150);
    return q?searchReleases([q],opts):{entries:[],failures:[],sources:[],pending:0};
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
    collect(/(?:^|[^\p{L}\p{N}])s(\d{1,3})\s*[-–—]\s*s?(\d{1,3})(?![a-z0-9])/giu,function(m){
      // Spaced "S2 - 12" follows the episode syntax used by readEpisodeMarkers.
      if(/\s[-–—]\s\d/.test(m[0]))add(m[1]);
      else add(m[1],m[2]);
      ranges.push([m.index,m.index+m[0].length]);});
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
      if(postfix&&(episodeUnit||m[0].includes(':')||/^\s+(?:из|of)\s+\d/iu.test(tail)))return;
      if(m[0].indexOf(':')>=0&&episodeUnit)return;
      if(episodeUnit&&m[1].includes(',')){numeric(m[1].slice(0,m[1].lastIndexOf(',')));return;}
      numeric(m[1]);
    });
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,3}(?:\s*[-–—,+&]\s*\d{1,3}|\s+(?:and|и)\s+\d{1,3})*)[ ._]*(?:-?(?:й|ые)[ ._]*)?(?:seasons?|сезон(?:ы|ов|а)?)(?![\p{L}\p{N}])/giu,function(m){numeric(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,2})x(\d{2,3})(?![a-z0-9])/giu,function(m){if(Number(m[2])>0&&Number(m[2])<200)add(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(?:тв|tv)[ ._-]*(\d{1,2})(?=$|[^\p{L}\p{N}])/giu,function(m){add(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,2})(?:st|nd|rd|th)\s+season\b/giu,function(m){add(m[1]);});
    return Array.from(ids).sort(function(a,b){return a-b;});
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
