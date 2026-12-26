  function boot() {
    var L=root.Lampa;
    if(!L || !root.$ || root.torrentLabTVLoaded) return;
    root.torrentLabTVLoaded=true;root.torrentLabBuild='3.2.0-rc.7 @@kind@@';
    installPosterRecovery();
    var hasScreen=registerScreen(L), services=playbackServices(L);
    var saved=services.state, playbackHistory=services.history;
    installLocalWatchPanel(L,services.watchJournal);
    services.onDirectProgress=function(card,item){
      var active=currentActivity(), screen=active&&active.labScreen;
      if(!screen||screen.dead||typeof screen.onDirectProgress!=='function')return;
      // The Android bridge may only deliver Timeline.update, with no visibility or close event.
      setTimeout(function(){
        if(currentActivity()===active&&!screen.dead)screen.onDirectProgress(card,item);
      },0);
    };
    var toast=function(s){if(L.Noty && L.Noty.show)L.Noty.show(escape(s));};
    function escape(s) {var d=document.createElement('span');d.textContent=String(s);return d.innerHTML;}
    var closeArtView=null;
    function installEpisodeSkin(){
      var d=root.document;
      if(!d||!d.head||d.getElementById('lab-tv-episode-ui'))return;
      var style=d.createElement('style');style.id='lab-tv-episode-ui';
      style.textContent=episodeCSS;
      d.head.appendChild(style);
    }
    var episodePlaceholder='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 160 90%22%3E%3Crect width=%22160%22 height=%2290%22 fill=%22%23323842%22/%3E%3Cpath d=%22M73 33l20 12-20 12z%22 fill=%22%23969fab%22/%3E%3C/svg%3E';
    function stopImages(){if(closeArtView){closeArtView();closeArtView=null;}}
    var selectRevision=0;
    function show(title, rows, back, fullsize) {
      ++selectRevision;
      stopImages();
      var active=true, images=null, hasArt=rows.some(function(r){return !!r.art;});
      var artJobs=hasArt?new WeakMap():null;
      if(rows.some(function(r){return r.episode;}))installEpisodeSkin();
      if(hasArt&&typeof root.IntersectionObserver==='function'){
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
      L.Select.show({title:escape(title),nomark:rows.some(function(r){return r.episode;}),fullsize:!!fullsize,items:rows.map(function(a){
        var it={title:escape(a.t),run:a.f,selected:a.selected===true};
        if(a.episode){
          // Reserve the thumbnail slot even while episode metadata is still loading.
          if(a.art)it.thumbnail=episodePlaceholder;
          it.subtitle=escape(a.status||' ');
          it.onDraw=function(row){
            if(typeof row.addClass==='function')row.addClass('lab-episode-row');
            var label=row.find('.selectbox-item__title')[0];
            var state=row.find('.selectbox-item__subtitle')[0];
            var img=row.find('.selectbox-item__icon img')[0];
            var content='', fallback='', visible=!images;
            if(img){
              img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';
              img.loading=images?'eager':'lazy';
              img.style.width='6em';img.style.height='3.375em';img.style.objectFit='cover';
              img.style.backgroundColor='#323436';img.style.borderRadius='.48em';
            }
            function refresh(){
              if(!a.art||!img||!visible||(content===a.art.url&&fallback===a.art.fallback))return;
              content=a.art.url;fallback=a.art.fallback;
              img.onerror=null;
              if(!content){img.src=episodePlaceholder;return;}
              img.onerror=function(){
                this.onerror=null;
                if(fallback&&fallback!==content){
                  this.onerror=function(){this.onerror=null;this.src=episodePlaceholder;};
                  this.src=fallback;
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
              if(state&&state.isConnected)state.textContent=a.status||' ';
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
    function setupHelp(state,retry){
      var title=state==='missing'?'TorrServer на этом ТВ не отвечает':
        state==='custom'?'В Lampa выбран другой TorrServer':'Укажи адрес TorrServer в Lampa';
      var detail=state==='missing'?'Установи и запусти TorrServer на этом Android TV, затем повтори проверку.':
        'Для этого мода укажи в Настройки → TorrServer адрес http://127.0.0.1:8090. Другой адрес мод сам не меняет.';
      function help(){show(title,[{t:detail,f:help},{t:'Проверить снова',f:retry}],null,true);}
      help();
    }
    function register() {
      if(!L.SettingsApi||!L.SettingsApi.addComponent||!L.SettingsApi.addParam)return;
      try {
        L.SettingsApi.addComponent({component:'torrent_lab_tv',name:'Торрент Lab TV · 3.2.0-rc.7 @@kind@@'});
        [
          ['labtv_light',false,'Экономный режим','Без пейзажа, миниатюр серий и повторной загрузки постеров. Перезапустите Lampa.'],
          ['labtv_hd_default',true,'Начинать с 2160p и 1080p','Если таких раздач нет, показываются все разрешения'],
          ['labtv_parser',portable&&parserConfigured(L),'Использовать настроенный парсер Lampa',portable?'Используется парсер из настроек Lampa, если он уже настроен.':'Дополнительно искать в выбранном парсере Lampa. По умолчанию выключено.']
        ].forEach(function(a){L.SettingsApi.addParam({component:'torrent_lab_tv',
          param:{name:a[0],type:'trigger',default:a[1]},field:{name:a[2],description:a[3]}});});
      }catch(_){}
    }
    register();
    function listing(res,q,movie,serial,retry,request,returnFocus) {
      var screen=null, ownObservation=null, ownerRevision=0, fallbackClosed=false;
      var busyOpening=false, fallbackSignature='';
      function stillOpen(){
        if(screen)return !screen.dead&&(!screen.isActive||screen.isActive());
        return !fallbackClosed&&(!ownerRevision||ownerRevision===selectRevision);
      }
      function closeFallback(){
        fallbackClosed=true;
        if(request)request.abort();
        L.Controller.toggle('content');
      }

      function present(title,rows,meta){
        if(!hasScreen){
          var signature=title+'\n'+rows.map(function(r){return r.key||r.release&&r.release.hash||r.t;}).join('\n');
          if(meta&&meta.progressive&&fallbackSignature===signature)return;
          fallbackSignature=signature;show(title,rows,closeFallback,true);ownerRevision=selectRevision;return;
        }
        if(screen&&screen.dead)return;
        if(!screen){
          screen={title:title,rows:rows,meta:meta,returnFocus:returnFocus,onDirectProgress:function(card,item){
            if(!screen.isActive||!screen.isActive()||saved.key(card)!==saved.key(movie))return;
            var checkpoint=saved.release(movie);
            if(checkpoint&&checkpoint.hash===item.hash)list(false,true);
          },onLeave:function(){
            if(ownObservation)ownObservation.abort();
            if(request)request.abort();
            if(fileRequest)fileRequest.abort();
          },onDestroy:function(){this.onLeave();}};
          var data={component:'torrent_lab_tv_list',title:'Торрент Lab TV'};
          // Lampa stores enumerable Activity fields on every navigation. Keep releases and magnet links in runtime only.
          Object.defineProperty(data,'labScreen',{value:screen,enumerable:false});
          L.Activity.push(data);
        }else if(screen.update)screen.update(title,rows,meta);
        else{screen.title=title;screen.rows=rows;screen.meta=meta;}
      }
      var savedQuality=saved.getQuality(), qualityTouched=false;
      var selection={resolution:savedQuality||(on(setting('labtv_hd_default',true))?'high':'all'),hideCam:true,onlySeeded:false,format:'all',sort:'speed',season:'all'};
      function finishQuality(){
        if(!res.pending&&!savedQuality&&!qualityTouched&&selection.resolution==='high'&&res.entries.length&&
          !res.entries.some(function(o){return (o.ultra||o.resolution==='1080p')&&!o.low;}))selection.resolution='all';
      }
      function backToReleaseList(){
        if(screen){
          if(!restorePlaybackFocus(L,screen))return;
          // Re-read the scoped playback checkpoint, but keep focus by release key.
          return list(false,true);
        }
        return list();
      }
      function continueRow(previous, ranked){
        if(!previous)return null;
        var item=ranked.find(function(o){return o.hash===previous.hash;});
        if(!item)return null;
        var last=previous.episodes[previous.episodeKey];
        if(typeof selection.season==='number'&&(!last||last.season!==selection.season))return null;
        var label=continueLabel(last), t=null, scope=historyProfile(L);
        if(serial&&last&&last.file>0){
          var ambiguous=String(previous.episodeKey).split(':').length>2;
          t=resumePoint(playbackProgress(L,item,{id:last.file},movie,last.season,last.episode,ambiguous),last,0);
          if(t){
            label=continueLabel(Object.assign({},last,{seconds:t.time,watched:watchedFromTimeline(t)}));
            if(t.updated>0&&!t.time&&!t.percent)label=label.replace('Продолжить','Выбрать серию');
          }
        }
        var progress=t?(t.percent||(t.duration?t.time*100/t.duration:0)):last&&last.duration?last.seconds*100/last.duration:0;
        return {key:'lab-continue',t:label,resumeRelease:item,progress:progress,f:function(){
          if(scope!==historyProfile(L))return list(true);
          var current=res.entries.find(function(o){return o.hash===item.hash&&o.audioState==='ru';});
          if(!current)return list();
          if(serial)seriesFiles(current,last,true);else playMovie(current);
        }};
      }
      function decorateItems(){
        var now=Date.now();
        Object.keys(memo).forEach(function(k){if(now-memo[k].at>=observationTTL)delete memo[k];});
        res.entries.forEach(function(o){o.measured=memo[o.hash]||null;});
      }
      function empty(progressive){
        var sources=res.sources||[], pending=res.pending>0;
        var unavailable=sources.some(function(s){return s.error&&!/^HTTP 400$/.test(s.error);});
        var needsSource=sources.length&&sources.every(function(x){return x.disabled||/^HTTP 400$/.test(x.error||'');});
        var title=pending?'Ищу раздачи…':res.localOffline?'Локальный TorrServer недоступен':
          needsSource?'Добавь источник поиска':unavailable?'Не все источники ответили':'Раздачи не найдены';
        if(!pending&&res.excludedAudio)title='Нет раздач с подтверждённой русской озвучкой';
        var rows=[{key:'retry',t:'Повторить поиск',f:restart}];
        if(needsSource&&!pending)rows.push({key:'source-help',t:'Нужен свой индексатор в TorrServer или уже настроенный парсер Lampa.',f:function(){empty(false);}});
        if(sources.length)rows.push({key:'state',t:'Состояние источников',f:function(){
          show('Источники',(res.sources||[]).map(function(s){
            var detail=s.disabled?'выключен в TorrServer':s.error?(s.error==='HTTP 400'&&s.name!=='Парсер Lampa'?'отключён или не настроен':'не ответил'):
              (s.count?'получено: '+s.count+' · нет подходящих раздач':'нет результатов');
            return {t:s.name+' · '+detail,f:function(){empty(false);}};
          }),function(){empty(false);},true);
        }});
        present(title,rows,{title:title,progressive:progressive});
      }
      function restart(){
        if(batch)batch.abort();
        if(screen&&!screen.dead)L.Activity.backward();
        return retry();
      }
      var specs=[['high','2160p + 1080p'],['4k','2160p'],['1080','1080p'],['all','Все']];
      function nameFor(values,key){return (values.find(function(v){return v[0]===key;})||[])[1];}
      function chooseQuality(){
        show('Качество',specs.map(function(v){return {t:v[1],selected:v[0]===selection.resolution,f:function(){
          qualityTouched=true;selection.resolution=v[0];saved.setQuality(v[0]);list(true);
        }};}),function(){list();},true);
      }
      function list(reset,progressive) {
        if(!res.entries.length)return empty(progressive);
        var all=rank(res.entries,selection,Date.now());
        if(serial&&all.some(function(item){return item.fileProblem;}))all.sort(function(a,b){return Number(!!a.fileProblem)-Number(!!b.fileProblem);});
        var ranked=all.slice(0,300);
        var menu=[
          {key:'quality',tool:'Качество: '+nameFor(specs,selection.resolution),t:'Качество: '+nameFor(specs,selection.resolution),selected:selection.resolution!=='high',f:chooseQuality}
        ];
        if(serial)menu.unshift({key:'season',tool:selection.season==='all'?'Сезон: все':seasonName(selection.season),t:'Сезон: '+seasonName(selection.season),
          selected:selection.season!=='all',f:chooseSeason});
        var previous=saved.release(movie), preferred=previous&&previous.hash;
        var advanced=selection.format!=='all'||selection.onlySeeded||!selection.hideCam||selection.sort!=='speed';
        menu.push({key:'more',tool:advanced?'Фильтры •':'Фильтры',selected:advanced,t:advanced?'Ещё · фильтры активны':'Ещё',more:true,f:more});
        var keep=continueRow(previous,all);
        if(keep)menu.push(keep);
        ranked.forEach(function(o){
          var tag=hasScreen?"":[o.resolutionLabel||o.resolution,o.range,o.quality,o.codec,o.audio,resolutionNote(o),o.size].filter(Boolean).join(' · ');
          var m=isFresh(o,Date.now())?o.measured:null;
          var speed=m?' · было '+m.mbps.toFixed(1)+' Мбит/с':'';
          menu.push({release:o,measurement:m,remembered:o.hash===preferred,opened:!previous&&o.hash===saved.openedBefore(movie),t:hasScreen?"":(tag?'['+tag+'] ':'')+o.title+' · сиды '+o.seeds+speed,f:function(){
            if(serial)seriesFiles(o);else playMovie(o);
          }});
        });
        if(!ranked.length){
          if(!res.pending&&selection.onlySeeded)menu.push({key:'clear-seeds',t:'Нет раздач с сидами · Показать все по этим фильтрам',f:function(){selection.onlySeeded=false;list(true);}});
          else if(!res.pending&&selection.season!=='all'&&selection.resolution!=='all'&&rank(res.entries,Object.assign({},selection,{resolution:'all'}),Date.now()).length)
            menu.push({key:'other-quality',t:'Показать этот сезон в другом качестве · только русская озвучка',f:function(){qualityTouched=true;selection.resolution='all';list(true);}});
          else if(selection.season!=='all')menu.push({key:'clear-season',t:'Нет раздач: '+seasonName(selection.season)+' · Сбросить только сезон',f:function(){
            selection.season='all';list(true);
          }});
          else if(!res.pending&&selection.resolution!=='all')menu.push({key:'clear-quality',t:'Нет раздач этого качества · Показать все разрешения',f:function(){
            qualityTouched=true;selection.resolution='all';list(true);
          }});
          else if(!res.pending)menu.push({key:'clear-filters',t:'Сбросить фильтры · только русская озвучка',f:function(){
            selection.format='all';selection.onlySeeded=false;selection.hideCam=false;list(true);
          }});
        }
        present('Торрент Lab TV: '+q,menu,{
          title:q,count:all.length,serial:serial,
          filterText:[selection.format==='hdr'?'HDR / Dolby Vision':selection.format==='sdr'?'SDR':'',
            selection.onlySeeded?'Есть сиды':'',selection.sort==='size'?'Сначала меньшие':selection.sort==='seeds'?'По сидам':''].filter(Boolean).join(' · '),
          page:res.pending?'Ещё источников: '+res.pending:all.length>ranked.length?'Показано '+ranked.length:'',
          rule:[res.pending&&!ranked.length?'Ждём остальные источники':serial?'Выбери раздачу — откроются серии':'Выбери раздачу — начнётся предзагрузка',
            'Только русская озвучка',
            selection.format==='hdr'?'HDR / Dolby Vision':selection.format==='sdr'?'SDR':''].filter(Boolean).join('  ·  '),
          reset:reset===true,progressive:progressive===true,preferred:keep?'lab-continue':preferred
        });
      }
      function chooseSeason(){
        var available=Object.create(null), unknown=0;
        var eligible=rank(res.entries,Object.assign({},selection,{season:'all'}),Date.now());
        // Count visible matches for the current quality, but do not hide seasons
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
          {t:'Цвет: '+({all:'любой',hdr:'HDR / Dolby Vision',sdr:'SDR'}[selection.format]),
            f:function(){selection.format=({all:'hdr',hdr:'sdr',sdr:'all'}[selection.format]);list(true);}},
          {t:'Экранки: '+(selection.hideCam?'скрыты':'видны'),f:function(){selection.hideCam=!selection.hideCam;list(true);}},
          {t:'Только с сидами · '+(selection.onlySeeded?'да':'нет'),f:function(){selection.onlySeeded=!selection.onlySeeded;list(true);}},
          {t:'Сортировка · '+({speed:'по скорости и сидам',seeds:'по сидам',size:'сначала меньший размер'}[selection.sort]),f:function(){
            show('Сортировка',[['speed','По замерам скорости, затем по сидам'],['seeds','Больше сидов'],['size','Меньший размер']].map(function(v){
              return {t:v[1],selected:v[0]===selection.sort,f:function(){selection.sort=v[0];list(true);}};
            }),more,true);
          }},
          {t:'Повторить поиск',f:restart},
          {t:'Источники',f:function(){
            show('Источники',(res.sources||[]).map(function(x){
              return {t:x.name+' · '+(x.disabled?'выключен в TorrServer':x.error?'недоступен: '+x.error:x.count+' результатов до очистки дублей'),f:more};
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
      var fileRequest=null, fileFailures=Object.create(null);
      function audioStillAvailable(o){
        if(res.entries.some(function(item){return item.hash===o.hash&&item.audioState==='ru';}))return true;
        toast('Данные о русской озвучке изменились. Выбери другую раздачу.');
        backToReleaseList();
        return false;
      }
      function seriesFiles(o,exact,fromContinue,extended){
        if(screen&&!screen.isActive())return;
        if(!audioStillAvailable(o))return;
        if(launching||serialLaunching)return toast('Уже открываю раздачу');
        if(!playbackBase(true))return toast('В Lampa должен быть выбран TorrServer на этом телевизоре');
        if(batch)batch.abort();
        launching=true;
        var ctl=new AbortController(), loading=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.stop==='function';
        var scope=historyProfile(L);
        if(fileRequest)fileRequest.abort();fileRequest=ctl;
        if(loading)L.Loading.start(function(){ctl.abort();},'Получаю список серий…');
        findVideos(o,ctl.signal,extended).then(function(files){
          if(ctl.signal.aborted||(screen&&!screen.isActive())){if(loading)L.Loading.stop();return;}
          if(scope!==historyProfile(L)){if(loading)L.Loading.stop();return backToReleaseList();}
          var chosenSeason=!exact&&typeof selection.season==='number'?selection.season:null;
          delete fileFailures[o.hash];o.fileProblem=false;
          var data=releaseEpisodeRows(L,files,movie,o.title,chosenSeason), meta=Object.create(null);
          var serverTimes=Object.create(null);
          var remote=services.server.load(o.hash,ctl.signal), remoteReady=false;
          if(chosenSeason!==null&&!data.rows.length&&data.availableSeasons.length===0&&o.seasons.length===1&&o.seasons[0]===chosenSeason){
            data=releaseEpisodeRows(L,files,movie,o.title,null);
          }
          if(chosenSeason!==null&&!data.rows.length){
            if(loading)L.Loading.stop();
            show('В этой раздаче нет файлов: '+seasonName(chosenSeason),[
              {t:'К раздачам выбранного сезона',f:backToReleaseList},
              {t:'Выбрать другой сезон',f:chooseSeason},
              {t:'Показать файлы всех сезонов этой раздачи',f:function(){
                selection.season='all';seriesFiles(o,null,false);
              }}
            ],backToReleaseList,true);
            return;
          }
          var seasonIds=Array.from(new Set(data.rows.map(function(row){return row.season;}).filter(function(n){return n!==null;}))).slice(0,20);
          var lastEpisode=exact||saved.lastEpisode(movie,o.hash);
          var exactIndex=savedEpisodeIndex(data.rows,lastEpisode);
          if(exact&&exactIndex<0)throw new Error('Сохранённая серия недоступна в этой раздаче');
          var filePage=0, started=false, timer, resolved;
          function point(r){
            var t=playbackProgress(L,o,r.file,movie,r.season,r.episode,r.ambiguous);
            var entry=saved.episode(movie,o.hash,r);
            return resumePoint(t,entry,0);
          }
          function completed(r,t){
            return t&&(t.updated>0||t.time>0||t.percent>0)?watchedFromTimeline(t):saved.watched(movie,r);
          }
          function initial(){
            if(exactIndex>=0){
              var last=data.rows[exactIndex];
              if(!completed(last,point(last))||last.ambiguous)return exactIndex;
              var next=data.rows[exactIndex+1];
              if(next&&!next.ambiguous&&next.season===last.season&&next.episode===last.episode+1&&!completed(next,point(next)))return exactIndex+1;
              return exactIndex;
            }
            var first=data.rows.findIndex(function(r){return !completed(r,point(r));});
            return first<0?0:first;
          }
          var ready=new Promise(function(done){resolved=done;});
          function open(){
            if(started)return;
            if(scope!==historyProfile(L)||ctl.signal.aborted||(screen&&screen.dead)||(screen&&screen.isActive&&!screen.isActive())){started=true;clearTimeout(timer);if(loading)L.Loading.stop();resolved();return;}
            started=true;clearTimeout(timer);if(loading)L.Loading.stop();var i=initial();filePage=Math.floor(i/12);choose(data.rows[i]&&data.rows[i].file.id);resolved();
          }
          var visibleEpisodeRows=[];
          function decorate(row,o){
            var ep=meta[row.season+':'+row.episode]||{};
            var num=row.numbers.length>1?row.numbers.join(', '):row.episode;
            var label=row.episode===null?row.name:
              'Сезон '+row.season+' · '+(row.numbers.length>1?'Серии ':'Серия ')+num+
              (ep.name?' · '+ep.name:'')+(row.ambiguous?' · '+row.name:'');
            var t=point(row), watched=completed(row,t);
            var remoteTime=serverTimes[row.file.id];
            var last=saved.lastEpisode(movie,o.hash)||lastEpisode;
            var state=watched?'Просмотрено':t&&t.time>0?continueLabel({seconds:t.time}):
              remoteTime&&t&&!t.updated?'TorrServer · '+continueLabel({seconds:remoteTime}).split(' · ').pop():'';
            if(!state&&last&&savedEpisodeIndex([row],last)>=0)state='Последний выбор';
            return {episode:true,t:label,status:state,art:on(setting('labtv_light',false))?null:episodeArt(ep,movie)};
          }
          function choose(focused){
            visibleEpisodeRows=[];
            var rows=data.rows.slice(filePage*12,(filePage+1)*12).map(function(row,index){
              var entry=decorate(row,o);
              entry.selected=focused==null?index===0:Number(row.file.id)===Number(focused);
              entry.f=function(){
                if(ctl.signal.aborted||scope!==historyProfile(L))return backToReleaseList();
                var t=point(row);
                if(!remoteReady&&t&&!t.time&&!t.percent&&!t.updated){
                  remote.then(function(){
                    if(ctl.signal.aborted||scope!==historyProfile(L)||screen&&!screen.isActive())return;
                    entry.f();
                  });
                  return;
                }
                var sec=serverTimes[row.file.id];
                function launch(serverTime){
                  if(scope!==historyProfile(L))return backToReleaseList();
                  openSeriesFile(o,row,files,data.maps[row.season],function(){
                  if(scope!==historyProfile(L)||ctl.signal.aborted)return backToReleaseList();
                  var i=savedEpisodeIndex(data.rows,saved.lastEpisode(movie,o.hash));
                  if(i>=0){filePage=Math.floor(i/12);choose(data.rows[i].file.id);}
                  else choose(row.file.id);
                },backToReleaseList,false,serverTime,scope);
                }
                if(sec&&t&&!t.updated&&!t.time&&!t.percent&&!completed(row,t)){
                  show('Позиция общего TorrServer',[
                    {t:continueLabel({seconds:sec}),f:function(){launch(sec);}},
                    {t:'С начала',f:function(){launch(0);}}
                  ],function(){choose(row.file.id);},true);
                }else launch(0);
              };
              visibleEpisodeRows.push({row:row,entry:entry});
              return entry;
            });
            if(filePage)rows.unshift({t:'Предыдущие серии',f:function(){filePage--;choose();}});
            if((filePage+1)*12<data.rows.length)rows.push({t:'Следующие серии',f:function(){filePage++;choose();}});
            show('Серии в раздаче'+(chosenSeason!==null?' · '+seasonName(chosenSeason):''),rows,backToReleaseList,true);
          }
          remote.then(function(times){
            remoteReady=true;
            if(ctl.signal.aborted||scope!==historyProfile(L))return;
            serverTimes=times;
            if(started&&Object.keys(times).length)metadata(null);
          });
          function metadata(payload){
            if(ctl.signal.aborted||scope!==historyProfile(L)||screen&&screen.dead)return;
            seasonIds.forEach(function(n){
              var eps=payload&&payload[n]&&payload[n].episodes;
              if(Array.isArray(eps))eps.forEach(function(ep){if(ep&&Number(ep.episode_number)>0)meta[n+':'+ep.episode_number]=ep;});
            });
            if(!started){open();return;}
            visibleEpisodeRows.forEach(function(x){
              var detail=decorate(x.row,o);
              x.entry.t=detail.t;x.entry.status=detail.status;x.entry.art=detail.art;
              if(x.entry.refresh)x.entry.refresh();
            });
          }
          if(!seasonIds.length||!movie.id||!L.Api||typeof L.Api.seasons!=='function'){open();return ready;}
          timer=setTimeout(open,240);
          try{L.Api.seasons(movie,seasonIds,metadata);}catch(_){open();}
          return ready;
        }).catch(function(e){
          if(loading)L.Loading.stop();
          if(!ctl.signal.aborted)return serverReady(ctl.signal).then(function(online){
            if(ctl.signal.aborted||(screen&&!screen.isActive()))return;
            if(online&&(e.metadata||e.noVideo)){fileFailures[o.hash]=true;o.fileProblem=true;}
            var alternatives=online&&!exact?rank(res.entries,selection,Date.now()).filter(function(r){
              return r.hash!==o.hash&&!fileFailures[r.hash]&&r.seeds>0&&
                (typeof selection.season==='number'||o.seasons.length===1&&r.seasons.indexOf(o.seasons[0])>=0);
            }):[];
            var next=alternatives[0], choices=[];
            if(next)choices.push({t:'Открыть список другой раздачи · '+(next.resolutionLabel||'')+' · '+next.size+' · '+next.seeds+' сидов',f:function(){seriesFiles(next,null,false);}});
            show(online?(e.metadata||e.noVideo?e.message:exact?'Не удалось восстановить сохранённую серию':'Не получен список файлов раздачи'):'Локальный TorrServer недоступен',choices.concat([
              {t:e.metadata?'Подождать ещё до 45 секунд':'Повторить',f:function(){seriesFiles(o,exact,fromContinue,true);}},
              {t:fromContinue?'Повторить поиск раздач':'К раздачам',f:function(){if(fromContinue){if(screen&&!screen.dead)L.Activity.backward();retry();}else backToReleaseList();}}
            ]),backToReleaseList,true);
          });
        }).finally(function(){launching=false;});
      }
      async function openSeriesFile(o,row,files,nativeMap,reopen,backToList,continueExisting,serverTime,scope){
          if(scope!==historyProfile(L))return backToList();
          if(!audioStillAvailable(o))return;
          if(serialLaunching)return toast('Уже запускаю серию');
          serialLaunching=true;
          try {
          var file=row.file, season=row.season, episode=row.episode;
          var ordered=season!==null&&episode!==null&&!row.ambiguous ?
            episodeQueue(files,file,season,episode,null,nativeMap) : [{file:file,episode:episode}];
          var queue=ordered.map(function(x){
            var title=x.episode===null?String(x.file.path||x.file.name).split(/[\\/]/).pop():('Сезон '+season+' · Серия '+x.episode);
            var entry={title:escape(title),url:stream(o,x.file),torrent_hash:o.hash,id:Number(x.file.id),season:season,episode:x.episode,card:movie,path:x.file.path||x.file.name};
            var timeline=playbackProgress(L,o,x.file,movie,season,x.episode,row.ambiguous);
            var localEntry=saved.episode(movie,o.hash,{file:x.file,season:season,episode:x.episode,ambiguous:row.ambiguous});
            timeline=resumePoint(timeline,localEntry,x.file.id===file.id?serverTime:0);
            if(timeline)entry.timeline=timeline;
            return entry;
          });
          var ctrl=new AbortController(), hw=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.setProgress==='function'&&typeof L.Loading.stop==='function';
          if(!hw)return toast('В этой версии Lampa недоступно окно предзагрузки серии');
          restorePlaybackFocus(L,screen);
          {
            L.Loading.start(function(){ctrl.abort();},'Предзагрузка серии…',{media:queue[0]});
            var error;
            try{await preloadEpisode(o,file,L,ctrl.signal,{continueExisting:continueExisting});}
            catch(e){error=e;}
            finally{L.Loading.stop();}
            if(screen&&!screen.isActive())return;
            if(scope!==historyProfile(L))return backToList();
            if(ctrl.signal.aborted){if(reopen)reopen();return;}
            if(!audioStillAvailable(o))return;
            if(error){
              var choices=(error.code==='limit'||error.code==='limit-idle')?[{t:'Продолжить ожидание',f:function(){openSeriesFile(o,row,files,nativeMap,reopen,backToList,true,serverTime,scope);}}]:
                [{t:'Повторить',f:function(){openSeriesFile(o,row,files,nativeMap,reopen,backToList,false,serverTime,scope);}}];
              choices.push({t:'К раздачам',f:backToList});
              show(error.message,choices,reopen,true);
              return;
            }
          }
          if(!ctrl.signal.aborted&&(!screen||screen.isActive())){
            restorePlaybackFocus(L,screen);
            var clearReturn=watchPlaybackReturn(L,screen,reopen);
            var cancelHistory=playbackHistory.startSeries(queue,o,movie,row.ambiguous);
            try{L.Player.play(Object.assign({},queue[0],{playlist:queue}));}
            catch(err){cancelHistory();clearReturn();throw err;}
          }
          } catch(e){toast(e.message);} finally{serialLaunching=false;}
        }
      function playMovie(o){
        if(screen&&!screen.isActive())return;
        if(!audioStillAvailable(o))return;
        if(busyOpening)return;
        if(batch)batch.abort();
        busyOpening=true;
        var cancelTracking=playbackHistory.expectMovie(o,movie);
        var unlockTimer;
        function unlock(){clearTimeout(unlockTimer);unlockTimer=setTimeout(function(){busyOpening=false;},500);}
        unlockTimer=setTimeout(unlock,18000);
        try{nativeTorrent(L,o,movie,unlock);}
        catch(e){unlock();cancelTracking();toast(e.message);}
        finally{if(!L.Listener||!L.Listener.follow)unlock();}
      }
      function drawFirst(){
        finishQuality();
        decorateItems();return list(false,false);
      }
      drawFirst();
      return {alive:stillOpen,update:function(next){
        res=next;finishQuality();decorateItems();if(stillOpen())list(false,true);
      }};
    }
    async function queryForCard(names,options){
      // Read flags only from the local server. Never store its settings payload.
      options.disabled=Object.create(null);
      try{
        var flags=await json('/settings',{action:'get'},650,options.signal);
        if(flags.EnableRutorSearch===false)options.disabled.RuTor=true;
        if(flags.EnableTorznabSearch===false)options.disabled.Torznab=true;
        flags=null;
      }catch(_){}
      var results=await searchReleases(names,options);
      var locals=results.sources.filter(function(s){return s.name==='RuTor'||s.name==='Torznab';});
      if(!results.entries.length&&locals.some(function(s){return !s.disabled;})&&locals.every(function(s){return s.disabled||s.error&&!/^HTTP 400$/.test(s.error);}))
        results.localOffline=!await serverReady(options&&options.signal);
      return results;
    }
    var activeSearch=null;
    function currentActivity(){return L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;}
    function sameActivity(a,b){return !a||!b||a===b||!!(a.activity&&a.activity===b.activity);}
    L.Listener.follow('activity',function(e){
      var job=activeSearch;
      if(job&&e&&e.type==='start'&&!job.opening&&!job.alive())job.ctrl.abort();
    });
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
      el.on('hover:enter',function(){
        var names=russianFirst([movie.title||movie.name,movie.original_title||movie.original_name]);
        var serial=isSeriesCard(movie), node=body[0];
        async function work(){
          if(!names.length||(node&&node.isConnected===false))return;
          if(activeSearch&&activeSearch.node===body&&activeSearch.alive()&&!activeSearch.viewer)return;
          if(activeSearch)activeSearch.ctrl.abort();
          var ctrl=new AbortController(), origin=currentActivity(), task, partialTimer=null, latestPartial=null;
          task={node:body,ctrl:ctrl,viewer:null,opening:false,alive:function(){
            return activeSearch===task&&!ctrl.signal.aborted&&!(node&&node.isConnected===false)&&
              (task.viewer?task.viewer.alive():sameActivity(origin,currentActivity()));
          }};
          activeSearch=task;var searchNote=setTimeout(function(){if(task.alive()&&!task.viewer)toast('Ищу раздачи…');},900);
          function display(result){
            if(!task.alive()){ctrl.abort();return;}
            if(!task.viewer&&!result.entries.length&&result.pending)return;
            if(task.viewer){task.viewer.update(result);return;}
            task.opening=true;
            try{task.viewer=listing(result,names[0],movie,serial,work,ctrl,function(){
              setTimeout(function(){
                if(!sameActivity(origin,currentActivity())||!el[0].isConnected||!el[0].offsetParent)return;
                var mode=L.Controller.enabled&&L.Controller.enabled();
                if(!mode||!['content','full_start'].includes(mode.name))return;
                var current=body.find('.selector.focus').first();
                if(!current.length||current.hasClass('button--play'))L.Controller.collectionFocus(el[0],node,true);
              },160);
            });}
            finally{task.opening=false;}
          }
          try{
            if(portable){
              var state=await preparePortable(L,function(){return serverReady(ctrl.signal);});
              if(!task.alive())return;
              if(state!=='ready'){setupHelp(state,work);return;}
            }
            var opts={L:on(setting('labtv_parser',portable&&parserConfigured(L)))?L:null,force:true,signal:ctrl.signal,card:cardIdentity(movie),onPartial:function(result){
              // Coalesce responses from the same event-loop turn, without waiting for slow sources.
              if(!result.entries.length||!result.pending)return;
              latestPartial=result;
              if(partialTimer===null)partialTimer=setTimeout(function(){
                partialTimer=null;if(latestPartial)display(latestPartial);
              },task.viewer?90:0);
            }};
            var result=await queryForCard(names,opts);
            if(partialTimer!==null){clearTimeout(partialTimer);partialTimer=null;}
            if(task.alive())display(result);
          }catch(e){
            if(task.alive())show('Не удалось выполнить поиск',[{t:'Повторить поиск',f:work}],null,true);
          }finally{clearTimeout(searchNote);if(partialTimer!==null)clearTimeout(partialTimer);if(activeSearch===task)activeSearch=null;}
        }
        return work();
      });
      var watch=direct.length?direct.find('.button--play').first():null;
      if(watch&&watch.length)el.insertAfter(watch);
      else if(direct.length)area.prepend(el);
      else area.append(el);
      if(direct.length){
        setTimeout(function(){focusNewCard(L,body,area,el);},115);
        setTimeout(function(){focusNewCard(L,body,area,el);},420);
      }
      if(!portable&&direct.length){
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
          setTimeout(function(){cardObserver.disconnect();},8000);
        }
      }
    });
  }
