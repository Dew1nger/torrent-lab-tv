'use strict';
// Optional integration run against a checkout of yumata/lampa-source.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../lampa-src');
const src=fs.readFileSync(path.join(root,'src/core/android.js'),'utf8').replace(/^import .*$/gm,'').replace('export default {','globalThis.bridge={');
for(const kind of ['home','public']){
 const a=require('./torrent-lab-tv-'+kind+'-3.2.0-rc.6.js');
 const hash='1'.repeat(40),item={hash,title:'Test'},card={id:25,name:'Demo',media_type:'tv'};
 let mem={},calls=[],native=[],log=[],profile=1;
 const storage={getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v,removeItem:k=>delete mem[k]};
 function launchContext(){
   let events={},L={Player:{listener:{follow:(n,f)=>events[n]=f}},Account:{Permit:{access:true,user:{id:5},get profile(){return {id:profile}}}},
     Timeline:{view:(h,meta)=>({hash:h,time:0,duration:0,percent:0,profile,handler:(...p)=>native.push(p)}),
       update:p=>native.push(p),link:(c,s,e)=>({card:'tv_25',season:s,episode:e})}};
   const ctx={Lampa:L,AndroidJS:{appVersion:()=>'v-500',openPlayer:(url,data)=>calls.push(JSON.parse(data))}};
   vm.runInNewContext(src,ctx);L.Android=ctx.bridge;
   const history=a.installPlaybackHistory(L,(c,i,r,p)=>log.push([r.file.id,p.time,p.percent]),storage);
   function play(){
     const q=[1,2].map(n=>({id:n,card,season:1,episode:n,torrent_hash:hash,url:'file'+n,
       timeline:a.resumePoint(a.playbackProgress(L,item,{id:n},card,1,n),null,n===1?137:0)}));
     history.startSeries(q,item,card,false);
     const data={...q[0],playlist:q};
     events.create({data});L.Android.openPlayer(data.url,data);events.external(data);
     return q;
   }
   return {L,play};
 }
 let {L,play}=launchContext(),q=play();
 assert.equal(calls[0].timeline.time,137);assert.equal(calls[0].playlist[0].timeline.time,137);
 assert.equal(calls[0].playlist[1].timeline.time,0);
 assert.equal(L.Timeline.view(q[0].timeline.hash).time,0);
 const notice=(id,time,duration,percent)=>({hash:hash+':'+id,time,duration,percent});
 L.Android.timeCall(notice(2,0,0,100));assert.equal(native.length,0);
 L.Android.timeCall(notice(1,150,600,25));assert.deepEqual(log,[[1,150,25]]);
 assert.equal(native.length,1);
 play();profile=2;L.Android.timeCall(notice(1,180,600,30));assert.equal(native.length,1);
 profile=1;play();
 let next=launchContext().L;
 next.Android.timeCall(notice(1,210,600,35));next.Android.timeCall(notice(1,215,600,36));
 assert.equal(native.length,2);assert.equal(native[1].card,'tv_25');assert.equal(native[1].episode,1);
 assert.deepEqual(log.at(-1),[1,210,35]);
 assert.equal(log.length,2);
 console.log(kind,'Android bridge OK');
}
