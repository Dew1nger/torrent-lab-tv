const fs=require('fs');
for(const kind of ['home','public']){
let s=fs.readFileSync(__dirname+'/torrent-lab-tv-'+kind+'-3.2.0-rc.3.js','utf8').replace(/\r/g,'');
function edit(a,b){if(!s.includes(a))throw Error(kind+' '+a);s=s.replace(a,()=>b)}
edit('3.2.0-rc.3','3.2.0-rc.4');
edit("name:'Торрент Lab TV'});","name:'Торрент Lab TV · 3.2.0-rc.4 "+kind+"'});");
edit("['labtv_hd_default',true", "['labtv_light',false,'Экономный режим','Без миниатюр серий и повторной загрузки постеров. Перезапустите Lampa.'],\n          ['labtv_hd_default',true");
edit('function installPosterRecovery() {',`function installPosterRecovery() {
    var store=root.Lampa&&root.Lampa.Storage;
    try{if(store&&/^(true|1)$/.test(String(store.get('labtv_light',false))))return;}catch(_){}`);
edit('art:episodeArt(ep,movie)',"art:on(setting('labtv_light',false))?null:episodeArt(ep,movie)");
edit('if(n.nodeType!==1)return;', "if(n.nodeType!==1||n.closest('.torrent-lab-tv-full'))return;");
edit('Array.isArray(details.file_stats)?details.file_stats:[]', 'details&&Array.isArray(details.file_stats)?details.file_stats:[]');
edit("var p=String(f.path || f.name || '');", "if(!f||typeof f!=='object'||!Number.isSafeInteger(Number(f.id)))return false;\n      var p=String(f.path || f.name || '').replace(/\\\\/g,'/');");
edit('}).slice().sort(function(a,b){return Number(b.length)', '}).sort(function(a,b){return Number(b.length)');
edit('}).slice().sort(function(a,b){','}).sort(function(a,b){');
edit('function normalize(sets, card)', 'function normalize(sets, card, unsorted)');
edit('return Object.keys(map).map(function(k){return map[k];}).sort(', 'var values=Object.keys(map).map(function(k){return map[k];});\n    return unsorted?values:values.sort(');
edit('var jobs=types.map(function(t) {',`var jobs=types.filter(function(t){return !opts.disabled||!opts.disabled[t[1]];}).map(function(t) {`);
edit('var results=await searchReleases(names,options);',`// Read flags only from the local server. Never store its settings payload.
      options.disabled=Object.create(null);
      try{
        var flags=await json('/settings',{action:'get'},650,options.signal);
        if(flags.EnableRutorSearch===false)options.disabled.RuTor=true;
        if(flags.EnableTorznabSearch===false)options.disabled.Torznab=true;
        flags=null;
      }catch(_){}
      var results=await searchReleases(names,options);`);
edit('var pending=jobs.length;',`Object.keys(opts.disabled||{}).forEach(function(name){
      if(opts.disabled[name])sources[name]={name:name,count:0,disabled:true,error:'',elapsedMs:0};
    });
    var pending=jobs.length;`);
edit('job.then(function(result){','job.then(async function(result){');
edit('normalize([result],opts.card).forEach(function(item){',`var raw=result.rows;
      result.rows=[];
      for(var offset=0;offset<raw.length;){
        if(signal&&signal.aborted)return;
        var start=Date.now();
        do{
          var part=raw.slice(offset,offset+24);
          offset+=part.length;
          normalize([{source:result.source,rows:part}],opts.card,true).forEach(function(item){`);
edit('      pending--;',`        }while(offset<raw.length&&Date.now()-start<6);
        if(offset<raw.length)await new Promise(function(resume){setTimeout(resume,0);});
      }
      raw=null;
      pending--;`);
edit("return /^HTTP 400$/.test(x.error||'');","return x.disabled||/^HTTP 400$/.test(x.error||'');");
edit('var detail=s.error?', "var detail=s.disabled?'выключен в TorrServer':s.error?");
edit("(x.error?'недоступен: '", "(x.disabled?'выключен в TorrServer':x.error?'недоступен: '");
edit('},0);\n            }};', '},task.viewer?90:0);\n            }};');
edit('var last=-1, lastTool=0', 'var moved=false, painted=null, focusing=false, last=-1, lastTool=0');
edit("items.forEach(function(row,k){row.toggleClass('lab-current',k===last);});",`var active=items[last];
        if(painted!==active){
          if(painted)painted.removeClass('lab-current');
          painted=active;
          if(active)active.addClass('lab-current');
          position.text(last>=toolCount?(last-toolCount+1)+' / '+pending.length:'');
        }`);
edit('ctl.collectionFocus(items[last][0],frame);','focusing=true;try{ctl.collectionFocus(items[last][0],frame);}finally{focusing=false;}');
edit("label.on('hover:focus',function(){if(detailRow", "label.on('hover:focus',function(){if(!focusing)moved=true;if(detailRow");
edit('displayDetails(null);repaint(i);if(i>=toolCount)', 'displayDetails(null);if(focusing)return;repaint(i);if(i>=toolCount)');
for(let k of ['up','down','right','left'])edit(k+':function(){',k+':function(){moved=true;');
edit('var reset=!!meta.reset||lastTitle!==title;',`if(meta.reset)moved=false;
        var reset=!!meta.reset||lastTitle!==title||(!moved&&meta.progressive);`);
edit('var oldTool=oldKey?', 'var oldTool=!reset&&oldKey?');
edit("var header=$('<div class=\"lab-head\"></div>');",`var position=$('<span style="float:right;padding:.4em 0;color:#bce5fd;font-variant-numeric:tabular-nums"></span>');
      var header=$('<div class="lab-head"></div>');`);
edit('.append(header,sub,tools)', '.append(position,header,sub,tools)');
edit('font-size:.71em;', 'font-size:.79em;');
edit('font-size:.77em;', 'font-size:.82em;');
edit('var tag=[o.resolutionLabel', 'var tag=hasScreen?"":[o.resolutionLabel');
edit('t:(tag?', 't:hasScreen?"":(tag?');
edit('Screen.dead=true;', 'Screen.dead=true;queuedDraw=null;Screen.rows=[];Screen.update=null;pending=[];items=[];painted=null;makeWindow=null;if(scrollListener)viewport[0].removeEventListener("scroll",scrollListener);');
edit('back:function(){L.Activity.backward();}', 'back:function(){L.Activity.backward();if(Screen.returnFocus)Screen.returnFocus();}');
edit('function listing(res,q,movie,serial,retry,request)', 'function listing(res,q,movie,serial,retry,request,returnFocus)');
edit('screen={title:title,rows:rows,meta:meta,onDirectProgress:', 'screen={title:title,rows:rows,meta:meta,returnFocus:returnFocus,onDirectProgress:');
edit('listing(result,names[0],movie,serial,work,ctrl)',`listing(result,names[0],movie,serial,work,ctrl,function(){
              setTimeout(function(){
                if(!sameActivity(origin,currentActivity())||!el[0].isConnected||!el[0].offsetParent)return;
                var mode=L.Controller.enabled&&L.Controller.enabled();
                if(!mode||!['content','full_start'].includes(mode.name))return;
                var current=body.find('.selector.focus').first();
                if(!current.length||current.hasClass('button--play'))L.Controller.collectionFocus(el[0],node,true);
              },160);
            })`);
edit('root.torrentLabTVLoaded=true;', "root.torrentLabTVLoaded=true;root.torrentLabBuild='3.2.0-rc.4 "+kind+"';");
const css=fs.readFileSync(__dirname+'/cinema.css','utf8').replace(/\r/g,''),art=fs.readFileSync(__dirname+'/mountain.svg','utf8').replace(/\r/g,'');
edit("var header=$(",`css.text(css.text()+${JSON.stringify(css)});
      var header=$( `);
edit("viewport.append(content);",`viewport.append(content);
      var economy=false;
      try{economy=L.Storage&&/^(true|1)$/.test(String(L.Storage.get('labtv_light',false)));}catch(_){}
      if(!economy)frame.find('.lab-shell').prepend($(${JSON.stringify(art)}));`);
edit('color:#bce5fd;font-variant','position:relative;background:#211e18;color:#ffce85;border-radius:1em;padding:.35em .8em;font-variant');
edit('var rowHeight=4.8, stride=rowHeight+.38;', 'var rowHeight=4.8, stride=rowHeight+.08;');
edit("toast('Ищу через TorrServer на телевизоре…');",`var searchNote=setTimeout(function(){if(task.alive()&&!task.viewer)toast('Ищу раздачи…');},900);`);
edit('finally{if(partialTimer!==null)', 'finally{clearTimeout(searchNote);if(partialTimer!==null)');
edit('function nativeTorrent(L,item,movie) {','function nativeTorrent(L,item,movie,releaseLock) {');
edit('stopped=true;clearTimeout(timer);','stopped=true;clearTimeout(timer);if(releaseLock)releaseLock();');
edit('try{nativeTorrent(L,o,movie);}',`var unlockTimer;
        function unlock(){clearTimeout(unlockTimer);unlockTimer=setTimeout(function(){busyOpening=false;},500);}
        unlockTimer=setTimeout(unlock,18000);
        try{nativeTorrent(L,o,movie,unlock);}`);
edit('finally{setTimeout(function(){busyOpening=false;},500);}', 'finally{if(!L.Listener||!L.Listener.follow)unlock();}');
edit('catch(e){cancelTracking();toast(e.message);}', 'catch(e){unlock();cancelTracking();toast(e.message);}');

const keys='ultra resolution resolutionSource resolutionLabel upscale codec range quality low audioLanguages subtitleLanguages audioState audioConfidence audio mediaType releaseYear yearSource seasons russian'.split(' ');
edit('var n=Object.assign({hash:id','var n={hash:id');
edit('sources:[source]},labels);','sources:[source],\n          '+keys.map(k=>k+':labels.'+k).join(',\n          ')+'};');
edit('function registerScreen(L) {',String.raw`function shortTitle(o){
    var title=o.title;
    var tags=[o.resolutionLabel,o.range,o.codec,o.quality,o.audio].filter(function(t){return t&&t.length>=3;});
    return title.split(/\s+/).filter(function(token){
      return !tags.some(function(t){return token.toLowerCase()===t.toLowerCase();});
    }).join(' ').replace(/[|,·\s]+$/,'')||title;
  }
  function registerScreen(L) {`);
edit(".attr('title',o.title).text(o.title)",".attr('title',o.title).text(shortTitle(o))");
edit('meta.rule,meta.page].filter', "meta.rule,meta.page,pending.length||rows.length?'Удерживайте OK для названия':''].filter");

edit('if(!compatibleRelease(labels,card))return;',String.raw`if(!labels.releaseYear&&card&&card.mediaType==='movie'&&card.releaseYear){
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
        if(!compatibleRelease(labels,card))return;`);
edit('o.codec,o.quality,o.audio].filter','o.codec,o.quality].filter');
edit("Удерживайте OK для названия","→ Полное название");
edit("if(last<toolCount)focus(Math.min(toolCount-1,last+1));",`if(last<toolCount)focus(Math.min(toolCount-1,last+1));
            else if(items[last]&&pending[last-toolCount]&&pending[last-toolCount].release){
              displayDetails(detailRow===items[last]?null:items[last],pending[last-toolCount].release.title);
            }`);
edit("if(last<toolCount)focus(Math.max(0,last-1));","if(detailRow)displayDetails(null);else if(last<toolCount)focus(Math.max(0,last-1));");
edit("if(keep)menu.push(keep);",`if(keep&&!res.entries.some(function(item){return item.hash===previous.hash;}))keep=null;
        if(keep)menu.push(keep);`);
edit("if(batch)rows.push({t:'Остановить замер скорости'",`if(previous&&!res.entries.some(function(item){return item.hash===previous.hash;})){
          var offline=continueRow();
          if(offline)rows.push({t:offline.t+' · из истории, отсутствует в выдаче',f:offline.f});
        }
        if(batch)rows.push({t:'Остановить замер скорости'`);
edit("if(!total)return;\n        last=Math.max", "if(!total){position.text('');return;}\n        last=Math.max");

const audioStart=s.indexOf('  function audioLabelText(');
const audioEnd=s.indexOf('  function russianAudio(',audioStart);
if(audioStart<0||audioEnd<0)throw Error(kind+' audio parser');
edit(s.slice(audioStart,audioEnd),String.raw`  var audioPatterns;
  function splitAudioLabel(value){
    var studio=/(?:lost[ ._-]*film|hdrezka|new[ ._-]*studio|кубик[ ._-]+в[ ._-]+кубе|амедиатека|кравец|гоблин|твшоу|tvshows|red[ ._-]*head[ ._-]*sound|studio[ ._-]*band|ani[ ._-]*libria)/iu;
    var left='(^|[^\\p{L}\\p{N}])', right='(?=$|[^\\p{L}\\p{N}])';
    var sub='(?:subs?|subbed|subrip|softsubs?|hardsubs?|subtitles?|субтитр(?:ы|ами|ов)?|суб|полухардсаб|хардсаб|srt|ass|ssa)';
    var ext='(?:ext(?:ernal)?|внешн(?:ий|яя|ее|ие|юю|его|ей)|отдельн(?:ый|ая|ое|ые|ую|ой))';
    var group='(?:RUS(?:SIAN)?|RU|ENG(?:LISH)?|JPN|JAP|FRA|GER|DEU|ITA|SPA|UKR|KOR|CHN|ZHO|рус(?:ские|ский|ская|ское)?|ДБ|ПМ|'+studio.source+')';
    var name=group+'(?:\\s*\\('+studio.source+'\\))?';
    var plain=name+right+'(?!\\s*\\(\\s*(?:int|internal|embedded|'+ext+')\\s*\\))';
    var subList=plain+'(?:\\s*[,/+&]\\s*'+plain+')*';
    var beforeSub=name+'(?:\\s*[+/&]\\s*'+name+')*';
    var markerGap='[\\s.+_–-]*(?:[)\\]}]\\s*)?[(\\[{]?\\s*';
    if(!audioPatterns)audioPatterns=[
      new RegExp(left+'(?:ДБ|ПМ|'+studio.source+')'+right,'iu'),
      new RegExp(left+beforeSub+markerGap+sub+right+'(?:'+markerGap+'[:=]?\\s*[(\\[{]?\\s*'+subList+')?','giu'),
      new RegExp(left+sub+right+markerGap+'[:=]?\\s*[(\\[{]?\\s*'+subList,'giu'),
      new RegExp(left+'('+name+')\\s*[-+ ]?\\s*[([]?\\s*'+ext+right+'\\s*[)\\]]?(?:\\s*\\('+studio.source+'\\))?','giu'),
      new RegExp(left+ext+right+'\\s*(?:(?:audio|аудио|озвучка|дорожк\\p{L}*)\\s*)?[:=–-]?\\s*(?:audio|аудио|дорожк\\p{L}*)?\\s*[:=–-]?\\s*([^,;|/\\]\\}]+)','giu')
    ];
    var label=String(value||'').slice(0,500).replace(/(субтитры|subtitles?|subs?)\s+(?:от|by)\s+/giu,'$1: '), external=new Set();
    function languages(text){
      var known=languageCodes(text,true);
      if(known.indexOf('ru')<0&&audioPatterns[0].test(text))known.push('ru');
      return known;
    }
    function externalLabel(_, edge, track){languages(track).forEach(function(code){external.add(code);});return edge+' ';}
    label=label.replace(audioPatterns[1],'$1 ')
      .replace(audioPatterns[2],'$1 ')
      .replace(audioPatterns[3],externalLabel)
      .replace(audioPatterns[4],externalLabel);
    return {text:label,external:Array.from(external),studio:studio,languages:languages};
  }
  function structuredAudio(value){
    var embedded=new Set(), external=new Set(), internal=new Set();
    function add(track,depth){
      if(track==null||depth>3)return;
      if(Array.isArray(track)){track.slice(0,30).forEach(function(v){add(v,depth+1);});return;}
      var outside=false, inside=false, text=track, fallback='';
      if(typeof track==='object'){
        var type=String(valueOf(track,['type','Type','codec_type','kind','streamType'])).toLowerCase();
        if(/subtit|^subs?$|^video$|субтитр/.test(type))return;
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
    return {embedded:Array.from(embedded),external:Array.from(external),internal:Array.from(internal)};
  }
  function audioMetadata(title, metadata){
    var item=metadata||{};
    var structured=valueOf(item,['AudioTracks','audioTracks','audio_tracks','Audio','audio','AudioLanguages','audioLanguages','AudioLanguage','audioLanguage','audio_languages']);
    var explicit=structuredAudio(structured), parts=splitAudioLabel(title), label=parts.text;
    var trackLabel=/(?:^|[\s|;([\]])(?:audio|озвучка|аудио|язык(?: озвучки)?)\s*[:=]\s*([^|;\]]+)/iu.exec(label);
    var labeled=trackLabel?parts.languages(trackLabel[1]):[];
    var implicit=label.match(/\b(?:RUS|RU|ENG|JPN|FRA|GER|DEU|ITA|SPA|UKR|KOR|CHN|ZHO|JAP)\b/g)||[];
    var russianMarker=/(?:^|[^\p{L}\p{N}])(?:(?:RUS(?:SIAN)?|RU|рус(?:ский|ская|ское)?)\s*\(\s*(?:int|internal|embedded)\s*\)|ДБ|ПМ|русск(?:ий|ая|ое)[ ._-]+(?:звук|озвучка|дубляж)|(?:дубляж|озвучка)[ ._:=/-]+(?:русск\p{L}*|RUS|RU))(?=$|[^\p{L}\p{N}])/iu.test(label);
    var contextual=languageCodes(implicit,true);
    if((parts.studio.test(label)||russianMarker)&&contextual.indexOf('ru')<0)contextual.push('ru');
    var named=labeled.length?labeled:contextual;
    var external=Array.from(new Set(explicit.external.concat(parts.external)));
    var languages=explicit.embedded.length?explicit.embedded:named;
    languages=languages.filter(function(code){
      if(explicit.internal.indexOf(code)>=0)return true;
      if(explicit.external.indexOf(code)>=0&&explicit.embedded.indexOf(code)<0)return false;
      return parts.external.indexOf(code)<0||named.indexOf(code)>=0;
    });
    var marker=/(?:^|[\s|;([\]])(?:sub(?:s|titles?)?|субтитры|суб)\s*[:=]\s*([^|;\])]+)/iu.exec(String(title||'').slice(0,500));
    var subtitles=languageCodes(valueOf(item,['SubtitleLanguages','subtitleLanguages','SubtitleLanguage','subtitleLanguage','subtitle_languages','SubtitleTracks','subtitleTracks','subtitle_tracks','Subtitles','subtitles','Subs']),true);
    if(!subtitles.length&&marker)subtitles=languageCodes(marker[1],true);
    var confidence=explicit.embedded.length||explicit.external.length?3:labeled.length?2:languages.length||external.length?1:0;
    return {audioLanguages:languages,externalAudioLanguages:external,subtitleLanguages:subtitles,
      audioState:languages.indexOf('ru')>=0?'ru':languages.length?'other':'unknown',
      audioConfidence:confidence,audio:languages.indexOf('ru')>=0?(/HDrezka/i.test(label)?'HDrezka':/lost[ ._-]*film/i.test(label)?'LostFilm':'RU'):''};
  }
`);
edit("o.audioState==='ru'||o.russian===true?2:o.audioState==='other'?0:1","o.audioState==='ru'?2:o.audioState==='other'?0:1");
edit("(filters.language!=='ru-only'||audioTier(o)===2)","o.audioState==='ru'");
edit("        if(filters.language==='ru'){\n          var prefer=audioTier(b)-audioTier(a);\n          if(prefer)return prefer;\n        }\n","");
edit("audioLanguages:labels.audioLanguages,\n","audioLanguages:labels.audioLanguages,\n          externalAudioLanguages:labels.externalAudioLanguages,\n");
edit("m.subtitleLanguages=Array.from(new Set(m.subtitleLanguages.concat(n.subtitleLanguages)));",
  "m.subtitleLanguages=Array.from(new Set(m.subtitleLanguages.concat(n.subtitleLanguages)));\n    m.externalAudioLanguages=Array.from(new Set(m.externalAudioLanguages.concat(n.externalAudioLanguages)));");
edit("map(function(h){return entries[h];}),sources:report","map(function(h){return entries[h];}).filter(function(o){return o.audioState==='ru';}),sources:report");
edit(",language:'ru'","");
edit("      var languages=[['ru','Русский в приоритете'],['ru-only','Только русская озвучка'],['all','Любой']];\n","");
const languageStart=s.indexOf('      function chooseLanguage(){');
const languageEnd=s.indexOf('      function list(',languageStart);
if(languageStart<0||languageEnd<0)throw Error(kind+' language control');
edit(s.slice(languageStart,languageEnd),'');
edit(",f:chooseQuality},\n          {key:'language',tool:selection.language==='ru-only'?'Язык: только RU':selection.language==='all'?'Язык: любой':'Язык: RU первым',\n            t:'Язык: '+nameFor(languages,selection.language),selected:selection.language!=='ru',f:chooseLanguage}",",f:chooseQuality}");
edit("selection.hideCam=false;selection.language='all';list(true);","selection.hideCam=false;list(true);");
edit("selection.language==='ru'?'Русский в приоритете':selection.language==='ru-only'?'Только русская озвучка':'',","'Только русская озвучка',");
edit('current quality and language','current quality');
const historyStart=s.indexOf(kind==='home'?'      function fromHistory(r){':'      function continueRow(){');
const historyEnd=s.indexOf('      function decorateItems(){',historyStart);
if(historyStart<0||historyEnd<0)throw Error(kind+' release continuation');
edit(s.slice(historyStart,historyEnd),`      function continueRow(previous, ranked){
        if(!previous)return null;
        var item=ranked.find(function(o){return o.hash===previous.hash;});
        if(!item)return null;
        var last=previous.episodes[previous.episodeKey];
        if(typeof selection.season==='number'&&(!last||last.season!==selection.season))return null;
        return {key:'lab-continue',t:continueLabel(last),f:function(){
          var current=res.entries.find(function(o){return o.hash===item.hash&&o.audioState==='ru';});
          if(!current)return list();
          if(serial)seriesFiles(current,last,true);else playMovie(current);
        }};
      }
`);
if(kind==='home')edit("      var previous=saved.release(movie);\n      function backToReleaseList","      function backToReleaseList");
edit("        var keep=continueRow();if(keep)rows.unshift(keep);\n","");
if(kind==='home')edit("        previous=saved.release(movie);\n        var preferred=previous&&previous.hash;","        var previous=saved.release(movie), preferred=previous&&previous.hash;");
const continueStart=s.indexOf('        var keep=continueRow();');
const continueEnd=s.indexOf('        ranked.forEach(',continueStart);
if(continueStart<0||continueEnd<0)throw Error(kind+' ranked continuation');
edit(s.slice(continueStart,continueEnd),"        var keep=continueRow(previous,all);\n        if(keep)menu.push(keep);\n");
const offlineStart=s.indexOf('        if(previous&&!res.entries.some(function(item){return item.hash===previous.hash;})){');
const offlineEnd=s.indexOf("        if(batch)rows.push({t:'Остановить замер скорости'",offlineStart);
if(offlineStart<0||offlineEnd<0)throw Error(kind+' offline continuation');
edit(s.slice(offlineStart,offlineEnd),'');
edit("      function seriesFiles(o,exact,fromContinue){","      function seriesFiles(o,exact,fromContinue){\n        if(o.audioState!=='ru')return;");
edit("      function playMovie(o){","      function playMovie(o){\n        if(o.audioState!=='ru')return;");


edit('    return markers;',String.raw`    if(!markers.length){
      var anime=/(?:^|[^a-z0-9])(?:s|season[ ._]*|сезон[ ._]*|тв[ ._-]*)(\d{1,2})\s*[-–—]\s*(?:ep(?:isode)?[ ._-]*)?(\d{1,3})(?:v\d)?(?=$|[ ._(\[])/i.exec(name);
      if(anime&&Number(anime[2])>0)markers.push({season:Number(anime[1]),episodes:[Number(anime[2])]});
    }
    return markers;`);
edit('    return Array.from(ids).sort(function(a,b){return a-b;});',String.raw`    collect(/(?:^|[^\p{L}\p{N}])(?:тв|tv)[ ._-]*(\d{1,2})(?=$|[^\p{L}\p{N}])/giu,function(m){add(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,2})(?:st|nd|rd|th)\s+season\b/giu,function(m){add(m[1]);});
    return Array.from(ids).sort(function(a,b){return a-b;});`);
edit('    var rows=files.map(function(file){',String.raw`    // A season folder or a single-season release can disambiguate bare episode names.
    files.forEach(function(file){
      var path=String(file.path||file.name||'').replace(/\\/g,'/'),name=path.split('/').pop();
      if(readEpisodeMarkers(path).length||/(?:^|[ ._-])(?:ova|op|ed|ncop|nced|bonus|trailer|specials?)(?:[ ._\d-]|$)/i.test(name))return;
      var folder=/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,2})\//i.exec(path);
      var season=folder?Number(folder[1]):seasons.size===1?oneSeason:null;
      if(season==null||!maps[season])return;
      var match=/(?:^|\s[-–—]\s|(?:^|[ ._\-])(?:ep(?:isode)?|серия)[ ._-]*)(\d{1,3})(?:v\d)?(?=$|[ ._(\[])/i.exec(name);
      if(match&&Number(match[1])>0&&Number(match[1])<200)maps[season][file.id]=Number(match[1]);
    });
    var rows=files.map(function(file){`);
edit('async function findVideos(item, signal) {','async function findVideos(item, signal, extended) {');
edit("      await json('/torrents',{action:'add',link:item.magnet,save_to_db:false},4000,signal);",`      // Keep metadata discovery alive on Retry instead of re-adding the same active torrent.
      if(!details||Number(details.stat)!==1||String(details.hash||'').toLowerCase()!==item.hash)
        await json('/torrents',{action:'add',link:item.magnet,save_to_db:false},5000,signal);`);
edit('var deadline=Date.now()+18000;', 'var deadline=Date.now()+(extended?45000:20000);');
edit('if (videoFiles(details).length) break;', 'if(details&&Array.isArray(details.file_stats)&&details.file_stats.length)break;');
edit("if (!files.length) throw new Error('Не получен список видеофайлов');",`if(!files.length){
      var empty=!!(details&&Array.isArray(details.file_stats)&&details.file_stats.length);
      var problem=new Error(empty?'В списке нет поддерживаемых видеофайлов':'Истекло время ожидания списка файлов от пиров');
      problem.metadata=!empty;problem.noVideo=empty;throw problem;
    }`);
edit('function seriesFiles(o,exact,fromContinue){',`var fileFailures=Object.create(null);
      function seriesFiles(o,exact,fromContinue,extended){`);
edit("findVideos(o,ctl.signal).then(function(files){","findVideos(o,ctl.signal,extended).then(function(files){");
edit("var data=releaseEpisodeRows(L,files,movie,o.title,chosenSeason)", "delete fileFailures[o.hash];o.fileProblem=false;\n          var data=releaseEpisodeRows(L,files,movie,o.title,chosenSeason)");
edit("if(chosenSeason!==null&&!data.rows.length){",`if(chosenSeason!==null&&!data.rows.length&&data.availableSeasons.length===0&&o.seasons.length===1&&o.seasons[0]===chosenSeason){
            data=releaseEpisodeRows(L,files,movie,o.title,null);
          }
          if(chosenSeason!==null&&!data.rows.length){`);
edit("show(online?(exact?'Не удалось восстановить сохранённую серию':'Не получен список файлов раздачи'):'Локальный TorrServer недоступен',[",`if(online&&(e.metadata||e.noVideo)){fileFailures[o.hash]=true;o.fileProblem=true;}
            var alternatives=online&&!exact?rank(res.entries,selection,Date.now()).filter(function(r){
              return r.hash!==o.hash&&!fileFailures[r.hash]&&r.seeds>0&&
                (typeof selection.season==='number'||o.seasons.length===1&&r.seasons.indexOf(o.seasons[0])>=0);
            }):[];
            var next=alternatives[0], choices=[];
            if(next)choices.push({t:'Открыть список другой раздачи · '+(next.resolutionLabel||'')+' · '+next.size+' · '+next.seeds+' сидов',f:function(){seriesFiles(next,null,false);}});
            show(online?(e.metadata||e.noVideo?e.message:exact?'Не удалось восстановить сохранённую серию':'Не получен список файлов раздачи'):'Локальный TorrServer недоступен',choices.concat([`);
edit("{t:'Повторить',f:function(){seriesFiles(o,exact,fromContinue);}},","{t:e.metadata?'Подождать ещё до 45 секунд':'Повторить',f:function(){seriesFiles(o,exact,fromContinue,true);}},");
edit('            ],backToReleaseList,true);\n          });\n        }).finally(function(){launching=false;});','            ]),backToReleaseList,true);\n          });\n        }).finally(function(){launching=false;});');
edit('desc.text([o.range', "desc.text([o.fileProblem?'Список файлов не получен':'',o.range");
edit('var all=rank(res.entries,selection,Date.now()), ranked=all.slice(0,300);',`var all=rank(res.entries,selection,Date.now());
        if(serial&&all.some(function(item){return item.fileProblem;}))all.sort(function(a,b){return Number(!!a.fileProblem)-Number(!!b.fileProblem);});
        var ranked=all.slice(0,300);`);

edit("return {entries:Object.keys(entries).map(function(h){return entries[h];}).filter(function(o){return o.audioState==='ru';}),sources:report",`var hashes=Object.keys(entries),visible=[];
    hashes.forEach(function(h){if(entries[h].audioState==='ru')visible.push(entries[h]);});
    return {entries:visible,excludedAudio:hashes.length-visible.length,sources:report`);
edit("var rows=[{key:'retry',t:'Повторить поиск',f:restart}];",`if(!pending&&res.excludedAudio)title='Нет раздач с подтверждённой русской озвучкой';
        var rows=[{key:'retry',t:'Повторить поиск',f:restart}];`);
edit("if(selection.season!=='all')menu.push({key:'clear-season'",`if(!res.pending&&selection.season!=='all'&&selection.resolution!=='all'&&rank(res.entries,Object.assign({},selection,{resolution:'all'}),Date.now()).length)
            menu.push({key:'other-quality',t:'Показать этот сезон в другом качестве · только русская озвучка',f:function(){qualityTouched=true;selection.resolution='all';list(true);}});
          else if(selection.season!=='all')menu.push({key:'clear-season'`);
edit("Ничего под эти фильтры · Показать все","Сбросить фильтры · только русская озвучка");
edit("if(!results.entries.length&&locals.length===2&&locals.every(function(s){return s.error&&!/^HTTP 400$/.test(s.error);}))","if(!results.entries.length&&locals.some(function(s){return !s.disabled;})&&locals.every(function(s){return s.disabled||s.error&&!/^HTTP 400$/.test(s.error);}))");

fs.writeFileSync(__dirname+'/torrent-lab-tv-'+kind+'-3.2.0-rc.4.js',s)
}
