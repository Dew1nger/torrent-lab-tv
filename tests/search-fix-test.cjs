'use strict';
const assert = require('node:assert/strict');

async function check(kind) {
  const a = require('../torrent-lab-tv-' + kind + '-3.2.0-rc.7.js');
  for (const title of [
    'JAP [Сабы: RUS]', 'Субтитры на RU', 'RUS (только субтитры)', 'RUS | SUB', 'RUS • субтитры',
    'Sub: ENG RUS', 'ENG (субтитры на русском от LostFilm)', 'RUS | Аудио: оригинал', 'RU-RU',
    'ENG | Subs: RUS', 'RUS (external)', 'JAP + RUS subbed', 'JAP [RUS] [SUB]'
  ]) assert.equal(a.russianAudio(title),false,title);
  for (const title of ['Audio: RUS | Subs: ENG','RUS(int), JAP+Sub','Rus + Jap','Test_RUS_1080p','ДБ'])
    assert.equal(a.russianAudio(title),true,title);
  for (const track of [{language:'und'},{language:'ja'},{external:true,language:'ru'},{type:'subtitle',language:'ru'}])
    assert.equal(a.russianAudio('RUS',{AudioTracks:[track]}),false,JSON.stringify(track));
  assert.equal(a.russianAudio('JAP',{AudioTracks:[{type:'text',language:'ru'}]}),false);
  assert.equal(a.russianAudio('Subs: RUS',{AudioTracks:[{language:'ru',external:false}]}),true);
  for (const [title,seasons] of [
    ['1 сезон: 1-7 из 9',[1]],['2-й сезон: 1–9 серий',[2]],['Сезон 3, 1-9 серии',[3]],
    ['S02 - 12',[2]],['S02 - 01',[2]],['S02 - S05',[2,3,4,5]],['S01-03',[1,2,3]],
    ['Season 2 Episodes 1-9',[2]],['Сезоны 1, 3 и 5',[1,3,5]],['ТВ-2',[2]]
  ]) assert.deepEqual(a.releaseSeasons(title),seasons,title);
  const row = {Title:'Тест S02E03 1080p UHD BluRay RUS',Hash:'b'.repeat(40)};
  const rows = a.normalize([{source:'A',rows:[row]}]);
  assert.equal(a.rank(rows,{season:2,resolution:'1080'},Date.now()).length,1);
  assert.equal(a.rank(rows,{season:2,resolution:'4k'},Date.now()).length,0);
  assert.equal(a.tags('Тест.1920x1080.RUS').resolution,'1080p');
  assert.equal(a.tags('Тест.3840x2160.RUS').resolution,'4K');
  assert.equal(a.tags('Тест_2160p_HDR_RUS').range,'HDR');
  assert.equal(a.tags('Тест 2160p',{Height:1080}).resolution,'1080p');
  const ru = {...row, AudioTracks:['ru']}, ja = {...row, AudioTracks:['ja']};
  for (const pair of [[ru,ja],[ja,ru]]) {
    assert.equal(a.rank(a.normalize([{source:'A',rows:pair}]),{},Date.now()).length,0);
    const previous = global.fetch;
    try {
      global.fetch = async url => Response.json([pair[Number(url.includes('torznab'))]]);
      const result = await a.searchSeriesReleases(['Тест']);
      assert.equal(result.entries.length,0);
      assert.equal(result.excludedAudio,1);
      assert.equal(result.failures.length,0);
    } finally {global.fetch = previous;}
  }
  console.log(kind,'search OK');
}

(async () => {
  for (const kind of ['home','public']) await check(kind);
})().catch(error => {console.error(error);process.exitCode=1;});
