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
    if(!markers.length){
      var anime=/(?:^|[^a-z0-9])(?:s|season[ ._]*|сезон[ ._]*|тв[ ._-]*)(\d{1,2})\s*[-–—]\s*(?:ep(?:isode)?[ ._-]*)?(\d{1,3})(?:v\d)?(?=$|[ ._(\[])/i.exec(name);
      if(anime&&Number(anime[2])>0)markers.push({season:Number(anime[1]),episodes:[Number(anime[2])]});
    }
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
  function releaseEpisodeRows(L,files,movie,releaseTitle,limitSeason){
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
    // A season folder or a single-season release can disambiguate bare episode names.
    files.forEach(function(file){
      var path=String(file.path||file.name||'').replace(/\\/g,'/'),name=path.split('/').pop();
      if(readEpisodeMarkers(path).length||/(?:^|[ ._-])(?:ova|op|ed|ncop|nced|bonus|trailer|specials?)(?:[ ._\d-]|$)/i.test(name))return;
      var folder=/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,2})\//i.exec(path);
      var season=folder?Number(folder[1]):seasons.size===1?oneSeason:null;
      if(season==null||!maps[season])return;
      var match=/(?:^|\s[-–—]\s|(?:^|[ ._\-])(?:ep(?:isode)?|серия)[ ._-]*)(\d{1,3})(?:v\d)?(?=$|[ ._(\[])/i.exec(name);
      if(match&&Number(match[1])>0&&Number(match[1])<200)maps[season][file.id]=Number(match[1]);
    });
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
    rows.forEach(function(row){row.ambiguous=row.numbers.length>1||!!row.key&&flat[row.key]>1;});
    rows.sort(function(a,b){
      return (a.season===null?Infinity:a.season)-(b.season===null?Infinity:b.season)||
        (a.episode||0)-(b.episode||0)||a.name.localeCompare(b.name,undefined,{numeric:true});
    });
    var available=Array.from(new Set(rows.map(function(row){return row.season;}).filter(function(n){return n!==null;}))).sort(function(a,b){return a-b;});
    if(typeof limitSeason==='number')rows=rows.filter(function(row){return row.season===limitSeason;});
    return {rows:rows,maps:maps,availableSeasons:available};
  }

  async function searchReleases(names,opts){
    opts=opts||{};
    var by=Object.create(null), sources=Object.create(null), jobs=[], signal=opts.signal;
    if(signal&&signal.aborted)return searchSnapshot(by,sources,0);
    russianFirst(names).slice(0,2).forEach(function(q){jobs=jobs.concat(searchJobs(q.slice(0,150),opts));});
    Object.keys(opts.disabled||{}).forEach(function(name){
      if(opts.disabled[name])sources[name]={name:name,count:0,disabled:true,error:'',elapsedMs:0};
    });
    var pending=jobs.length;
    await Promise.all(jobs.map(function(job){return job.then(async function(result){
      if(signal&&signal.aborted)return;
      var source=sources[result.source]||(sources[result.source]={name:result.source,count:0,success:false,error:'',elapsedMs:0});
      source.count+=result.rows.length;
      source.success=source.success||!result.error;
      if(result.error)source.error=result.error;
      source.elapsedMs=Math.max(source.elapsedMs,result.elapsedMs);
      // Normalize each response once. Keep a distinct aggregate for this request only.
      var raw=result.rows;
      result.rows=[];
      for(var offset=0;offset<raw.length;){
        if(signal&&signal.aborted)return;
        var start=Date.now();
        do{
          var part=raw.slice(offset,offset+24);
          offset+=part.length;
          normalize([{source:result.source,rows:part}],opts.card,true).forEach(function(item){
            // Keep earlier snapshots intact when a second source describes this hash.
            if(by[item.hash]){
              var old=Object.assign({},by[item.hash],{sources:by[item.hash].sources.slice()});
              by[item.hash]=mergeRelease(old,item);
            }else by[item.hash]=item;
          });
        }while(offset<raw.length&&Date.now()-start<6);
        if(offset<raw.length)await new Promise(function(resume){setTimeout(resume,0);});
      }
      raw=null;
      pending--;
      if(typeof opts.onPartial==='function')opts.onPartial(searchSnapshot(by,sources,pending));
    });}));
    return searchSnapshot(by,sources,0);
  }
  function continueLabel(last){
    var parts=[last&&last.watched?'Просмотрено':'Продолжить'];
    function n2(n){return n<10?'0'+n:String(n);}
    if(last&&Number.isInteger(last.season)&&last.season>=0&&Number.isInteger(last.episode)&&last.episode>0){
      parts.push('S'+n2(last.season)+'E'+n2(last.episode));
    }
    var s=Math.round(Number(last&&last.seconds)||0);
    if(isFinite(s)&&s>0&&!last.watched){
      var m=Math.floor(s/60), h=Math.floor(m/60);
      parts.push((h?h+':':'')+n2(h?m%60:m)+':'+n2(s%60));
    }
    return parts.join(' · ');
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
      if(!next||readEpisodeMarkers(next.path||next.name).some(function(m){return m.episodes.length>1;}))break;
      if(!used[next.id]){used[next.id]=true;items.push({file:next,episode:n});}
    }
    return items;
  }
