  function officialPoster(value) {
    var m=String(value||'').trim().match(/^https?:\/\/image\.tmdb\.org\/t\/p\/(w\d{2,4}|original)\/([a-z0-9_-]+\.(?:jpe?g|png|webp))(?:[?#].*)?$/i);
    if(!m)return '';
    return 'https://image.tmdb.org/t/p/'+m[1]+'/'+m[2];
  }
  function installPosterRecovery() {
    var store=root.Lampa&&root.Lampa.Storage;
    try{if(store&&/^(true|1)$/.test(String(store.get('labtv_light',false))))return;}catch(_){}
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
      if(n.nodeType!==1||n.closest('.torrent-lab-tv-full'))return;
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
