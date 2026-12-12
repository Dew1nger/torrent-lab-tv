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

fs.writeFileSync(__dirname+'/torrent-lab-tv-'+kind+'-3.2.0-rc.4.js',s)
}
