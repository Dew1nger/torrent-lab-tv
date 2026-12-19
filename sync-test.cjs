'use strict';
const assert=require('node:assert/strict');
const delay=n=>new Promise(r=>setTimeout(r,n));
function bus(){
  const hooks={};
  return {follow:(name,fn)=>(hooks[name]??=[]).push(fn),send:(name,e)=>hooks[name]?.forEach(fn=>fn(e))};
}
function storage(){
  const mem=new Map();
  return {getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
}
async function run(kind){
  const api=require('./torrent-lab-tv-'+kind+'-3.2.0-rc.6.js');
  const hash='e'.repeat(40),item={hash,title:'Show S2'},card={id:123,name:'Show',media_type:'tv',source:'tmdb'};
  const row={file:{id:5},season:2,episode:3};
  let saved=storage(),calls=[],native=[],bookmarks=[],track=true,db=true;
  const L=global.Lampa={
    Account:{Permit:{access:true,user:{id:10},profile:{id:2}}},
    Storage:{get(k){return {torrserver_tracktimecode:track,torrserver_savedb:db,torrserver_url:'localhost:8090'}[k]}},
    Player:{listener:bus()},Listener:bus(),Favorite:{add(...args){bookmarks.push(args)}},
    Timeline:{update:p=>native.push(p),link:(c,s,e)=>({card:c.media_type==='tv'?'tv_123':'movie_123',season:s,episode:e}),
      view:(hash,meta)=>({hash,...meta,time:0,duration:0,percent:0,profile:2,handler(){}})}
  };
  global.localStorage=saved;
  delete global.torrentLabBridgeServices;
  let active=0,peak=0,fail=0;
  global.fetch=async (url,opt)=>{
    const data=JSON.parse(opt.body);calls.push(data);
    assert.ok(url.startsWith('http://127.0.0.1:8090/'));
    if(data.action==='list')return Response.json([{hash,file_index:5,timecode:137},{hash,file_index:1,timecode:0},{hash:'b'.repeat(40),file_index:3,timecode:199},{hash,file_index:4,timecode:-10}]);
    if(data.action==='add')return Response.json({hash});
    active++;peak=Math.max(active,peak);await delay(5);active--;
    if(fail>0){fail--;throw Error('offline');}
    return new Response(null,{status:200});
  };
  const blank={time:0,percent:0,updated:0,duration:0};
  assert.equal(api.resumePoint(blank,null,137).time,137);
  assert.equal(api.resumePoint({...blank,updated:5},null,137).time,0);
  assert.equal(api.resumePoint({...blank,time:24},null,137).time,24);
  assert.equal(api.resumePoint(blank,{seconds:47,duration:100},137).percent,47);
  assert.equal(api.resumePoint(blank,{seconds:99,watched:true},137).percent,100);
  assert.equal(api.playbackProgress(L,item,row.file,card,2,3,true).card,undefined);
  assert.equal(api.playbackProgress(L,item,row.file,card,2,3,false).card,'tv_123');
  assert.equal(api.continueLabel({seconds:4.7}),'Продолжить · 00:05');
  let multi=[{id:1,path:'S01E01.mkv'},{id:2,path:'S01E02E03.mkv'}];
  assert.equal(api.releaseEpisodeRows({},multi,card,'Test S01',1).rows[1].ambiguous,true);
  assert.equal(api.episodeQueue(multi,multi[0],1,1).length,1);
  L.Timeline.watchedEpisode=()=>({hash:'other',time:78,percent:78,duration:100,profile:2,updated:1000});
  let linked=api.playbackProgress(L,item,row.file,card,2,3,false);
  assert.equal(linked.time,78);assert.equal(linked.hash,hash+':5');
  assert.equal(api.playbackProgress(L,item,row.file,card,2,3,true).time,0);
  L.Timeline.watchedEpisode=()=>({hash:'other',time:78,percent:78,duration:100,profile:3,updated:1000});
  assert.equal(api.playbackProgress(L,item,row.file,card,2,3,false).time,0);
  delete L.Timeline.watchedEpisode;
  let old=api.labState(saved);
  old.remember(card,item,row,{seconds:30,percent:30});
  let s=api.playbackServices(L);
  assert.equal(s.state.lastEpisode(card,hash).seconds,30);
  L.Account.Permit.profile.id=3;assert.equal(s.state.release(card),null);
  L.Account.Permit.access=false;assert.equal(s.state.release(card),null);
  L.Account.Permit.access=true;L.Account.Permit.profile.id=2;
  assert.equal(s.state.lastEpisode(card,hash).seconds,30);
  const event=(id,ep)=>({id,season:2,episode:ep,card,torrent_hash:hash,timeline:api.playbackProgress(L,item,{id},card,2,ep)});
  const first=event(5,3),second=event(6,4);
  const started=()=>L.Player.listener.send('external',first);
  const progress=(entry,time,extra={})=>L.Timeline.update({hash:entry.timeline.hash,profile:2,time,duration:100,percent:time,...extra});
  let stop=s.history.startSeries([first,second],item,card,false);
  stop();started();progress(first,44);assert.equal(calls.length,0);
  s.history.startSeries([first,second],item,card,false);started();
  progress(first,12,{received:true});progress(first,20,{updated:1});progress(first,30,{profile:3});progress(first,120);progress(first,0);progress(second,0,{duration:0,percent:100});
  assert.equal(calls.length,0);assert.equal(bookmarks.length,0);
  progress(first,46);progress(first,56);progress(first,65);progress(second,33);
  await delay(65);
  assert.equal(peak,1);assert.equal(bookmarks.length,1);assert.equal(calls.filter(x=>x.action==='add').length,1);
  assert.equal(calls.find(x=>x.action==='add').save_to_db,true);
  assert.deepEqual(calls.filter(x=>x.action==='set').map(x=>[x.file_index,x.timecode]),[[5,46],[5,65],[6,33]]);
  assert.equal(s.state.lastEpisode(card,hash).episode,4);
  assert.equal(native.at(-1).episode,4);
  assert.equal(s.watchJournal.rows('10:2','tv_123').length,2);
  assert.deepEqual({...await s.server.load(hash)},{5:137});
  track=false;db=false;calls=[];
  progress(second,95);assert(s.state.watched(card,{season:2,episode:4,file:{id:6}}));
  progress(second,12);assert(!s.state.watched(card,{season:2,episode:4,file:{id:6}}));
  assert.equal(calls.length,0);assert.deepEqual({...await s.server.load(hash)},{});
  delete global.torrentLabBridgeServices;
  L.Player.listener=bus();L.Timeline.update=p=>native.push(p);
  s=api.playbackServices(L);progress(second,59);
  assert.equal(s.state.lastEpisode(card,hash).seconds,59);
  assert.equal(s.watchJournal.rows('10:2','tv_123').length,2);
  track=true;fail=1;progress(second,70);await delay(400);
  assert.deepEqual(calls.map(x=>x.timecode),[70,70]);
  calls=[];
  const film={id:123,media_type:'movie',title:'Film'},entry={...first,card:film,timeline:{...first.timeline,hash:'film1',card:'movie_123'}};
  s.history.expectMovie(item,film);
  L.Listener.send('torrent_file',{type:'render',params:{movie:film},element:entry});
  L.Player.listener.send('create',{data:entry});L.Player.listener.send('external',{data:entry});
  progress(entry,57);await delay(20);
  assert.equal(calls[0].file_index,5);assert.equal(calls[0].timecode,57);
  assert.equal(s.state.release(film).hash,hash);assert.equal(s.watchJournal.rows('10:2','movie_123').length,1);
  assert.equal(bookmarks.length,1);
  console.log(kind,'sync OK');
}
(async()=>{for(const kind of ['home','public'])await run(kind)})().catch(err=>{console.error(err);process.exitCode=1});
