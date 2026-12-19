const assert=require('assert');
const fs=require('fs');
const vm=require('vm');
const transform=require('./ui.cjs');
for(const name of ['home-3.2.0-rc.4','public-3.2.0-rc.4']){
  const original=fs.readFileSync(__dirname+'/torrent-lab-tv-'+name+'.js','utf8');
  const output=transform(original,name);
  new vm.Script(output);
  assert.throws(()=>transform(output,name),/anchor/);
  const match=output.match(/scrollListener=function\(\)\{[\s\S]*?\n        \};/);
  assert(match);
  let callback, scheduled=0, windows=[];
  const context={
    root:{requestAnimationFrame(fn){callback=fn;return ++scheduled;}},
    scrollFrame:null,disposed:false,pending:Array(100),
    makeWindow(i){windows.push(i);},from:0,stride:4,
    viewport:[{isConnected:true,scrollTop:200}],
    content:[{offsetHeight:402}]
  };
  vm.runInNewContext(match[0],context);
  context.scrollListener();context.scrollListener();
  assert.equal(scheduled,1);
  callback();
  assert.deepEqual(windows,[54]);
  context.scrollListener();
  context.disposed=true;
  callback();
  assert.deepEqual(windows,[54]);
  assert(output.includes('root.cancelAnimationFrame(scrollFrame)'));
  console.log(name+' passed');
}
