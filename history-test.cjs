'use strict';
const assert=require('node:assert/strict');


const path=require('node:path');

function eventBus(){
  const handlers={};
  return {follow(name,fn){handlers[name]=fn},emit(name,value){handlers[name]?.(value)}};
}
for(const kind of ['home','public']){
  const name=path.join(__dirname,'torrent-lab-tv-'+kind+'-3.2.0-rc.6.js');
  const a=require(name);
  let mem={},updates=[],confirmed=[],favorites=[];
  const storage={getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v,removeItem:k=>delete mem[k]};
  const L={
    Account:{Permit:{access:true,user:{id:1},profile:{id:0}}},
    Timeline:{update:p=>updates.push(p),link:()=>({card:'tv_42'})},
    Favorite:{add:(...args)=>favorites.push(args)},
    Player:{listener:eventBus()}
  };
  const journal=a.localWatchJournal(storage);
  const history=a.installPlaybackHistory(L,(card,item,row,progress,direct,session)=>{
    confirmed.push(progress);journal.remember(a.historyProfile(L),card,row,progress,session);
  },storage);
  const card={id:42,name:'Test',media_type:'tv'};
  const item={hash:'a'.repeat(40),title:'Test'};
  const entry={id:1,season:1,episode:2,card,torrent_hash:item.hash,timeline:{hash:'marker',profile:0,time:0,duration:100,percent:0,handler(){}}};
  history.startSeries([entry],item,card,false);
  L.Player.listener.emit('external',{data:entry});
  L.Timeline.update({hash:'marker',time:0,duration:0,percent:100});
  assert.equal(confirmed.length,0);
  L.Timeline.update({hash:'marker',time:45,duration:100,percent:45,profile:0});
  assert.equal(confirmed.length,1);
  assert.equal(favorites.length,1);
  assert.equal(journal.rows('1:0','tv_42')[0].seconds,45);
  L.Account.Permit.profile.id=1;
  L.Timeline.update({hash:'marker',time:75,duration:100,percent:75});
  assert.equal(confirmed.length,1);
  assert.equal(journal.rows('1:1','tv_42').length,0);
  L.Account.Permit.profile.id=0;
  L.Timeline.update({hash:'marker',time:0,duration:0,percent:100});
  assert.equal(confirmed.length,2);
  assert.equal(confirmed[1].time,45);
  assert.equal(confirmed[1].percent,100);
  assert.equal(updates.length,3);
  assert.equal(a.historyProfile({}),'guest');
  console.log(kind+' history PASS');
}
