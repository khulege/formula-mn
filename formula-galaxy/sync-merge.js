/* =====================================================================
   Cleans and merges a player's progress. Used by BOTH the game (browser)
   and netlify/functions/galaxy.mjs (server), so the rules are identical.
   Progress only ever moves forward: the better result from any device wins.
   A parent's "reset this subject" (rst = time of reset) beats older progress.
   ===================================================================== */
(function(root,make){if(typeof module==="object"&&module.exports)module.exports=make();else root.GalaxySync=make();})(this,function(){
  var CODE=/^[A-Z]{3,5}-[0-9]{4}-[A-Z]{3}$/;
  function obj(v){return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}
  function num(v,max){v=Math.floor(Number(v));return v>0?Math.min(v,max):0;}
  function str(v,n){return typeof v==="string"||typeof v==="number"?String(v).slice(0,n):"";}
  function key(k){return /^[A-Za-z0-9]{1,24}$/.test(k)&&!(k in Object.prototype);}
  // Only plain text is kept. Drawings (svg) never leave the device, so a saved copy can't carry code into the page.
  function question(q){
    q=obj(q);if(q.svg||!key(str(q.topic,24))||!Array.isArray(q.opts))return null;
    var o={id:str(q.id,300),topic:str(q.topic,24),text:str(q.text,400),ans:str(q.ans,120),opts:q.opts.slice(0,6).map(function(x){return str(x,120);})};
    if(!o.id||o.opts.indexOf(o.ans)<0)return null;
    if(q.ask)o.ask=str(q.ask,200);if(q.after)o.after=str(q.after,200);
    if(q.word)o.word=true;if(q.big)o.big=true;if(q.blank)o.blank=true;if(q.flash)o.flash=num(q.flash,10000);
    return o;
  }
  function subject(s){
    s=obj(s);var o={stars:{},xp:num(s.xp,1e7),best:num(s.best,1e5),topic:{},mistakes:[],answered:num(s.answered,1e6),right:num(s.right,1e6),rst:num(s.rst,Date.now()+6e4)};
    var st=obj(s.stars),tp=obj(s.topic);
    for(var i=1;i<=30;i++){var n=num(st[i],3);if(n)o.stars[i]=n;}
    Object.keys(tp).filter(key).slice(0,30).forEach(function(k){var t=obj(tp[k]),n=num(t.n,1e6);o.topic[k]={n:n,r:Math.min(n,num(t.r,1e6))};});
    if(Array.isArray(s.mistakes))o.mistakes=s.mistakes.slice(-40).map(question).filter(Boolean);
    return o;
  }
  function clean(d){
    d=obj(d);var o={name:str(d.name,20),avatar:str(d.avatar,8),group:d.group==="pre"?"pre":"school",subjects:{}},s=obj(d.subjects);
    Object.keys(s).filter(key).slice(0,30).forEach(function(k){o.subjects[k]=subject(s[k]);});
    return o;
  }
  function mergeSubject(a,b){
    a=subject(a);b=subject(b);
    if(a.rst!==b.rst)return a.rst>b.rst?a:b;
    var newer=b.answered>a.answered?b:a,o=subject(newer),k;
    ["xp","best","answered","right"].forEach(function(f){o[f]=Math.max(a[f],b[f]);});
    for(k in a.stars)o.stars[k]=Math.max(a.stars[k],b.stars[k]||0);
    for(k in b.stars)o.stars[k]=Math.max(b.stars[k],a.stars[k]||0);
    for(k in a.topic)o.topic[k]=b.topic[k]&&b.topic[k].n>a.topic[k].n?b.topic[k]:a.topic[k];
    for(k in b.topic)if(!o.topic[k])o.topic[k]=b.topic[k];
    return o;
  }
  function merge(a,b){ // a = saved copy, b = incoming
    a=clean(a);b=clean(b);var o={name:a.name||b.name,avatar:a.avatar||b.avatar,group:a.group,subjects:a.subjects};
    Object.keys(b.subjects).forEach(function(k){o.subjects[k]=o.subjects[k]?mergeSubject(o.subjects[k],b.subjects[k]):b.subjects[k];});
    return o;
  }
  // "fox 4829 kmt" -> "FOX-4829-KMT"
  function code(t){var m=/^([A-Z]{3,5})([0-9]{4})([A-Z]{3})$/.exec(String(t||"").toUpperCase().replace(/[^A-Z0-9]/g,""));return m?m[1]+"-"+m[2]+"-"+m[3]:null;}
  return {CODE:CODE,clean:clean,subject:subject,merge:merge,mergeSubject:mergeSubject,code:code};
});
