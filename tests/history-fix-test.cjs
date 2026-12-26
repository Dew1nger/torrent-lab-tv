'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = process.argv[2] || path.resolve(__dirname, '../../lampa-src');
const android = fs.readFileSync(path.join(root, 'src/core/android.js'), 'utf8')
  .replace(/^import .*$/gm, '').replace('export default {', 'globalThis.bridge={');

for (const kind of ['home', 'public']) {
  const api = require('../torrent-lab-tv-' + kind + '-3.2.0-rc.7.js');
  const item = {hash:'a'.repeat(40)}, card = {id:25,name:'Demo',media_type:'tv'};
  const memory = new Map(), native = [], confirmed = [];
  const storage = {getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
  const notice = (id,time) => ({hash:item.hash+':'+id,time,duration:600,percent:time/6});
  let updated = 0;
  function reload() {
    const events = {};
    const L = {
      Player:{listener:{follow:(n,f)=>events[n]=f}},
      Account:{Permit:{access:true,user:{id:5},profile:{id:1}}},
      Timeline:{
        view:hash=>({hash,profile:1,time:0,duration:0,percent:0,updated,handler:(...p)=>native.push(p)}),
        update:p=>native.push(p),link:(c,s,e)=>({card:'tv_25',season:s,episode:e})
      }
    };
    const ctx = {Lampa:L,AndroidJS:{appVersion:()=>'v-500',openPlayer(){}}};
    vm.runInNewContext(android, ctx);
    L.Android = ctx.bridge;
    const history = api.installPlaybackHistory(L,(c,i,r,p)=>confirmed.push([r.file.id,p.time]),storage);
    function play() {
      const playlist = [1,2].map(id=>({id,season:1,episode:id,card,torrent_hash:item.hash,url:'file'+id,
        timeline:api.resumePoint(api.playbackProgress(L,item,{id},card,1,id),null,120)}));
      const cancel = history.startSeries(playlist,item,card,false);
      const data = {...playlist[0],playlist};
      events.create({data});
      L.Android.openPlayer(data.url,data);
      events.external(data);
      return cancel;
    }
    return {play,send:L.Android.timeCall,L};
  }
  const live = reload();
  live.play();
  live.send(notice(1,120));
  assert.equal(native.length,0);
  reload().send(notice(1,122));
  assert.equal(native.length,0);
  const cancel = live.play();
  cancel();
  live.send(notice(1,135));
  assert.equal(native.length,0);
  live.play();
  live.send(notice(1,150));
  reload().send(notice(1,160));
  assert.deepEqual(confirmed,[[1,150]]);
  live.play();
  reload().send(notice(1,170));
  reload().send(notice(1,180));
  reload().send(notice(2,35));
  assert.deepEqual(confirmed,[[1,150],[1,170],[2,35]]);
  assert.equal(native.length,3);
  assert.equal(native[2].episode,2);
  live.play();
  reload().send(notice(1,0));
  reload().send(notice(1,190));
  assert.equal(native.length,3);
  live.play();
  updated=Date.now()+1000;
  reload().send(notice(1,210));
  assert.equal(native.length,3);
  updated=0;
  live.play();
  live.L.Account.Permit.profile.id=2;
  live.send(notice(1,230));
  reload().send(notice(1,235));
  assert.equal(native.length,3);
  assert.equal(confirmed.length,3);
  console.log(kind,'cancel, live return and WebView restarts OK');
}
