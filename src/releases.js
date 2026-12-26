  var sourceState=Object.create(null);
  var samplePattern=/(?:^|[\s._-])(?:sample|trailer|teaser|extras?|тизер|трейлер|сэмпл|бонус)(?=$|[\s._-])/i;

  function valueOf(item, names) {
    for(var i=0;i<names.length;i++){var value=item[names[i]];if(value!==null&&value!==undefined&&value!=='')return value;}
    return '';
  }
  var dictionary={
    ru:'ru', rus:'ru', russian:'ru', рус:'ru', русский:'ru', русская:'ru', русском:'ru', русское:'ru',
    en:'en', eng:'en', english:'en', английский:'en', английская:'en',
    ja:'ja', jpn:'ja', jap:'ja', japanese:'ja', японский:'ja', zh:'zh', zho:'zh', chi:'zh', chn:'zh', chinese:'zh', китайский:'zh',
    fr:'fr', fre:'fr', fra:'fr', french:'fr', французский:'fr', de:'de', ger:'de', deu:'de', german:'de', немецкий:'de',
    es:'es', spa:'es', spanish:'es', испанский:'es', it:'it', ita:'it', italian:'it', итальянский:'it',
    uk:'uk', ukr:'uk', ukrainian:'uk', украинский:'uk', ko:'ko', kor:'ko', korean:'ko', корейский:'ko',
    tr:'tr', tur:'tr', turkish:'tr', pl:'pl', pol:'pl', polish:'pl', pt:'pt', por:'pt', portuguese:'pt',
    hi:'hi', hin:'hi', hindi:'hi', ar:'ar', ara:'ar', arabic:'ar', sv:'sv', swe:'sv', swedish:'sv',
    cs:'cs', cze:'cs', ces:'cs', čeština:'cs', nl:'nl', dut:'nl', nld:'nl', dutch:'nl'
  };
  function languageCodes(value, shortCodes) {
    var found=new Set();
    function add(v,depth){
      if(v==null||depth>3)return;
      if(Array.isArray(v)){v.slice(0,30).forEach(function(it){add(it,depth+1);});return;}
      if(typeof v==='object'){add(valueOf(v,['language','Language','languageCode','lang','code','iso_639_1','iso_639_2','name','Name']),depth+1);return;}
      var label=String(v).slice(0,500).toLowerCase();
      var tokens=label.match(/[a-zа-яё]+/gi)||[];
      tokens.forEach(function(x){
        if(!Object.prototype.hasOwnProperty.call(dictionary,x))return;
        if(!shortCodes&&x.length===2&&x!=='ru')return;
        found.add(dictionary[x]);
      });
    }
    add(value,0);
    return Array.from(found);
  }
  var audioPatterns=(function(){
    var studio=/(?:lost[ ._-]*film|hdrezka|new[ ._-]*studio|кубик[ ._-]+в[ ._-]+кубе|амедиатека|кравец|гоблин|твшоу|tvshows|red[ ._-]*head[ ._-]*sound|studio[ ._-]*band|ani[ ._-]*libria)/iu;
    var left='(^|[^\\p{L}\\p{N}])', right='(?=$|[^\\p{L}\\p{N}])';
    var sub='(?:subs?|subbed|subrip|softsubs?|hardsubs?|subtitles?|субтитр(?:ы|ами|ов|ах)?|суб|саб(?:ы|ами|ов)?|полухардсаб|хардсаб|srt|ass|ssa)';
    var ext='(?:ext(?:ernal)?|внешн(?:ий|яя|ее|ие|юю|его|ей)|отдельн(?:ый|ая|ое|ые|ую|ой))';
    var group='(?:RUS(?:SIAN)?|RU|ENG(?:LISH)?|JPN|JAP|FRA|GER|DEU|ITA|SPA|UKR|KOR|CHN|ZHO|рус(?:ские|ский|ская|ское|ском)?|ДБ|ПМ|'+studio.source+')';
    var name=group+'(?:\\s*\\('+studio.source+'\\))?';
    var plain=name+right+'(?!\\s*\\(\\s*(?:int|internal|embedded|'+ext+')\\s*\\))';
    var subList=plain+'(?:[\\s,/+&.]+'+plain+')*';
    var beforeSub=name+'(?:\\s*[+/&]\\s*'+name+')*';
    var markerGap='[\\s.+_–•|-]*(?:[)\\]}]\\s*)?[(\\[{]?\\s*(?:(?:только|only)\\s+)?';
    return [
      new RegExp(left+'(?:ДБ|ПМ|'+studio.source+')'+right,'iu'),
      new RegExp(left+beforeSub+markerGap+sub+right+'(?:'+markerGap+'[:=]?\\s*[(\\[{]?\\s*'+subList+')?','giu'),
      new RegExp(left+sub+right+markerGap+'[:=]?\\s*[(\\[{]?\\s*'+subList,'giu'),
      new RegExp(left+'('+name+')\\s*[-+ ]?\\s*[([]?\\s*'+ext+right+'\\s*[)\\]]?(?:\\s*\\('+studio.source+'\\))?','giu'),
      new RegExp(left+ext+right+'\\s*(?:(?:audio|аудио|озвучка|дорожк\\p{L}*)\\s*)?[:=–-]?\\s*(?:audio|аудио|дорожк\\p{L}*)?\\s*[:=–-]?\\s*([^,;|/\\]\\}]+)','giu')
    ];
  })();
  function splitAudioLabel(value){
    var label=String(value||'').slice(0,500).replace(/(субтитры|сабы|subtitles?|subs?)\s+(?:на|от|by|in)\s+/giu,'$1: '), external=new Set();
    label=label.replace(/(субтитры|сабы|subtitles?|subs?):\s*([^|;\])]+)\s+(?:от|by)\s+/giu,'$1: $2, ');
    function languages(text){
      var known=languageCodes(text,true);
      if(known.indexOf('ru')<0&&audioPatterns[0].test(text))known.push('ru');
      return known;
    }
    function externalLabel(_, edge, track){languages(track).forEach(function(code){external.add(code);});return edge+' ';}
    label=label.replace(audioPatterns[2],'$1 ')
      .replace(audioPatterns[1],'$1 ')
      .replace(audioPatterns[3],externalLabel)
      .replace(audioPatterns[4],externalLabel);
    return {text:label,external:Array.from(external),languages:languages};
  }
  function structuredAudio(value){
    var embedded=new Set(), external=new Set(), internal=new Set(), hasTracks=false;
    function add(track,depth){
      if(track==null||depth>3)return;
      if(Array.isArray(track)){track.slice(0,30).forEach(function(v){add(v,depth+1);});return;}
      if(track==="")return;
      hasTracks=true;
      var outside=false, inside=false, text=track, fallback='';
      if(typeof track==='object'){
        var type=String(valueOf(track,['type','Type','codec_type','kind','streamType'])).toLowerCase();
        if(/subtit|^subs?$|^video$|субтитр|^text$|^captions?$|^srt$|^ass$|^ssa$/.test(type))return;
        var location=String(valueOf(track,['source','Source','location','Location','storage','Storage'])).toLowerCase();
        outside=/^(?:true|1|yes)$/i.test(String(valueOf(track,['external','External','isExternal','IsExternal'])))||/^(?:ext|external|sidecar)$/.test(location)||/^(?:ext|external|sidecar)$/.test(type);
        inside=/^(?:false|0|no)$/i.test(String(valueOf(track,['external','External','isExternal','IsExternal'])))||/^(?:int|internal|embedded|inband)$/.test(location);
        fallback=valueOf(track,['name','Name','title','Title']);
        text=valueOf(track,['language','Language','languageCode','lang','code','iso_639_1','iso_639_2']);
      }
      var parts=splitAudioLabel(text), found=parts.languages(parts.text);
      if(fallback){
        var title=splitAudioLabel(fallback);
        outside=outside||title.external.length>0;
        if(!found.length&&!parts.external.length){parts=title;found=parts.languages(parts.text);}
      }
      var markedInside=inside||/\b(?:int|internal|embedded)\b/i.test(parts.text);
      parts.external.forEach(function(code){external.add(code);});
      found.forEach(function(code){
        if(outside||parts.external.indexOf(code)>=0&&!markedInside)external.add(code);
        else{embedded.add(code);if(markedInside)internal.add(code);}
      });
    }
    add(value,0);
    return {hasTracks:hasTracks,embedded:Array.from(embedded),external:Array.from(external),internal:Array.from(internal)};
  }
  function audioMetadata(title, metadata){
    var item=metadata||{};
    var structured=valueOf(item,['AudioTracks','audioTracks','audio_tracks','Audio','audio','AudioLanguages','audioLanguages','AudioLanguage','audioLanguage','audio_languages']);
    var explicit=structuredAudio(structured), parts=splitAudioLabel(title), label=parts.text;
    var trackLabel=/(?:^|[\s|;([\]])(?:audio|озвучка|аудио|язык(?: озвучки)?)\s*[:=]\s*([^|;\]]+)/iu.exec(label);
    var labeled=trackLabel?parts.languages(trackLabel[1]):[];
    var implicit=label.replace(/(?:^|[^\p{L}\p{N}])RU[-_]RU(?=$|[^\p{L}\p{N}])/giu,' ').replace(/_/g,' ').match(/\b(?:RUS|RU|ENG|JPN|FRA|GER|DEU|ITA|SPA|UKR|KOR|CHN|ZHO|JAP)\b/g)||[];
    var russianMarker=/(?:^|[^\p{L}\p{N}])(?:(?:RUS(?:SIAN)?|RU|рус(?:ский|ская|ское)?)\s*\(\s*(?:int|internal|embedded)\s*\)|ДБ|ПМ|русск(?:ий|ая|ое)[ ._-]+(?:звук|озвучка|дубляж)|(?:дубляж|озвучка)[ ._:=/-]+(?:русск\p{L}*|RUS|RU))(?=$|[^\p{L}\p{N}])/iu.test(label);
    var contextual=languageCodes(implicit,true);
    if(/(?:^|[^\p{L}\p{N}])Rus\s*[+/&]\s*(?:Jap|Jpn|Eng)(?![\p{L}\p{N}])/u.test(label)&&contextual.indexOf('ru')<0)contextual.push('ru');
    if((audioPatterns[0].test(label)||russianMarker)&&contextual.indexOf('ru')<0)contextual.push('ru');
    var named=trackLabel?labeled:contextual;
    var external=Array.from(new Set(explicit.external.concat(parts.external)));
    var languages=explicit.hasTracks?explicit.embedded:named;
    languages=languages.filter(function(code){
      if(explicit.internal.indexOf(code)>=0)return true;
      if(explicit.external.indexOf(code)>=0&&explicit.embedded.indexOf(code)<0)return false;
      return parts.external.indexOf(code)<0||named.indexOf(code)>=0;
    });
    var marker=/(?:^|[\s|;([\]])(?:sub(?:s|titles?)?|субтитры|суб)\s*[:=]\s*([^|;\])]+)/iu.exec(String(title||'').slice(0,500));
    var subtitles=languageCodes(valueOf(item,['SubtitleLanguages','subtitleLanguages','SubtitleLanguage','subtitleLanguage','subtitle_languages','SubtitleTracks','subtitleTracks','subtitle_tracks','Subtitles','subtitles','Subs']),true);
    if(!subtitles.length&&marker)subtitles=languageCodes(marker[1],true);
    var confidence=explicit.hasTracks?3:labeled.length?2:languages.length||external.length?1:0;
    return {audioLanguages:languages,externalAudioLanguages:external,subtitleLanguages:subtitles,
      audioState:languages.indexOf('ru')>=0?'ru':languages.length?'other':'unknown',
      audioConfidence:confidence,audio:languages.indexOf('ru')>=0?(/HDrezka/i.test(label)?'HDrezka':/lost[ ._-]*film/i.test(label)?'LostFilm':'RU'):''};
  }
  function russianAudio(title, metadata){return audioMetadata(title,metadata).audioState==='ru';}
  function releaseType(item,seasons) {
    var raw=String(valueOf(item,['MediaType','mediaType','media_type','Type','type','CategoryName','categoryName','Category','category'])||'').toLowerCase();
    if(/^(?:movie|movies|film|films|фильм|фильмы)(?:$|[\s/])/i.test(raw))return 'movie';
    if(/^(?:tv|television|tvshow|show|series|serial|anime|сериал|сериалы|аниме)(?:$|[\s/])/i.test(raw))return 'tv';
    var cats=valueOf(item,['Categories','categories','Category','category']);
    var kinds=new Set();
    (Array.isArray(cats)?cats:[cats]).forEach(function(v){
      if(v&&typeof v==='object')v=valueOf(v,['id','ID','categoryId','Id','type']);
      var n=Number(v);
      if(n>=2000&&n<3000)kinds.add('movie');
      if(n>=5000&&n<6000)kinds.add('tv');
    });
    if(kinds.size===1)return Array.from(kinds)[0];
    return seasons.length?'tv':'';
  }
  function yearFrom(value) {
    var m=String(value||'').match(/(?:^|\D)((?:18|19|20)\d{2})(?=$|\D)/);
    return m?Number(m[1]):0;
  }
  function releaseIdentity(item,title){
    var knownYear=yearFrom(valueOf(item,['Year','year','ReleaseYear','releaseYear','release_year','release_date','ReleaseDate','first_air_date']));
    var hinted=String(title||'').match(/[\[(]\s*((?:18|19|20)\d{2})\s*[\])]/);
    var seasons=releaseSeasons(title);
    return {seasons:seasons,mediaType:releaseType(item,seasons),releaseYear:knownYear||(hinted?Number(hinted[1]):0),yearSource:knownYear?'metadata':hinted?'title':''};
  }
  function cardIdentity(movie){
    return {mediaType:isSeriesCard(movie)?'tv':'movie',
      releaseYear:yearFrom(movie&&(movie.first_air_date||movie.release_date||movie.year||movie.Year)),
      names:russianFirst(movie?[movie.title||movie.name,movie.original_title||movie.original_name]:[])};
  }
  function compatibleRelease(row,card) {
    if(!card)return true;
    if(card.mediaType&&row.mediaType&&row.mediaType!==card.mediaType)return false;
    if(card.releaseYear&&row.releaseYear&&row.releaseYear!==card.releaseYear){
      // A TV season may be released years after the first-air date of the series.
      if(card.mediaType==='tv'&&row.releaseYear>card.releaseYear&&row.seasons.some(function(n){return n>1;}))return true;
      return false;
    }
    return true;
  }
  function tags(title, hint) {
    var item=hint&&typeof hint==='object'?hint:{VideoQuality:hint};
    var q=finite(valueOf(item,['VideoQuality','videoQuality','video_quality']));
    var resolutionMeta=valueOf(item,['Resolution','resolution','VideoResolution','videoResolution','video_resolution','VideoHeight','videoHeight','height','Height']);
    var titleText=String(title||'').slice(0,500).replace(/_/g,' ');
    function size(v){v=String(v||'');
      return /(?:^|x|\s)2160(?:p|i)?(?:$|\b)|\b(?:4k|UHD)\b/i.test(v)?'4K':
      /(?:^|x|\s)1080(?:p|i)?(?:$|\b)|\bFHD\b|Full[ ._-]*HD/i.test(v)?'1080p':
      /(?:^|x|\s)720(?:p|i)?(?:$|\b)/i.test(v)?'720p':'';
    }
    var metaSize=size(typeof resolutionMeta==='object'?valueOf(resolutionMeta,['height','Height','name','Name']):resolutionMeta)||
      size(valueOf(item,['VideoQuality','videoQuality','video_quality']))||
      (q>=300&&q<=308?'4K':q>=200&&q<=203?'1080p':q>=100&&q<=102?'720p':'');
    var namedSize=/(?:^|\D)2160[pi]|\b4k\b/i.test(titleText)?'4K':
      /(?:^|\D)1080[pi]/i.test(titleText)?'1080p':/(?:^|\D)720[pi]/i.test(titleText)?'720p':size(titleText);
    var resolution=metaSize||namedSize;
    var qualityText=String(valueOf(item,['Quality','quality','SourceQuality','sourceQuality','releaseQuality','source'])||'');
    var codecText=String(valueOf(item,['VideoCodec','videoCodec','video_codec','Codec','codec'])||'');
    var rangeText=String(valueOf(item,['DynamicRange','dynamicRange','HDR','hdr'])||'');
    function codecOf(v){return /\bAV1\b/i.test(v)?'AV1':/\b(?:x[ ._-]*265|h[ ._-]*265|HEVC)\b/i.test(v)?'HEVC':
      /\b(?:x[ ._-]*264|h[ ._-]*264|AVC)\b/i.test(v)?'AVC':/\bVP[ ._-]*9\b/i.test(v)?'VP9':'';}
    function rangeOf(v){return /dolby[ ._-]*vision|\bdo?vi\b|\bDV\b/i.test(v)?'Dolby Vision':
      /HDR10\+|HDR10PLUS/i.test(v)?'HDR10+':/\bHDR10\b/i.test(v)?'HDR10':/\bHDR\b/i.test(v)?'HDR':/\bSDR\b/i.test(v)?'SDR':'';}
    function qualityOf(v){return /\bREMUX\b/i.test(v)?'REMUX':/WEB[ ._-]*DL/i.test(v)?'WEB-DL':
      /WEB[ ._-]*RIP/i.test(v)?'WEBRip':/BD[ ._-]*RIP/i.test(v)?'BDRip':/BLU[ ._-]*RAY/i.test(v)?'Blu-ray':/HDTV/i.test(v)?'HDTV':'';}
    var upscale=valueOf(item,['Upscaled','upscaled','IsUpscale','isUpscale'])===true||/\bupscal(?:e|ed|ing)\b|\bAI[ ._-]*UHD\b|апскейл/iu.test(titleText);
    return Object.assign({ultra:resolution==='4K',resolution:resolution,resolutionSource:metaSize?'metadata':namedSize?'title':'',
      resolutionLabel:resolution==='4K'?'2160p':resolution,upscale:upscale,
      codec:codecOf(codecText)||codecOf(titleText),
      range:rangeOf(rangeText)||rangeOf(titleText)||([302,305,308].indexOf(q)>=0?'Dolby Vision':[301,304,307].indexOf(q)>=0?'HDR':[300,303,306].indexOf(q)>=0?'SDR':''),
      quality:qualityOf(qualityText)||qualityOf(titleText),
      low:/\b(?:HDCAM|CAMRIP|CAM|HDTS|TELESYNC|TELECINE|TC)\b/i.test(qualityText+' '+titleText)},audioMetadata(title,item),releaseIdentity(item,titleText));
  }
  function resolutionNote(o){
    return [o.resolutionSource==='title'?'разрешение из названия':'',o.upscale?'апскейл':''].filter(Boolean).join(' · ');
  }
  function bytesForSort(value) {
    var m=String(value||'').trim().match(/^(\d+(?:[.,]\d+)?)\s*([KMGTКМГТ])([iи]?)[bб]$/i);
    if(!m)return finite(value);
    var power=1+Math.floor('KКMМGГTТ'.indexOf(m[2].toUpperCase())/2);
    return finite(m[1].replace(',','.'))*Math.pow(m[3]?1024:1000,power);
  }
  function sizeText(n) {
    if(typeof n==='string'&&/^\d+$/.test(n))n=finite(n);
    if(typeof n==='number' && n>10000) return (n/1073741824).toFixed(1)+' ГиБ';
    return String(n||'').slice(0,30);
  }
  function isFresh(item,now) {
    var m=item.measured;
    return !!(m&&m.at&&Number.isFinite(m.mbps)&&now>=m.at&&now-m.at<observationTTL);
  }

  function audioTier(o){return o.audioState==='ru'?(o.audioConfidence===3?-1:2):o.audioState==='other'?0:1;}
  function rank(items, filters, now) {
    return items.filter(function(o){return seasonMatch(o,filters.season)&&o.audioState==='ru'&&
      (!filters.resolution||filters.resolution==='all'||(filters.resolution==='4k'?o.ultra:filters.resolution==='1080'?o.resolution==='1080p':o.ultra||o.resolution==='1080p'))&&(!filters.hideCam||!o.low)&&(!filters.onlySeeded||o.seeds>0)&&
      (!filters.format||filters.format==='all'||(filters.format==='hdr'?!!o.range&&o.range!=='SDR':o.range==='SDR'));}).sort(function(a,b){
        var aa=isFresh(a,now), bb=isFresh(b,now);
        var m=(bb?b.measured.mbps:0)-(aa?a.measured.mbps:0);
        var tie=b.seeds-a.seeds||Number(b.ultra)-Number(a.ultra)||a.title.localeCompare(b.title);
        if(filters.sort==='size')return (a.sizeBytes||Infinity)-(b.sizeBytes||Infinity)||tie;
        return filters.sort==='seeds'?b.seeds-a.seeds||m||tie:Number(bb)-Number(aa)||m||tie;
      });
  }
  function mergeRelease(m,n){
    ['range','quality','codec','mediaType','releaseYear','yearSource'].forEach(function(k){if(!m[k])m[k]=n[k];});
    if(!m.resolution||(n.resolutionSource==='metadata'&&m.resolutionSource!=='metadata')){
      ['resolution','resolutionSource','resolutionLabel','ultra'].forEach(function(k){m[k]=n[k];});
    }
    if(!m.seasons.length&&n.seasons.length){m.seasons=n.seasons;m.title=n.title;}
    if(n.audioConfidence>m.audioConfidence||n.audioConfidence===m.audioConfidence&&audioTier(n)>audioTier(m)){
      ['audioLanguages','audioState','audio','audioConfidence','russian'].forEach(function(k){m[k]=n[k];});
    }
    m.subtitleLanguages=Array.from(new Set(m.subtitleLanguages.concat(n.subtitleLanguages)));
    m.externalAudioLanguages=Array.from(new Set(m.externalAudioLanguages.concat(n.externalAudioLanguages)));
    m.low=m.low||n.low;m.upscale=m.upscale||n.upscale;
    if(!m.size||(!m.sizeBytes&&n.sizeBytes)){m.size=n.size;m.sizeBytes=n.sizeBytes;}
    if(n.magnet.length>m.magnet.length)m.magnet=n.magnet;
    m.seedKnown=m.seedKnown||n.seedKnown;
    m.seeds=Math.max(m.seeds,n.seeds);
    n.sources.forEach(function(x){if(m.sources.indexOf(x)<0)m.sources.push(x);});
    return m;
  }
  function normalize(sets, card, unsorted) {
    var map = Object.create(null);
    sets.forEach(function (set) {
      (Array.isArray(set.rows)?set.rows:[]).forEach(function (item) {
        if (!item || typeof item !== 'object') return;
        var raw=String(item.Magnet || item.MagnetUri || (String(item.Link || '').indexOf('magnet:')===0 ? item.Link : '') || '');
        var hint=String(item.Hash || item.InfoHash || '').toLowerCase();
        var id=infoHash(raw) || (/^[0-9a-f]{40}$/.test(hint) ? hint : '');
        if (!id) return;
        var title=String(item.Title || item.Name || 'Без названия').slice(0,500);
        var labels=tags(title,item);
        if(!labels.releaseYear&&card&&Array.isArray(card.names)){
          var clean=function(t){return String(t).toLowerCase().replace(/[._-]+/g,' ').replace(/\s+/g,' ').trim();};
          var named=clean(title);
          for(var n=0;n<card.names.length;n++){
            var base=clean(card.names[n]), tail=named.slice(base.length);
            if(base&&named.indexOf(base)===0&&/^\s/.test(tail)){
              var bare=/^\s+((?:19|20)\d{2})(?=$|[\s\[])/.exec(tail);
              if(bare){labels.releaseYear=Number(bare[1]);labels.yearSource='title';break;}
            }
          }
        }
        labels.russian=labels.audioState==='ru';
        if(!labels.releaseYear&&card&&card.mediaType==='movie'&&card.releaseYear){
          // Ignore years in the work's own title, remaster notes and ambiguous release names.
          var tokens=title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/);
          var namedYears=(card.names||[]).join(' ').match(/(?:19|20)\d{2}/g)||[];
          var candidates=tokens.filter(function(token,i){
            if(!i||!/^(?:19|20)\d{2}$/.test(token)||namedYears.indexOf(token)>=0)return false;
            if(/^(?:remaster(?:ed)?|реставрация|реставрации|edition)$/.test(tokens[i-1]))return false;
            if(Number(tokens[i+1])===(Number(token)+1)%100&&/^round/.test(tokens[i+2]))return true;
            return /^(?:uhd|blu|bluray|bdrip|web|webdl|webrip|remux|2160p|1080p|720p|ita|eng|rus|fra|ger|jpn|esp|spa|dub|multi|r\d{2}|round\d{1,2})$/.test(tokens[i+1]||'');
          });
          if(candidates.length===1&&tokens.indexOf(String(card.releaseYear))<0){
            labels.releaseYear=Number(candidates[0]);labels.yearSource='title';
          }
        }
        if(!compatibleRelease(labels,card))return;
        var source=String(item.Tracker || item.TrackerId || set.source || '').slice(0,55);
        var n={hash:id,magnet:cleanMagnet(raw,id),title:title,size:sizeText(item.Size),sizeBytes:bytesForSort(item.Size),
          seeds:finite(item.Seed==null?item.Seeders:item.Seed),seedKnown:item.Seed!=null||item.Seeders!=null,sources:source?[source]:[],
          ultra:labels.ultra,
          resolution:labels.resolution,
          resolutionSource:labels.resolutionSource,
          resolutionLabel:labels.resolutionLabel,
          upscale:labels.upscale,
          codec:labels.codec,
          range:labels.range,
          quality:labels.quality,
          low:labels.low,
          audioLanguages:labels.audioLanguages,
          externalAudioLanguages:labels.externalAudioLanguages,
          subtitleLanguages:labels.subtitleLanguages,
          audioState:labels.audioState,
          audioConfidence:labels.audioConfidence,
          audio:labels.audio,
          mediaType:labels.mediaType,
          releaseYear:labels.releaseYear,
          yearSource:labels.yearSource,
          seasons:labels.seasons,
          russian:labels.russian};
        if(!map[id])map[id]=n;else mergeRelease(map[id],n);
      });
    });
    // Rank before capping rendered rows; the input's order is not a quality signal.
    var values=Object.keys(map).map(function(k){return map[k];});
    return unsorted?values:values.sort(function(a,b){
      return Number(b.ultra)-Number(a.ultra)||b.seeds-a.seeds||a.title.localeCompare(b.title);
    });
  }
