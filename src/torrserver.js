  async function serverReady(signal){
    try{return Array.isArray(await json('/torrents',{action:'list'},1900,signal));}
    catch(_){return false;}
  }

  function failedBuffer(code, state){
    var error=new Error(code==='server'?'Локальный TorrServer недоступен':
      code==='peers'?'Буфер остановился: от пиров не поступают нужные данные':
      code==='limit'?'Буфер ещё растёт, но закончилось время ожидания':
      code==='limit-idle'?'Время ожидания закончилось, свежего прироста пока нет':
      'TorrServer отвечает, но не вернул свежую статистику буфера');
    error.code=code;error.buffer=state||null;
    return error;
  }
  function restorePlaybackFocus(L,screen,closedPlayer) {
    var ctl=L.Controller;
    if(!ctl||typeof ctl.toggle!=='function'||typeof ctl.enabled!=='function')return false;
    if(screen&&(screen.dead||typeof screen.isActive!=='function'||!screen.isActive()))return false;
    if(L.Select&&typeof L.Select.opened==='function'&&L.Select.opened())return false;
    var name=(ctl.enabled()||{}).name;
    if(['content','select','loading','player'].indexOf(name)===-1)return false;
    if(name==='player'&&!closedPlayer)return false;
    ctl.toggle('content');
    return true;
  }
  function watchPlaybackReturn(L,screen,reopen) {
    var d=root.document, hidden=false, listener=L.Player&&L.Player.listener;
    var timeout=null, closed=false, pending=null;
    function clear(){
      if(timeout!==null)clearTimeout(timeout);
      if(pending!==null)clearTimeout(pending);
      if(d&&d.removeEventListener)d.removeEventListener('visibilitychange',onVisibility);
      if(listener&&listener.remove)listener.remove('close',after);
    }
    function after(){
      if(closed)return;
      closed=true;clear();
      pending=setTimeout(function(){if(restorePlaybackFocus(L,screen,true)&&reopen)reopen();},180);
    }
    function onVisibility(){
      if(d.hidden)hidden=true;
      else if(hidden)after();
    }
    if(d&&d.addEventListener)d.addEventListener('visibilitychange',onVisibility);
    // Destroy also fires when the player advances the playlist; close is a real Back.
    if(listener&&listener.follow)listener.follow('close',after);
    if(L.Player&&typeof L.Player.callback==='function')L.Player.callback(after);
    if((d&&d.addEventListener)||(listener&&listener.follow)){
      timeout=setTimeout(clear,6*60*60*1000);
      if(timeout&&typeof timeout.unref==='function')timeout.unref();
    }
    return function(){closed=true;clear();};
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
    return (details&&Array.isArray(details.file_stats)?details.file_stats:[]).filter(function(f) {
      if(!f||typeof f!=='object'||!Number.isSafeInteger(Number(f.id)))return false;
      var p=String(f.path || f.name || '').replace(/\\/g,'/');
      return Number(f.id)>0 && !samplePattern.test(p.split('/').pop()) && finite(f.length)>=cap &&
        /\.(mkv|mp4|m4v|webm|mov|avi|ts|m2ts|mpg|mpeg)$/i.test(p);
    }).sort(function(a,b){return Number(b.length)-Number(a.length);});
  }
  async function findVideos(item, signal, extended) {
    var details;
    try {details=await json('/torrents',{action:'get',hash:item.hash},2800,signal);} catch (_) {}
    if (!details || !videoFiles(details).length) {
      if(signal&&signal.aborted)throw new Error('Запуск отменён');
      // Keep metadata discovery alive on Retry instead of re-adding the same active torrent.
      if(!details||Number(details.stat)!==1||String(details.hash||'').toLowerCase()!==item.hash)
        await json('/torrents',{action:'add',link:item.magnet,save_to_db:false},5000,signal);
      var deadline=Date.now()+(extended?45000:20000);
      do {
        try {
          details=await json('/torrents',{action:'get',hash:item.hash},2500,signal);
          if(details&&Array.isArray(details.file_stats)&&details.file_stats.length)break;
        } catch (_) {}
        await wait(700,signal);
      } while(Date.now()<deadline && !(signal && signal.aborted));
    }
    if(signal&&signal.aborted)throw new Error('Запуск отменён');
    var files=videoFiles(details||{});
    if(!files.length){
      var empty=!!(details&&Array.isArray(details.file_stats)&&details.file_stats.length);
      var problem=new Error(empty?'В списке нет поддерживаемых видеофайлов':'Истекло время ожидания списка файлов от пиров');
      problem.metadata=!empty;problem.noVideo=empty;throw problem;
    }
    return files;
  }
  function configuredTorrServer(S){
    if(!S||typeof S.get!=='function')return {raw:'',key:'torrserver_url'};
    var one=S.get('torrserver_url'), two=S.get('torrserver_url_two');
    var prefer=typeof S.field==='function'?S.field('torrserver_use_link'):S.get('torrserver_use_link');
    return {raw:String((prefer==='two'?two||one:one||two)||'').trim(),key:prefer==='two'?'torrserver_url_two':'torrserver_url'};
  }
  function playbackBase(requireConfigured) {
    var L=root.Lampa, raw=configuredTorrServer(L&&L.Storage).raw;
    if(!/^(?:https?:\/\/)?(?:127\.0\.0\.1|localhost|\[::1\]):8090\/?$/i.test(raw))return requireConfigured?'':local;
    return (/^https?:\/\//i.test(raw)?raw:'http://'+raw).replace(/\/$/,'');
  }
  function parserConfigured(L){
    var S=L&&L.Storage;
    if(!L||!L.Parser||typeof L.Parser.get!=='function'||!S||typeof S.get!=='function')return false;
    function field(k){return typeof S.field==='function'?S.field(k):S.get(k);}
    function valid(k){
      var v=String(field(k)||'').trim();
      return /^(?:https?:\/\/)?(?:[a-z0-9][a-z0-9.-]*|\[[0-9a-f:]+\])(?::\d{1,5})?(?:\/[^\s]*)?$/i.test(v);
    }
    var type=field('parser_torrent_type')||'jackett', which=field('parser_use_link')||'one';
    if(type!=='jackett'&&type!=='prowlarr')return false;
    if(which==='two')return valid(type+'_url_two');
    if(which==='one')return valid(type+'_url');
    return valid(type+'_url')||valid(type+'_url_two');
  }
  async function preparePortable(L,health){
    var S=L&&L.Storage, selected=configuredTorrServer(S);
    if(playbackBase(true))return 'ready';
    // Older builds without a writable Storage are handled by their existing settings UI.
    if(!S||typeof S.set!=='function')return 'ready';
    if(selected.raw)return 'custom';
    if(!await (health||serverReady)())return 'missing';
    // Never overwrite a value that was entered while the health check was in flight.
    var current=configuredTorrServer(S);
    if(current.raw)return playbackBase(true)?'ready':'custom';
    try{S.set(current.key,local);}
    catch(_){return 'manual';}
    return playbackBase(true)?'ready':'manual';
  }
  function stream(item,f) {
    var filename=String(f.path||f.name||'video.mkv').split(/[\\/]/).pop()||'video.mkv';
    // Match Lampa's own media URL, preserving the filename extension for ViMu.
    // The full magnet makes TorrServer recover the torrent if ads outlast the session.
    return playbackBase()+'/stream/'+encodeURIComponent(filename)+'?link='+
      encodeURIComponent(encodeURIComponent(item.magnet))+'&index='+Number(f.id)+'&play';
  }

  async function preloadEpisode(item,file,L,signal,options) {
    options=options||{};
    var route=stream(item,file).split(playbackBase())[1].replace(/&play$/,'');
    var started=Date.now(), lastValid=started, lastProgress=started, stats=null, samples=[];
    var first=!options.continueExisting, errors=0, limit=options.limit||120000;
    while(Date.now()-started<limit&&Date.now()-lastProgress<30000){
      var fresh=null;
      try{
        fresh=await json(route+(first?'&preload':'')+'&stat',null,2600,signal);
        first=false;errors=0;
      }catch(e){
        if(signal.aborted)throw e;
        if(++errors>=3&&!await serverReady(signal))throw failedBuffer('server');
      }
      if(signal.aborted)throw new Error('Предзагрузка отменена');
      var time=Date.now(), target=Number(fresh&&fresh.preload_size);
      var bytes=Number(fresh&&fresh.preloaded_bytes==null?0:fresh&&fresh.preloaded_bytes);
      if(fresh&&Number.isFinite(target)&&target>0&&Number.isFinite(bytes)&&bytes>=0){
        lastValid=time;
        if(!stats||stats.target!==target||bytes<stats.bytes){lastProgress=time;samples=[];}
        else if(bytes>stats.bytes)lastProgress=time;
        if(!samples.length||time>samples[samples.length-1].time)samples.push({time:time,bytes:bytes});
        if(samples.length>5)samples.shift();
        var pct=Math.min(100,100*bytes/target), eta=0, bps=0;
        if(samples.length>=3){
          var a=samples[0], b=samples[samples.length-1], seconds=(b.time-a.time)/1000;
          if(seconds>=1&&b.bytes>a.bytes){
            bps=(b.bytes-a.bytes)/seconds;
            eta=Math.ceil(Math.max(0,target*.95-bytes)/bps);
          }
        }
        stats={bytes:bytes,target:target,pct:pct,eta:eta,measured:samples.length};
        var msg=bps?(bps*8/1e6).toFixed(1)+' Мбит/с':'Ждём данные от пиров';
        if(eta>0&&eta<=900)msg+=' · ≈ '+(eta<60?eta+' с':Math.ceil(eta/60)+' мин');
        L.Loading.setProgress(pct,msg);
        if(pct>=95)return;
      }else if(!stats&&fresh){
        L.Loading.setProgress(0,'Ждём статистику TorrServer');
      }
      await wait(850,signal);
    }
    if(signal.aborted)throw new Error('Предзагрузка отменена');
    if(!await serverReady(signal))throw failedBuffer('server');
    if(signal.aborted)throw new Error('Предзагрузка отменена');
    var end=Date.now();
    if(!stats||end-lastValid>6000)throw failedBuffer('stats',stats);
    if(end-lastProgress>=30000)throw failedBuffer('peers',stats);
    if(stats.eta>0&&end-lastProgress<=6000)throw failedBuffer('limit',stats);
    throw failedBuffer('limit-idle',stats);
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
  function nativeTorrent(L,item,movie,releaseLock) {
    if(!L.Torrent||typeof L.Torrent.start!=='function')throw new Error('В этой версии Lampa нет штатного торрент-окна');
    if(!playbackBase(true))throw new Error('В Lampa должен быть выбран TorrServer на этом телевизоре');
    if(infoHash(item.magnet)!==item.hash)throw new Error('Некорректная magnet-ссылка');
    var card=Object.assign({},movie||{}), listener=L.Listener, selected=null, timer=null, stopped=false, opened=false;
    function cleanup(){
      stopped=true;clearTimeout(timer);if(releaseLock)releaseLock();
      if(listener&&listener.remove)listener.remove('torrent_file',nativeFile);
    }
    function nativeFile(e){
      if(stopped||!e)return;
      if(e.type==='list_close'&&opened){cleanup();return;}
      if(!e.params||e.params.movie!==card)return;
      if(e.type==='list_open'){
        opened=true;
        var files=videoFiles({file_stats:e.items});
        if(files.length===1)selected=files[0].id;
        else cleanup(); // An ambiguous film remains in the stock file chooser.
      }
      if(e.type==='render'&&selected!==null&&e.element&&e.element.id===selected&&e.item&&typeof e.item.trigger==='function'){
        var row=e.item;
        setTimeout(function(){
          if(stopped)return;
          if(row[0]&&row[0].isConnected===false){cleanup();return;}
          cleanup();row.trigger('hover:enter');
        },0);
      }
    }
    if(listener&&typeof listener.follow==='function'&&typeof listener.remove==='function'){
      listener.follow('torrent_file',nativeFile);timer=setTimeout(cleanup,18000);
      if(timer&&typeof timer.unref==='function')timer.unref();
    }
    try{
      L.Torrent.start({title:item.title,Title:item.title,MagnetUri:item.magnet,Link:item.magnet,
        InfoHash:item.hash,Seeders:item.seeds,poster:card.img||''},card);
    }catch(e){cleanup();throw e;}
  }
