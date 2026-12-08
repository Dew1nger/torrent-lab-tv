const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const source=fs.readFileSync(process.env.LAB_SOURCE||'t.js','utf8');
function slice(start,end){
  const a=source.indexOf(start), b=source.indexOf(end,a);
  assert(a>=0&&b>a);
  return source.slice(a,b);
}
function make(visibilityObserver=true) {
  let menu, observer, hidden=false;
  class Observer{
    constructor(cb){this.cb=cb;this.targets=new Set();observer=this;}
    observe(i){this.targets.add(i);}
    unobserve(i){this.targets.delete(i);}
    disconnect(){this.targets.clear();hidden=true;}
    enter(i){this.cb([{isIntersecting:true,target:i}],this);}
  }
  const root=visibilityObserver?{IntersectionObserver:Observer}:{};
  const context={root, L:{Select:{show(o){menu=o;}},Controller:{toggle(){}}}, escape:s=>s, setTimeout:(f)=>f()};
  vm.runInNewContext(slice('  function episodeArt','  function episodeQueue')+
    slice('  function officialPoster','  function installPosterRecovery')+
    slice('    var closeArtView','    var batch=null, memo='),
    context);
  return {context,get menu(){return menu;},get observer(){return observer;},get hidden(){return hidden;}};
}
function draw(entry){
  const img={src:entry.thumbnail,style:{},isConnected:true};
  const label={textContent:entry.title,isConnected:true};
  const row={find(s){return [s.endsWith(' img')?img:label];}};
  entry.onDraw(row);
  return {img,label};
}
const poster='https://image.tmdb.org/t/p/w185/poster.jpg';
const still='https://image.tmdb.org/t/p/w300/scene.jpg';

test('allowlisted artwork normalized to HTTPS and right-sized; foreign hosts rejected',()=>{
  const {context:{episodeArt}}=make();
  let art=episodeArt({still_path:'http://image.tmdb.org/t/p/original/scene.jpg?example=1'},{img:'/poster.jpg'});
  assert.equal(art.url,still);
  assert.equal(art.fallback,poster);
  assert.equal(episodeArt({img:'https://image.tmdb.org.evil.invalid/t/p/original/scene.jpg'},{img:'/poster.jpg'}).url,poster);
});
test('late metadata updates the existing row without reopening the menu and does not request offscreen art',()=>{
  const face=make();
  const a={t:'S01E01',art:{url:'',fallback:''},selected:true};
  face.context.show('Episodes',[a],null,true);
  const oldMenu=face.menu;
  const {img,label}=draw(oldMenu.items[0]);
  assert.match(img.src,/^data:image\/svg/);
  a.t='S01E01 · Late data';a.art={url:still,fallback:poster};
  a.refresh();
  assert.equal(label.textContent,a.t);
  assert.match(img.src,/^data:image\/svg/);
  face.observer.enter(img);
  assert.equal(img.src,still);
  assert.equal(face.menu,oldMenu);
  assert.equal(oldMenu.items[0].selected,true);
});
test('damaged frame falls back to poster and then local placeholder without hiding the row',()=>{
  const face=make(false);
  const a={t:'S01E01',art:{url:still,fallback:poster}};
  face.context.show('Episodes',[a],null,true);
  const {img}=draw(face.menu.items[0]);
  assert.equal(img.loading,'lazy');
  assert.equal(img.src,still);
  img.onerror();
  assert.equal(img.src,poster);
  img.onerror();
  assert.match(img.src,/^data:image\/svg/);
  assert.equal(img.onerror,null);
  assert.notEqual(img.style.visibility,'hidden');
});
test('late callbacks cannot change a different menu after backing out',()=>{
  const face=make();
  const a={t:'S01E01',art:{url:still,fallback:poster}};
  face.context.show('Episodes',[a],()=>{},true);
  const {img,label}=draw(face.menu.items[0]);
  face.menu.onBack();
  assert(face.hidden);
  a.t='Wrong time';a.art={url:poster,fallback:''};
  a.refresh();
  face.observer.enter(img);
  assert.equal(label.textContent,'S01E01');
  assert.match(img.src,/^data:image\/svg/);
});
