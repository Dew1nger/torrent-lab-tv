'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');

for(const file of ['./t.js','./torrent-lab-tv-v3.js']){
  const mod=require(file);
  const scope=file=== './t.js'?'public':'home';
  const h=n=>n.toString(16).padStart(40,'0');
  const release=n=>({hash:h(n),magnet:'magnet:?xt=urn:btih:'+h(n),title:`Release ${n}`});
  const tv={source:'tmdb',media_type:'tv',id:111,name:'Show A'};
  const other={source:'tmdb',media_type:'tv',id:211,name:'Show B'};
  const film={source:'tmdb',media_type:'movie',id:111,title:'Film'};
  const row=(e,f=e)=>({season:1,episode:e,file:{id:f}});
  const key='labtv_local_state_v3';
  const v4='labtv_local_state_v4';
  function disk(old){
    const map=new Map(old?[[key,JSON.stringify(old)]]:[]);
    return {getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)};
  }
  test(scope+': history survives reboot for two shows and two releases of one show',()=>{
    const s=disk();const state=mod.labState(s);
    state.remember(tv,release(1),row(3),{seconds:125});
    state.remember(other,release(3),row(4),{seconds:50});
    state.remember(tv,release(2),row(5),{seconds:99});
    const loaded=mod.labState(s);
    assert.equal(loaded.release(tv).hash,h(2));
    assert.equal(loaded.lastEpisode(tv,h(1)).episode,3);
    assert.equal(loaded.lastEpisode(tv,h(2)).seconds,99);
    assert.equal(loaded.lastEpisode(other).episode,4);
    assert.equal(loaded.release(tv,h(1)).magnet,release(1).magnet);
    assert.deepEqual(loaded.lastEpisode(tv,h(999)),null);
  });
  test(scope+': movies and series with the same id do not share history',()=>{
    const s=disk(), state=mod.labState(s);
    state.remember(tv,release(5),row(7),{seconds:125});
    state.remember(film,release(8),{file:{id:0}},{seconds:52});
    const r=mod.labState(s);
    assert.equal(r.lastEpisode(film).seconds,52);
    assert.equal(r.release(tv).hash,h(5));
    assert.equal(r.release(film).hash,h(8));
  });
  test(scope+': same id for separate catalogs and fallback title/year are distinct',()=>{
    const state=mod.labState(disk());
    const a={title:'Cape Fear',release_date:'1991-01-01'}, b={title:'Cape Fear',release_date:'2026-01-01'};
    const c={...tv,source:'other'};
    for(const [index,card] of [a,b,tv,c].entries())state.remember(card,release(index+1));
    for(const [index,card] of [a,b,tv,c].entries())assert.equal(state.release(card).hash,h(index+1));
  });
  test(scope+': episode selection uses season and number then file for ambiguity',()=>{
    const rows=[row(2,2),row(3,10),{...row(3,9),ambiguous:true}, {...row(3,8),ambiguous:true}];
    assert.equal(mod.savedEpisodeIndex(rows,{season:1,episode:3,file:999}),1);
    assert.equal(mod.savedEpisodeIndex(rows.slice(2),{season:1,episode:3,file:8}),1);
    assert.equal(mod.savedEpisodeIndex(rows,{season:2,episode:3,file:10}),-1);
    assert.equal(mod.savedEpisodeIndex(rows,{season:null,episode:null,file:9}),2);
  });
  test(scope+': legacy preload marker is a hint, not proof of viewing',()=>{
    const old={quality:'1080',resume:{at:50,card:tv,hash:h(1),title:'old',file:3,season:1,episode:3}};
    const s=disk(old);
    const state=mod.labState(s);
    assert.equal(state.getQuality(),'1080');
    assert.equal(state.lastEpisode(tv),null);
    assert.equal(state.openedBefore(tv),h(1));
    assert.equal(s.getItem(key),JSON.stringify(old));
    assert.ok(s.getItem(v4));
    assert.equal(mod.labState(s).openedBefore(tv),h(1));
  });
  test(scope+': opening history does not update it; invalid identifiers ignored',()=>{
    const s=disk(), state=mod.labState(s);
    state.remember(tv,release(1),row(2),{percent:92,seconds:150});
    const before=s.getItem(v4);
    state.release(tv);
    state.lastEpisode(tv);
    state.remember(tv,{hash:'invalid'},row(3));
    assert.equal(s.getItem(v4),before);
    assert.equal(mod.labState(s).episode(tv,h(1),row(2)).watched,true);
  });
  test(scope+': Russian subtitles alone are not Russian audio',()=>{
    assert.equal(mod.russianAudio('Title | Audio: ENG | Subs: RUS'),false);
    assert.equal(mod.russianAudio('Title | Audio: RUS | Subs: ENG'),true);
    assert.equal(mod.russianAudio('Title / WEB-DL 1080p / LostFilm'),true);
    assert.equal(mod.russianAudio('Фильм | Субтитры: русские'),false);
  });
  test(scope+': rank includes a strong match beyond initial 100 source rows',()=>{
    const rows=Array.from({length:101},(_,i)=>({Hash:h(i+1),Title:i===100?'Best 2160p':'Common 1080p',Seed:i===100?999:1}));
    const matches=mod.normalize([{source:'test',rows}]);
    assert.equal(matches.length,101);
    assert.equal(matches[0].title,'Best 2160p');
  });
}

for(const file of ['./t.js','./torrent-lab-tv-v3.js']){
  const {installPlaybackHistory,labState}=require(file);
  const a={hash:'a'.repeat(40),title:'Known release'};
  const card={source:'tmdb',media_type:'tv',id:10};
  const film={source:'tmdb',media_type:'movie',id:20};
  function bridge(){
    let event,current;
    const favorite=[], updates=[], calls=[];
    const state=labState({getItem:()=>current,setItem:(_,s)=>current=s});
    const api=installPlaybackHistory({
      Listener:{follow(name,cb){assert.equal(name,'torrent_file');event=cb;}},
      Favorite:{add(...args){favorite.push(args);}},
    },(movie,item,row,p)=>{updates.push({movie,item,row,p});state.remember(movie,item,row,{seconds:p.time,percent:p.percent});});
    const timeline=h=>({hash:h,handler(...args){calls.push(args);return 'native';}});
    return {api,state,favorite,updates,calls,timeline,emit:e=>event(e)};
  }
  test(file+': empty player event or cancelled preload does not record; next real episode does',()=>{
    const s=bridge();
    const e1={timeline:s.timeline('one')}, e2={timeline:s.timeline('two')};
    for(const [i,e] of [e1,e2].entries())s.api.track(e,{card,item:a,row:{file:{id:i+1},season:1,episode:i+1}});
    assert.equal(e1.timeline.handler(0,0,100),'native');
    assert.equal(s.state.release(card),null);
    assert.deepEqual(s.favorite,[]);
    e2.timeline.handler(12,12,100);
    assert.equal(s.state.lastEpisode(card).episode,2);
    assert.deepEqual(s.favorite,[['history',card,100]]);
    e2.timeline.handler(13,13,100);
    e2.timeline.handler(90,90,100);
    assert.equal(s.favorite.length,1);
    assert.equal(s.updates.length,2);
    assert.equal(s.state.lastEpisode(card).watched,true);
    assert.equal(s.calls.length,4);
  });
  test(file+': closing without new playback does not copy cached timeline position to history',()=>{
    const s=bridge(), selected={timeline:{...s.timeline('cached'),time:120}};
    s.api.track(selected,{card,item:a,row:{file:{id:3},season:1,episode:3}});
    assert.equal(selected.timeline.handler(20,120,600),'native');
    assert.equal(s.state.release(card),null);
    selected.timeline.handler(21,126,600);
    assert.equal(s.state.lastEpisode(card).seconds,126);
  });
  test(file+': native movie event tracks only matching movie and torrent',()=>{
    const s=bridge(), selected={id:0,torrent_hash:a.hash,timeline:s.timeline('exact')};
    s.api.expectMovie(a,film);
    s.emit({type:'render',params:{movie:{...film,id:99}},element:selected});
    selected.timeline.handler(5,20,400);
    assert.equal(s.state.release(film),null);
    s.emit({type:'render',params:{movie:film},element:selected});
    s.emit({type:'list_close'});
    selected.timeline.handler(5,20,400);
    assert.equal(s.state.lastEpisode(film).file,0);
    assert.deepEqual(s.favorite,[]); // the stock film path owns this bookmark
  });
  test(file+': ambiguous movie timeline preserves release but does not guess exact file',()=>{
    const s=bridge();
    s.api.expectMovie(a,film);
    const files=[1,2].map(id=>({id,torrent_hash:a.hash,timeline:s.timeline('same-title')}));
    files.forEach(element=>s.emit({type:'render',params:{movie:film},element}));
    files[1].timeline.handler(null,20,400);
    assert.equal(s.state.release(film).hash,a.hash);
    assert.equal(s.state.lastEpisode(film),null);
    assert.equal(s.updates[0].p.percent,5);
  });
}

for(const file of ['./t.js','./torrent-lab-tv-v3.js']){
  test(file+': title-only TV card links to native series progress without changing the catalog card',()=>{
    const {playbackProgress}=require(file);
    const card={id:123,media_type:'tv',title:'Example series'};
    const L={Timeline:{
      link(m,season,episode){return {card:(m.original_name?'tv_':'movie_')+m.id,season,episode};},
      view(hash,meta){return {hash,meta};}
    }};
    const item={hash:'c'.repeat(40)};
    assert.deepEqual(playbackProgress(L,item,{id:5},card,1,6),{hash:item.hash+':5',meta:{card:'tv_123',season:1,episode:6}});
    assert.equal(card.original_name,undefined);
  });
}
