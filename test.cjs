const assert=require('node:assert/strict');
(async()=>{for(const v of ['home','public']){
const a=require('./torrent-lab-tv-'+v+'-3.2.0-rc.4.js'),hash='a'.repeat(40),row={Hash:hash,Title:'Тест S01E01 2160p HDR10 HEVC RUS',Seed:12};
let n=0;function test(label,cond){console.log(v,cond?'PASS':'FAIL',label);if(cond)n++;else process.exitCode=1}
let x=a.normalize([{source:'A',rows:[row,{Hash:'bad'}]},{source:'B',rows:[{...row,Seed:65}]}]);
test('merge',x.length===1&&x[0].seeds===65&&x[0].sources.length===2);
test('HDR + UHD',a.rank(x,{format:'hdr',resolution:'4k'},Date.now()).length===1);
test('1080 excludes UHD',!a.rank(x,{resolution:'1080'},Date.now()).length);
test('season',a.seasonMatch(x[0],1)&&!a.seasonMatch(x[0],2));
let files=['S01E01.mkv','S01E02.mp4','S01E04.mkv','sample.mkv','readme.txt'].map((path,i)=>({path,id:i+1,length:1e8}));
test('video only',a.videoFiles({file_stats:files}).length===3);
test('unique',a.pickEpisodeFile(files,1,1)===files[0]);
test('ambiguous',!a.pickEpisodeFile(files.concat(files),1,1));
test('gap',a.episodeQueue(files,files[0],1,1).length===2);
test('progress',!a.watchedFromTimeline({percent:89})&&a.watchedFromTimeline({percent:90})&&!a.watchedFromTimeline({percent:101}));
test('poster',!a.officialPoster('https://example.org/t/p/w300/a.jpg')&&a.officialPoster('http://image.tmdb.org/t/p/w300/a.jpg').startsWith('https:'));
let calls=0,partial=[];
global.fetch=async url=>{calls++;return url.includes('torznab')?new Response('',{status:503}):Response.json([row])};
let r=await a.searchSeriesReleases(['Тест'],{onPartial:s=>partial.push(s.pending)});
test('one offline',r.entries.length===1&&r.failures.length===1&&partial.join()==='1,0');
let ctrl=new AbortController();ctrl.abort();calls=0;
await a.searchSeriesReleases(['Тест'],{signal:ctrl.signal});test('abort before search',!calls);
test('null in file_stats',(()=>{try{return a.videoFiles({file_stats:[null,...files]}).length===3}catch{return false}})());
let j=a.localWatchJournal(null),s={scope:'1:0',marker:'abc',started:Date.now()-10000,launched:true},card={id:1,title:'T'};
test('journal reject zero',!j.remember('1:0',card,null,{time:0,duration:100},s));
test('journal isolation',j.remember('1:0',card,null,{time:20,duration:100},s)&&j.rows('1:0','movie_1').length===1&&!j.rows('1:1','movie_1').length);
let t=0,steps=0;
global.fetch=async (u,o)=>{assert.equal(JSON.parse(o.body).action,'list');steps++;return Response.json([{hash,stat:2,timestamp:1,bytes_read_useful_data:t*1000}])};
let stats=await a.observe([{hash}],new AbortController().signal,{now:()=>t,wait:async ms=>{t+=ms}});
test('speed',steps===5&&stats[hash]?.mbps===8);
let pct=0;global.fetch=async()=>Response.json({preload_size:100,preloaded_bytes:95});
await a.preloadEpisode(x[0],files[0],{Loading:{setProgress(p){pct=p}}},new AbortController().signal,{limit:500});
test('preload',pct===95);
let routes=[];
global.fetch=async url=>{routes.push(url);return Response.json(Array.from({length:450},(_,i)=>({...row,Seed:i,Hash:(i+1).toString(16).padStart(40,'0')})))};
let many=await a.searchSeriesReleases(['Проверка'],{disabled:{RuTor:true}});
test('disabled and late releases',routes.length===1&&routes[0].includes('torznab')&&many.sources.some(x=>x.disabled)&&many.entries.length===450&&a.rank(many.entries,{sort:'seeds'},Date.now())[0].seeds===449);
test('bad video IDs',!a.videoFiles({file_stats:[{...files[0],id:1.2},{...files[0],id:0},null]}).length);
let canceller=new AbortController(),delivered=0;
setTimeout(()=>canceller.abort(),0);
global.fetch=async()=>Response.json(Array.from({length:3200},(_,i)=>({...row,Seed:i})));
await a.searchSeriesReleases(['Stop'],{signal:canceller.signal,onPartial:()=>delivered++});
test('abort during batch',canceller.signal.aborted&&!delivered);

let movie=a.cardIdentity({title:'Ле-Ман',original_title:'Le Mans',release_date:'1971-06-01',media_type:'movie'});
test('exclude wrong film year',!a.normalize([{source:'A',rows:[{...row,Title:'Ford v Ferrari Le Mans 66 2019 UHD BluRay'}]}],movie).length);
test('keep correct movie year',a.normalize([{source:'A',rows:[{...row,Title:'Le Mans 1971 BluRay 1080p'}]}],movie).length===1);


for(const title of ['American.Thunder.NASCAR.to.Le.Mans.2025.1080p.WEB','Asian Le Mans Series 2019 2020 R01','Asian Le Mans Series 2019 20 Round04','Le Mans 66 (2019 ITA/ENG)','Le Mans 66 2019 ITA ENG']){
  test('year '+title,!a.normalize([{source:'A',rows:[{...row,Title:title}]}],movie).length)
}
for(const title of ['Le Mans 1971 Remastered 2019 1080p','Le Mans 1971 BluRay','Le Mans 1080p']){
  test('retain '+title,a.normalize([{source:'A',rows:[{...row,Title:title}]}],movie).length===1)
}
for(const title of ['JAP, субтитры от AniLibria','JAP + RUS subbed','RUS SubRip','JAP+SUB RUS','JAP + SUB (RUS)','RUS.SUB','JAP [RUS] [SUB]','JPN + RUS ASS','RUS+ENG SUB','JAP + RUS (субтитры)','JAP | Русские субтитры','JPN + RUS Sub','RUS(ext), JAP+Sub','ENG','Dual Audio','MULTI','[SUB: RUS]','[JAP + Sub: RUS]','RUS subtitles','JAP [Субтитры: RU]','Русский перевод субтитров','JPN (Russian Subs)','[ENG] + SUBS.RU']){
  test('no audio '+title,!a.russianAudio(title));
}
for(const title of ['[RUS(int), JAP+Sub]','[RUS(int), JAP] [полухардсаб]','ДБ (StudioBand)','ПМ (AniLibria)','[RUS + JAP]','D | StudioBand','Озвучка: русская','RUS 1080p']){
  test('dub '+title,a.russianAudio(title));
}
test('track over title',!a.russianAudio('RUS',{AudioTracks:[{language:'ja'}],Subtitles:['ru']}));
test('separate subs',!a.russianAudio('1080p',{AudioTracks:[{type:'subtitle',language:'ru'}]}));
test('strict rank',a.rank([{audioState:'unknown'},{audioState:'other'}],{language:'all'},Date.now()).length===0);
const anime=Array.from({length:12},(_,i)=>({id:i+1,path:'Show S2/Show S2 - '+String(i+1).padStart(2,'0')+' (WEBRip 1920x1080 x264 AC-3 Rus + Jap).mkv',length:1e8}));
const eps=a.releaseEpisodeRows({},anime,{number_of_seasons:1},'Show (ТВ-2) / Show 2nd Season',2);
test('anime 12 files',eps.rows.length===12&&eps.rows.every((r,i)=>r.season===2&&r.episode===i+1));
test('anime queue',a.episodeQueue(anime,anime[0],2,1,null,eps.maps[2]).length===12);
test('TV-2',a.releaseSeasons('Show (ТВ-2)').join()==='2');
test('avoid wrong season',!a.releaseEpisodeRows({},anime,{},'Show (ТВ-2)',1).rows.length);
test('bare episode',a.releaseEpisodeRows({},[{id:1,path:'Season 02/01.mkv'}],{},'Show S02',2).rows[0]?.episode===1);
test('no resolution episode',a.pickEpisodeFile([{id:1,path:'Show S2 - 1080p.mkv'}],2,1)===null);

console.log(n,'passed')
}})()
