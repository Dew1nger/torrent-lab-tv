'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8').replace(/\r/g,'').trimEnd();
const modules = ['config','releases','network','episodes','library','journal','playback',
  'torrserver','presentation','screen','posters','sync','app','integration'];
const css = read('tv.css').replace(/\s+/g,' ');
const sky = read('landscape.svg').replace(/>\s+</g,'><');
for (const kind of ['home','public']) {
  const name = 'torrent-lab-tv-'+kind+'-3.2.0-rc.7.js';
  const content = [
    '/* Torrent Lab TV 3.2.0-rc.7 ('+kind+'). Built with node build7.cjs from src/. */',
    '(function(root){',
    "  'use strict';",
    '  var buildKind='+JSON.stringify(kind)+';',
    '  var screenCSS='+JSON.stringify(css)+';',
    '  var episodeCSS='+JSON.stringify(read('episode.css').replace(/\s+/g,' '))+';',
    '  var landscape='+JSON.stringify(sky)+';',
    ...modules.map(m=>'  // '+m+'\n'+read(m+'.js').replaceAll('@@kind@@',kind)),
    "}(typeof window==='object'?window:globalThis));",''
  ].join('\n');
  new vm.Script(content,{filename:name});
  const file=path.join(__dirname,name);
  if(process.argv.includes('--check')){
    if(fs.readFileSync(file,'utf8').replace(/\r/g,'')!==content)throw Error('Stale '+name);
  } else fs.writeFileSync(file,content);
}
