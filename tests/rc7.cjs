'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const lampa = path.resolve(process.argv[2] || path.join(root, '../lampa-src'));

// Each suite owns globals (fetch, Lampa, localStorage) and its own module cache.
function run(args) {
  const result = spawnSync(process.execPath, args, {cwd:root, stdio:'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = 1;
}

for (const name of ['test6.cjs', 'history-test.cjs', 'sync-test.cjs', 'android-test.cjs']) {
  const source = fs.readFileSync(path.join(root, name), 'utf8');
  if (!source.includes('-3.2.0-rc.6.js')) throw Error('Check artifact name in ' + name);
  const code = source.replaceAll('-3.2.0-rc.6.js', '-3.2.0-rc.7.js');
  run(['--input-type=commonjs', '-e', '(function(__dirname){\n' + code + '\n})(process.cwd())', name, lampa]);
}
for (const name of ['history-fix-test.cjs', 'search-fix-test.cjs', 'presentation.cjs']) {
  run([path.join(__dirname, name), lampa]);
}
