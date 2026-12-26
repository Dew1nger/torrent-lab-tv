  // Display only fields that are present. Full tracker names stay available on Right.
  function releaseSummary(o) {
    var text=String(o.title||''), seasons=o.seasons||[], parts=[], meta=[];
    var episode=text.match(/(?:^|\W)S\d{1,3}[ ._-]*E(\d{1,4})(?!\d)/i);
    var pack=text.match(/(?:^|[\s\[(,])(\d{1,3}(?:[-–]\d{1,3})?)\s*(?:серии|серий|эпизодов)?\s*из\s*(\d{1,3})(?:\D|$)/i);
    var studios=text.match(/HDrezka(?: Studio)?|Lost[ ._-]*Film|Кубик в Кубе|Кинопоиск|AniLibria|AniDub|FortunaTV|AniStar|Dream\s*Cast|AniBaza|StudioBand|Студийная Банда|NewStudio|AlexFilm|BaibaKo|RuDub|JAM\b|Netflix|Дубляж|Дублированный|Многоголосый/gi)||[];
    if(seasons.length===1)parts.push(seasons[0]===0?'Спецвыпуски':'Сезон '+seasons[0]);
    else if(seasons.length>1)parts.push('Сезоны '+(seasons.length>3&&seasons[seasons.length-1]-seasons[0]+1===seasons.length?
      seasons[0]+'–'+seasons[seasons.length-1]:seasons.join(', ')));
    if(pack)parts.push(pack[1]+' из '+pack[2]);
    else if(episode)parts.push('Серия '+Number(episode[1]));
    if(!parts.length){
      var name=text.split(/\s+\/\s+|\s*\[|\s+\((?:19|20)\d{2}\)|\s+(?:2160p?|1080p?|720p?|WEB[- .]?DL|BDRip|Blu-ray|HDR|HEVC|4K|RUS)\b/i)[0].trim();
      if(name)parts.push(name.slice(0,66));
      if(o.releaseYear&&name.indexOf(String(o.releaseYear))<0)parts.push(o.releaseYear);
    }
    if(o.quality&&!parts.length)parts.push(o.quality);
    else if(o.quality)meta.push(o.quality);
    if(o.range)meta.push(o.range);
    if(o.codec)meta.push(o.codec);
    if(o.upscale)meta.push('Апскейл');
    if(o.low)meta.push('Экранная копия');
    var marks=Array.from(new Set(studios.map(function(a){return /дубл/i.test(a)?'Дубляж':a;}))).slice(0,3);
    if(marks.length)parts.push(marks.join(' / '));
    if(/полухардсаб|хардсаб|\bhardsubs?\b/i.test(text))meta.push('Вшитые субтитры');
    if(!parts.length)parts.push(text.slice(0,90)||'Без названия');
    if(o.audioState==='ru')meta.push('RU');
    return {heading:parts.join('  ·  '),info:meta.join('  ·  '),source:(o.sources||[]).join(', ')};
  }
  function seedText(n){
    if(n===0)return '0';
    if(n==null||!Number.isFinite(n))return '—';
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  }
  function rowDetails(r) {
    var o=r.release||r.resumeRelease;
    if(!o)return '';
    var reasons=[(o.sources||[]).join(', '),o.audioState==='ru'?(o.audioConfidence>=3?'Русский звук по данным дорожек':'Русский звук по описанию'):'',
      resolutionNote(o),o.fileProblem?'При последней попытке не получен список файлов':'',
      o.seedKnown===false?'Источник не указал сиды':o.seeds===0?'По данным источника нет сидов':'',r.measurement?'Последний замер '+r.measurement.mbps.toFixed(1)+' Мбит/с':''];
    return o.title+'\n\n'+reasons.filter(Boolean).join('   ·   ');
  }
  function labIcon(name){
    var paths={
      play:'M8 5L19 12 8 19Z',
      back:'M19 12H5M12 5l-7 7 7 7',
      info:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18M12 11v5m0-9v.5',
      more:'M3 7h6m4 0h8M3 17h10m4 0h4M9 4v6m8 4v6',
      arrow:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
      seed:'M4 19v-3m5 3v-7m5 7V8m5 11V4',
      season:'M3 8h18v13H3zM6 4h12',
      quality:'M3 4h18v14H3zM9 21h6',
      sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4'
    };
    return '<svg class="lab-icon" viewBox="0 0 24 24" fill="'+(name==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.info)+'"/></svg>';
  }
