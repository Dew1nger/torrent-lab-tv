module.exports = function(s, kind) {
  function edit(a,b) {
    if(s.includes('\r\n')){a=a.replace(/\n/g,'\r\n');b=b.replace(/\n/g,'\r\n');}
    if (s.split(a).length !== 2) throw Error('UI anchor missing or ambiguous: '+a.slice(0,70));
    s=s.replace(a,()=>b);
  }
  edit("var moved=false, painted=null, focusing=false,", "var scrollFrame=null, moved=false, painted=null, focusing=false,");
  edit(`        scrollListener=function(){
          if(!pending.length)return;
          var v=viewport[0], rowHeight=content[0].offsetHeight/(pending.length+.5/stride);
          if(!rowHeight)return;
          var index=Math.floor(v.scrollTop/rowHeight);
          if(index>=from+12||index<from)makeWindow(index+5);
          if(last>=toolCount&&items[last])repaint(last);
        };`,`        scrollListener=function(){
          if(scrollFrame!==null||disposed)return;
          scrollFrame=root.requestAnimationFrame(function(){
            scrollFrame=null;
            if(disposed||!pending.length||!makeWindow||!viewport[0].isConnected)return;
            var v=viewport[0], rowHeight=content[0].offsetHeight/(pending.length+.5/stride);
            if(!rowHeight)return;
            var index=Math.floor(v.scrollTop/rowHeight);
            if(index>=from+12||index<from)makeWindow(index+5);
          });
        };`);
  edit("this.destroy=function(){disposed=true;started=false;Screen.dead=true;queuedDraw=null;",
       "this.destroy=function(){disposed=true;started=false;if(scrollFrame!==null){root.cancelAnimationFrame(scrollFrame);scrollFrame=null;}Screen.dead=true;queuedDraw=null;");
  return s;
};
