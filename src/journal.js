  function historyProfile(L){
    try{
      var permit=L.Account&&L.Account.Permit;
      if(!permit||!permit.access)return 'guest';
      var user=permit.user&&permit.user.id, profile=permit.profile&&permit.profile.id;
      var uid=user==null?'':String(user), pid=profile==null?'':String(profile);
      return /^[1-9][0-9]{0,19}$/.test(uid)&&/^(?:0|[1-9][0-9]{0,19})$/.test(pid)?uid+':'+pid:'';
    }catch(_){return '';}
  }
  function historyCard(card){
    var id=String(card&&card.id||''), source=String(card&&card.source||'tmdb').toLowerCase();
    return /^(?:tmdb|cub)$/.test(source)&&/^[1-9][0-9]{0,19}$/.test(id)?(isSeriesCard(card)?'tv_':'movie_')+id:'';
  }
  function localWatchJournal(storage,clock){
    var key='labtv_watch_journal_v1', maxAge=180*86400000, limit=240;
    var entries=[], now=clock||function(){return Date.now();};
    function positive(v){return Number.isFinite(v)&&v>0;}
    function validCard(v){return typeof v==='string'&&/^(?:tv|movie)_[1-9][0-9]{0,19}$/.test(v);}
    function validScope(v){return v==='guest'||typeof v==='string'&&/^[1-9][0-9]{0,19}:(?:0|[1-9][0-9]{0,19})$/.test(v);}
    function validMarker(v){return typeof v==='string'&&/^[0-9a-z_:-]{1,128}$/i.test(v)&&v!=='0';}
    function season(v){return v!=null&&v!==''&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=1000?Number(v):null;}
    function episode(v){var n=season(v);return n===0?null:n;}
    function valid(e,t){
      return e&&validScope(e.scope)&&validCard(e.card)&&validMarker(e.marker)&&
        positive(e.at)&&positive(e.started)&&e.started<=e.at&&e.at<=t&&e.at>=t-maxAge&&
        positive(e.seconds)&&e.seconds<=864000;
    }
    function cleanup(t){entries=entries.filter(function(e){return valid(e,t);}).sort(function(a,b){return b.at-a.at;}).slice(0,limit);}
    try{
      var raw=storage&&storage.getItem(key), loaded=raw&&raw.length<=85000&&JSON.parse(raw);
      if(Array.isArray(loaded)){entries=loaded;cleanup(now());}
    }catch(_){}
    function write(){
      try{if(storage)storage.setItem(key,JSON.stringify(entries));}catch(_){}
    }
    function remember(scope,card,row,progress,session){
      if(!session||session.scope!==scope||!validScope(scope)||!session.launched)return false;
      var cid=historyCard(card), t=now(), seconds=Number(progress&&progress.time), duration=Number(progress&&progress.duration);
      // An unplayed/cancelled launch or 100/0/0 from Android auto-completion never creates a row.
      if(!validCard(cid)||!positive(seconds)||!positive(duration)||seconds>duration+.5||seconds>864000||
        !positive(session.started)||session.started>t||t-session.started>6*60*60*1000||!validMarker(session.marker))return false;
      var r=entries.find(function(e){return e.scope===scope&&e.card===cid&&e.started===session.started&&e.marker===session.marker;});
      var isTv=cid.indexOf('tv_')===0;
      var sn=isTv&&row&&!row.ambiguous?season(row.season):null, ep=sn!==null?episode(row.episode):null;
      if(r){r.at=t;r.seconds=seconds;if(ep!==null){r.season=sn;r.episode=ep;}}
      else entries.push({scope:scope,card:cid,started:session.started,marker:session.marker,at:t,
        season:ep!==null?sn:null,episode:ep,seconds:seconds});
      cleanup(t);write();return true;
    }
    function rows(scope,card,serverRows){
      if(!validScope(scope)||!validCard(card))return [];
      var matching=entries.filter(function(e){return e.scope===scope&&e.card===card&&valid(e,now());});
      // CUB has no shared session ID. Only pair one matching server row to one
      // local session when the episode identity and the actual time window agree.
      var seen=new Set(), available=Array.isArray(serverRows)?serverRows.slice(0,1000):[];
      available.forEach(function(s){
        if(!s)return;
        var stamp=Number(s.watched_at);
        if(!positive(stamp))return;
        var sn=season(s.season), ep=episode(s.episode), best=-1, gap=Infinity;
        matching.forEach(function(e,i){
          if(seen.has(i)||stamp<e.started-15000||stamp>e.at+60000)return;
          if(card.indexOf('tv_')===0&&(e.season===null||e.episode===null||e.season!==sn||e.episode!==ep))return;
          var distance=Math.abs(stamp-e.at);
          if(distance<gap){gap=distance;best=i;}
        });
        if(best>=0)seen.add(best);
      });
      return matching.filter(function(e,i){return !seen.has(i);}).slice(0,30).map(function(e){
        return {at:e.at,season:e.season,episode:e.episode,seconds:e.seconds};
      });
    }
    return {remember:remember,rows:rows};
  }
  function installLocalWatchPanel(L,journal,clock){
    var api=L.Account&&L.Account.Api, Select=L.Select, event=Select&&Select.listener;
    if(!api||typeof api.watchHistoryCard!=='function'||!event||typeof event.follow!=='function'||
      !L.Activity||typeof L.Activity.active!=='function'||!L.Lang||typeof L.Lang.translate!=='function')return false;
    if(api.watchHistoryCard.labtvLocalPanel)return true;
    var previous=api.watchHistoryCard, requests=[], now=clock||function(){return Date.now();}, ttl=20000, blocked=new WeakSet();
    function expire(t){
      requests=requests.filter(function(q){
        if(q.until>t)return true;
        if(q.activity)blocked.add(q.activity);
        return false;
      });
    }
    function forHistoryPanel(activity){return !!activity&&activity.component==='watch_history';}
    function selectionClass(item,cls){
      var html=item&&item.html;
      return !!(html&&(typeof html.hasClass==='function'?html.hasClass(cls):html.classList&&html.classList.contains(cls)));
    }
    function panelAnchor(object){
      if(!object||object.title!==L.Lang.translate('watch_history_by_days')||object.nomark!==true||
        !Array.isArray(object.items)||!selectionClass(object.items[0],'watch-history-days__head'))return -1;
      return object.items.findIndex(function(item){return item&&item.open===true&&selectionClass(item,'watch-history-days__continue');});
    }
    function snapshot(rows){
      return Array.isArray(rows)?rows.slice(0,1000).map(function(r){
        return r?{watched_at:r.watched_at,season:r.season,episode:r.episode}:null;
      }):[];
    }
    function clockLabel(at){
      var d=new Date(at), pad=function(n){return String(n).padStart(2,'0');};
      return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()+' · '+pad(d.getHours())+':'+pad(d.getMinutes());
    }
    function playbackLabel(e,tv){
      var sec=Math.floor(e.seconds), min=Math.floor(sec/60)%60, hour=Math.floor(sec/3600);
      var pad=function(n){return String(n).padStart(2,'0');};
      var position=(hour?pad(hour)+':':'')+pad(min)+':'+pad(sec%60);
      var content=tv?(e.season!==null&&e.episode!==null?'S'+pad(e.season)+'E'+pad(e.episode):'Серия не определена'):'Фильм';
      return content+' · Позиция '+position+' · Локальная запись';
    }
    function request(id,success,error){
      var args=Array.prototype.slice.call(arguments), activity, scope, t=now(), matches=false;
      try{
        activity=L.Activity.active();scope=historyProfile(L);
        matches=/^(?:tv|movie)_[1-9][0-9]{0,19}$/.test(String(id))&&forHistoryPanel(activity)&&scope&&
          L.Account.Permit.sync&&typeof success==='function';
      }catch(_){}
      if(!matches)return previous.apply(this,args);
      expire(t);
      if(requests.length>=8||requests.some(function(q){return q.activity===activity;}))blocked.add(activity);
      if(blocked.has(activity))return previous.apply(this,args);
      var q={id:String(id),activity:activity,scope:scope,until:t+ttl,ready:false,rows:null};
      requests.push(q);
      args[1]=function(rows){
        if(q.until>now()){
          try{q.rows=snapshot(rows);q.ready=true;}catch(_){}
        }
        return success.apply(this,arguments);
      };
      args[2]=function(){
        requests=requests.filter(function(x){return x!==q;});
        if(typeof error==='function')return error.apply(this,arguments);
      };
      return previous.apply(this,args);
    }
    request.labtvLocalPanel=true;
    try{api.watchHistoryCard=request;}catch(_){return false;}
    if(api.watchHistoryCard!==request)return false;
    event.follow('preshow',function(e){
      // Only the official opt-in Select lifecycle; never look at or watch the global DOM.
      try{
        var object=e&&e.active, activity=L.Activity.active();
        if(!forHistoryPanel(activity))return;
        var anchor=panelAnchor(object);
        if(anchor<1)return;
        var t=now(), scope=historyProfile(L);
        expire(t);
        var candidates=requests.filter(function(q){return q.activity===activity;});
        // Two overlapping requests cannot be tied to a specific panel by the stock API.
        // Do not guess or display another title's history if the match is ambiguous.
        if(blocked.has(activity)||candidates.length!==1||!scope||!L.Account.Permit.sync)return;
        var q=candidates[0];
        if(!q.ready||q.scope!==scope)return;
        requests=requests.filter(function(x){return x!==q;});
        if(object.items.some(function(i){return i.labtvLocalSection===true;}))return;
        var rows=journal.rows(scope,q.id,q.rows), tv=q.id.indexOf('tv_')===0;
        if(!rows.length)return;
        var extra=rows.map(function(r){
          return {title:clockLabel(r.at),subtitle:playbackLabel(r,tv),noenter:true,labtvLocalSection:true};
        });
        object.items=object.items.slice(0,anchor+1).concat(
          [{title:'На этом ТВ · Торрент Lab TV',separator:true,labtvLocalSection:true}],extra,object.items.slice(anchor+1));
      }catch(_){}
    });
    return true;
  }
