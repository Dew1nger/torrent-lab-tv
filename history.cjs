'use strict';

module.exports=function history(s,kind){
  function edit(before,after){
    if(!s.includes(before))throw Error('History patch anchor missing: '+before.slice(0,100));
    s=s.replace(before,after);
  }
  edit("if(!permit||!permit.access)return '';","if(!permit||!permit.access)return 'guest';");
  edit("function validScope(v){return typeof v==='string'&&/^[1-9][0-9]{0,19}:(?:0|[1-9][0-9]{0,19})$/.test(v);}","function validScope(v){return v==='guest'||typeof v==='string'&&/^[1-9][0-9]{0,19}:(?:0|[1-9][0-9]{0,19})$/.test(v);}");


  edit("var s=active, m=s&&s.launched&&s.until>now()","var s=active, m=s&&s.launched&&s.scope===historyProfile(L)&&s.until>now()");
  edit("var progress=active===s&&s.until>now()?","var progress=active===s&&s.scope===historyProfile(L)&&s.until>now()?");
  edit("if(active!==s)return;","if(active!==s||s.scope!==historyProfile(L))return;");
  edit("if(entries.some(function(x){return x.hash===s.current;}))active={", "if(s.scope!==historyProfile(L)){storePending(null);return;}\n        if(entries.some(function(x){return x.hash===s.current;}))active={");
  edit("if(!Number.isFinite(time)||!Number.isFinite(duration)||duration<0)return null;","if(!Number.isFinite(time)||!Number.isFinite(duration)||duration<0||time>duration+.5)return null;");
  edit("if(p.profile!=null&&m.profile!==null&&Number(p.profile)!==m.profile)return null;","if(p.profile!=null&&m.profile!==null&&Number(p.profile)!==m.profile)return null;\n      if(!s.scope)return null;");
  edit("function launched(data){\n        if(active&&doesMatch(active,data)){", "function launched(event){\n        var data=event&&event.data||event;\n        if(active&&active.scope===historyProfile(L)&&doesMatch(active,data)){");
  edit("m.seen=true;m.time=progress.time;m.duration=progress.duration;m.percent=progress.percent;", "if(progress.ended&&m.time>0&&m.duration>0){\n        progress=Object.assign({},progress,{time:m.time,duration:m.duration});\n      }\n      m.seen=true;m.time=progress.time;m.duration=progress.duration;m.percent=progress.percent;");
  edit("return makeMarker({timeline:x},row);","var marker=makeMarker({timeline:x},row);\n          if(marker)marker.seen=x.seen===true;\n          return marker;");
  edit("if(time===0&&!ended)return null;","if(time===0&&(!ended||!m.seen))return null;");
  edit("return pct>=90&&pct<=100;", "return Number.isFinite(pct)&&pct>=90&&pct<=100;");
  return s;
};
