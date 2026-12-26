'use strict';
const assert=require('node:assert/strict');
for(const kind of ['home','public']){
  const a=require('../torrent-lab-tv-'+kind+'-3.2.0-rc.7.js');
  const hash=n=>String(n).repeat(40);
  const title='Путешествие (2025) WEB-DL 1080p HEVC RUS';
  const entries=a.normalize([{source:'A',rows:[
    {Title:title,Hash:hash(1),Size:'1,5 ГиБ',Seed:0},
    {Title:title,Hash:hash(2),Size:'1080000000',Seed:18},
    {Title:title,Hash:hash(3),Size:'Неизвестно'},
    {Title:title,Hash:hash(4),Size:'3 GB',Seeders:64},
    {Title:'Другая дорожка [ENG + RUS Sub]',Hash:hash(5),Size:100000,Seed:75}
  ]}]);
  const bySize=a.rank(entries,{sort:'size'},Date.now());
  assert.deepEqual(bySize.map(r=>r.hash),[2,1,4,3].map(hash));
  assert.deepEqual(a.rank(entries,{sort:'seeds',onlySeeded:true},Date.now()).map(r=>r.hash),[hash(4),hash(2)]);
  assert.match(a.releaseSummary(bySize[0]).heading,/Путешествие.*2025/);
  assert.match(a.rowDetails({release:bySize[1]}),/нет сидов/);
  assert.match(a.rowDetails({release:bySize[3]}),/не указал сиды/);
  assert.equal(a.seedText(0),'0');
  assert.equal(a.seedText(11177),'11 177');
  assert.equal(a.seedText(null),'—');
  const name='Тест (1 сезон: 1-13 серии из 13) 1080p RUS WEB-DL Дубляж';
  const row=a.normalize([{source:'Пример',rows:[{Title:name,Hash:hash(7)}]}])[0];
  const short=a.releaseSummary(row);
  assert.match(short.heading,/Сезон 1.*1-13 из 13.*Дубляж/);
  assert.equal(short.source,'Пример');
  assert.ok(a.rowDetails({resumeRelease:row}).startsWith(name));
  const long='Фильм '+'.'.repeat(220)+' 1080p RUS';
  const extended=a.normalize([{source:'A',rows:[{Title:long,Hash:hash(6)}]}])[0];
  assert.equal(extended.audioState,'ru');
  assert.ok(a.rowDetails({release:extended}).includes(long));
  console.log(kind+' presentation, details, seed filter and size sort OK');
}
