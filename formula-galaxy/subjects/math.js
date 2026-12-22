/* =====================================================================
   SUBJECT: Математик (2-р анги орчим)
   Questions are generated fresh each time by GEN[topic](difficulty).
   ===================================================================== */
(function(){
const TOPICS={
 order:{name:"Үйлдлийн дараалал",icon:"🧮",tip:"Эхлээд <b>хаалт ( )</b>, дараа нь <b>× ба :</b>, хамгийн сүүлд <b>+ ба –</b> зүүнээс баруун тийш."},
 units:{name:"Нэгж хувиргалт",icon:"📏",tip:"<b>1м = 10дм = 100см</b>, <b>1дм = 10см</b>, <b>1см = 10мм</b>. Том нэгжээс бага нэгж рүү бол үржүүлнэ."},
 perim:{name:"Периметр",icon:"📐",tip:"Периметр = <b>бүх талын нийлбэр</b>. Тэгш өнцөгт: (урт + өргөн) × 2. Квадрат: тал × 4."},
 eq:{name:"Тэгшитгэл",icon:"🔎",tip:"Эхлээд баруун талыг бод. <b>x – a = b</b> бол x = b + a. <b>x + a = b</b> бол x = b – a."},
 word:{name:"Бодлого",icon:"📖",tip:"Асуултыг сайн уншаарай: <b>нийт</b> гэвэл бүгдийг нэм. “түүнээс … бага” гэвэл эхлээд хоёрдахийг ол, дараа нь нэм."},
 named:{name:"Нэртэй тоо",icon:"🧷",tip:"Ижил нэгжийг хооронд нь нэм/хас: <b>мм-ийг мм-тэй, см-ийг см-тэй</b>. 10мм = 1см, 10дм = 1м."},
 mult:{name:"Үржих, хуваах",icon:"✖️",tip:"Үржүүлэх хүснэгтээ санаарай. Хуваах нь үржүүлэхийн эсрэг: 56 : 7 = 8, учир нь 8 × 7 = 56."}
};
const TK=Object.keys(TOPICS);
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pickOne=a=>a[Math.floor(Math.random()*a.length)];

// make 4 unique options from correct + candidate wrongs (numbers or strings)
function opts(correct,wrongs,near){
  const out=[String(correct)];
  for(const w of wrongs){ const s=String(w); if(!out.includes(s)&&!(typeof w==="number"&&w<0)) out.push(s); if(out.length===4) break; }
  let k=1;
  while(out.length<4){ const v=near?near(k):(typeof correct==="number"?correct+(k%2?k:-k)*(r(1,2)):correct+k); const s=String(v); if(!out.includes(s)&&!(typeof v==="number"&&v<0)) out.push(s); k++; }
  return out;
}

/* ---------- GENERATORS (d = 1,2,3) ---------- */
const GEN={
 order(d){
  const t=d===1?pickOne([0,1]):pickOne([0,1,2,3]);
  if(t===0){ // a - b + (c - d)
    const a=r(40,95),b=r(10,a-10),c=d===1?r(30,70):100,dd=r(10,c-10), ans=a-b+(c-dd);
    return {text:`${a} – ${b} + ( ${c} – ${dd} )`,ans,opts:opts(ans,[a-b+c-dd+2*dd>0?a-b+c+dd:ans+10,ans+10,ans-10,a+b+(c-dd)])};
  }
  if(t===1){ // a:b + c×d
    const b=r(2,9),q=r(2,9),c=r(2,9),dd=r(2,d===1?5:9),a=b*q,ans=q+c*dd;
    return {text:`${a} : ${b} + ${c} × ${dd}`,ans,opts:opts(ans,[(q+c)*dd,ans+c,ans-dd,q*c+dd])};
  }
  if(t===2){ // a×b – c:d
    const a=r(3,9),b=r(4,9),dd=r(2,9),q=r(1,Math.min(9,a*b-1)),c=dd*q,ans=a*b-q;
    return {text:`${a} × ${b} – ${c} : ${dd}`,ans,opts:opts(ans,[Math.floor((a*b-c)/dd),ans+q*2,ans-1,a*b-c])};
  }
  // (a + b) × c  or a + b × c
  const a=r(2,20),b=r(2,9),c=r(2,9);
  if(Math.random()<.5){const ans=(a+b)*c;return {text:`( ${a} + ${b} ) × ${c}`,ans,opts:opts(ans,[a+b*c,ans+c,ans-c])};}
  const ans=a+b*c; return {text:`${a} + ${b} × ${c}`,ans,opts:opts(ans,[(a+b)*c,ans+b,ans-c])};
 },
 units(d){
  let text,ans,w;
  const t=d===1?r(0,2):d===2?r(3,6):r(5,8);
  if(t===0){const x=r(2,9);text=`${x}м = ? дм`;ans=x*10;w=[x*100,x,x+10];}
  else if(t===1){const x=r(2,9);text=`${x}дм = ? см`;ans=x*10;w=[x*100,x,x+10];}
  else if(t===2){const x=r(2,9);text=`${x}см = ? мм`;ans=x*10;w=[x*100,x,x+10];}
  else if(t===3){const x=r(1,9),y=r(1,9);text=`${x}м ${y}дм = ? дм`;ans=x*10+y;w=[x+y,x*100+y,y*10+x];}
  else if(t===4){const x=r(1,9),y=r(1,9);text=`${x}дм ${y}см = ? см`;ans=x*10+y;w=[x+y,x*100+y,y*10+x];}
  else if(t===5){const x=r(1,9);text=`${x}м = ? см`;ans=x*100;w=[x*10,x*1000,x];}
  else if(t===6){const x=r(1,9),y=r(1,9);text=`${x}см ${y}мм = ? мм`;ans=x*10+y;w=[x+y,x*100+y,y*10+x];}
  else if(t===7){const x=r(1,9),y=r(1,9);text=`${x}м ${y}дм = ? см`;ans=x*100+y*10;w=[x*10+y,x*100+y,x*1000+y*10];}
  else {const x=r(1,9),y=r(1,9),n=x*10+y;text=`${n} дм = ?`;ans=`${x}м ${y}дм`;w=[`${y}м ${x}дм`,`${n}м`,`${x}м ${y}см`];
    return {text,ans,opts:opts(ans,w)};}
  return {text,ans,opts:opts(ans,w)};
 },
 perim(d){
  const t=d===1?r(0,1):d===2?r(0,2):r(0,4);
  if(t===0){const a=r(2,9),b=r(1,a-1>0?a-1:1)||1,ans=2*(a+b);return {ask:"Тэгш өнцөгтийн периметр хэд вэ?",svg:svgRect(a,b),text:"P = ? см",ans,opts:opts(ans,[a+b,a*b,a*2+b])};}
  if(t===1){const a=r(2,9),ans=4*a;return {ask:"Квадратын периметр хэд вэ? (бүх тал тэнцүү)",svg:svgRect(a,a),text:"P = ? см",ans,opts:opts(ans,[2*a,a*a,3*a])};}
  if(t===2){const a=r(2,9),b=r(2,9),c=r(Math.max(2,Math.abs(a-b)+1),Math.min(12,a+b-1)),ans=a+b+c;return {ask:"Гурвалжны периметр хэд вэ?",svg:svgTri(a,b,c),text:"P = ? см",ans,opts:opts(ans,[a+b,ans+a,ans-1])};}
  if(t===3){const a=r(2,9),p=4*a;return {ask:`Квадратын периметр ${p} см. Нэг тал нь хэд вэ?`,svg:svgRect(null,null,true),text:"тал = ? см",ans:a,opts:opts(a,[p/2,p-4,a+2])};}
  const a=r(4,9),b=r(1,a-1),p=2*(a+b);return {ask:`Тэгш өнцөгтийн периметр ${p} см, урт нь ${a} см. Өргөн нь хэд вэ?`,svg:svgRect(a,null),text:"өргөн = ? см",ans:b,opts:opts(b,[p-a,p/2,b+2])};
 },
 eq(d){
  const plus=Math.random()<.5;
  let rhsText,rhs;
  if(d===1){rhs=r(20,90);rhsText=String(rhs);}
  else{ if(Math.random()<.5){const a=r(3,9),b=r(3,9);rhs=a*b;rhsText=`${a} × ${b}`;} else {const b=r(2,9),q=r(5,9);rhs=q;rhsText=`${b*q} : ${b}`;} }
  if(plus){ const a=r(2,Math.max(2,rhs-1)); if(a>=rhs) return GEN.eq(d); const ans=rhs-a; return {ask:"x-ийг ол.",text:`x + ${a} = ${rhsText}`,ans,opts:opts(ans,[rhs+a,ans+1,ans-1])}; }
  const a=r(5,30),ans=rhs+a; return {ask:"x-ийг ол.",text:`x – ${a} = ${rhsText}`,ans,opts:opts(ans,[Math.abs(rhs-a),ans+10,ans-1])};
 },
 word(d){
  const t=d===1?r(0,1):d===2?r(1,3):r(2,4);
  if(t===0){const a=r(20,60),b=r(5,a-5),ans=a-b;const it=pickOne([["Сагсанд","алим","Ээж","алимыг авав"],["Тавиурт","ном","Багш","номыг авав"]]);
    return {ask:"Бодлого",word:true,text:`${it[0]} ${a} ${it[1]} байв. ${it[2]} ${b} ${it[3]}. Хэдэн ${it[1]} үлдсэн бэ?`,ans,opts:opts(ans,[a+b,ans+10,ans-1])};}
  if(t===1){const a=r(15,50),b=r(5,30),ans=a+b;return {ask:"Бодлого",word:true,text:`Болд ${a} марк цуглуулсан. Дүү нь ${b} марк цуглуулсан. Хоёулаа нийт хэдэн марк цуглуулсан бэ?`,ans,opts:opts(ans,[a-b>0?a-b:ans+5,ans+10,ans-1])};}
  if(t===2){const a=r(35,90),b=r(10,a-10),sec=a-b,ans=a+sec;const it=pickOne([["Хүү эхний өдөр","м зам засав","метрээр богино зам засав","метр"],["Охин эхний өдөр","хуудас ном уншив","хуудсаар бага уншив","хуудас"]]);
    return {ask:"Бодлого",word:true,text:`${it[0]} ${a} ${it[1]}. Хоёрдахь өдөр түүнээс ${b} ${it[2]}. Нийт хэдэн ${it[3]} болсон бэ?`,ans,opts:opts(ans,[sec,a+b,a+a])};}
  if(t===3){const a=r(20,60),b=r(5,25),sec=a+b,ans=a+sec;return {ask:"Бодлого",word:true,text:`Эхний хайрцагт ${a} чихэр байв. Хоёрдахь хайрцагт түүнээс ${b} ширхэгээр олон чихэр байв. Хоёр хайрцагт нийт хэдэн чихэр байсан бэ?`,ans,opts:opts(ans,[sec,a+b,a-b+a])};}
  const rows=r(3,9),each=r(3,9),extra=r(5,20),ans=rows*each+extra;
  return {ask:"Бодлого",word:true,text:`Хүүхдүүд ${rows} эгнээ мод суулгав. Эгнээ тус бүрд ${each} мод суулгасан. Цаана нь бас ${extra} мод байв. Нийт хэдэн мод байна?`,ans,opts:opts(ans,[rows*each,rows+each+extra,ans+each])};
 },
 named(d){
  const t=d===1?r(0,1):d===2?r(1,3):r(2,4);
  if(t===0){const x=r(1,9),y=r(1,9),ans=x*10+y;return {ask:"Нийлбэрийг см-ээр ол.",text:`${x}дм + ${y}см`,ans:ans+" см",opts:opts(ans+" см",[(x+y)+" см",(x*100+y)+" см",(y*10+x)+" см"])};}
  if(t===1){const x=r(1,8),y=r(1,8),z=r(1,9-y),ans=`${x}см ${y+z}мм`;return {ask:"Нийлбэрийг ол.",text:`${x}см ${y}мм + ${z}мм`,ans,opts:opts(ans,[`${x+z}см ${y}мм`,`${x}см ${y}мм`,`${x+1}см ${y+z}мм`])};}
  if(t===2){const a=r(3,9),b=r(2,9),c=r(1,a-1),e=r(1,b),ans=`${a-c}см ${b-e}мм`;return {ask:"Ялгаврыг ол.",text:`${a}см ${b}мм – ${c}см ${e}мм`,ans,opts:opts(ans,[`${a-c}см ${b+e}мм`,`${a+c}см ${b-e}мм`,`${b-e}см ${a-c}мм`])};}
  if(t===3){const x=r(1,4),y=r(1,9),z=10-y,ans=`${x+1}м`;return {ask:"Нийлбэрийг ол.",text:`${x}м ${y}дм + ${z}дм`,ans,opts:opts(ans,[`${x}м 10дм`,`${x}м ${y+z}см`,`${x+2}м`])};}
  const x=r(2,9),y=r(1,9),z=r(1,x-1>0?x-1:1),ans=`${x-z}м ${y}дм`;return {ask:"Ялгаврыг ол.",text:`${x}м ${y}дм – ${z}м`,ans,opts:opts(ans,[`${x}м ${y-1>0?y-1:y+1}дм`,`${x+z}м ${y}дм`,`${x-z}м`])};
 },
 mult(d){
  const hi=d===1?5:9,lo=d===1?2:3,a=r(lo,hi),b=r(2,hi);
  const t=d===1?0:d===2?r(0,1):r(0,2);
  if(t===0){const ans=a*b;return {text:`${a} × ${b}`,ans,opts:opts(ans,[a+b,ans+a,ans-b])};}
  if(t===1){const p=a*b;return {text:`${p} : ${a}`,ans:b,opts:opts(b,[b+1,b-1,a])};}
  const p=a*b;return {text:`? × ${a} = ${p}`,ans:b,opts:opts(b,[p-a,b+1,b-1])};
 }
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function svgRect(a,b,hideAll){
  const W=a&&b?Math.max(a,b):5,sc=170/Math.max(W,4),w=(a||5)*sc,h=Math.max(55,(b||(a?Math.max(1,Math.round(a/2)):5))*sc);
  return `<svg class="qsvg" width="${w+90}" height="${Math.min(h,200)+60}" viewBox="0 0 ${w+90} ${Math.min(h,200)+60}"><rect x="60" y="30" width="${w}" height="${Math.min(h,200)}" rx="4" fill="#e8734a"/>`+
   (hideAll?"":`<text x="${60+w/2}" y="22" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">${a?a+" см":"?"}</text><text x="52" y="${30+Math.min(h,200)/2+7}" fill="#fff" font-size="20" font-weight="700" text-anchor="end">${b?b+" см":"?"}</text>`)+`</svg>`;
}
function svgTri(a,b,c){
  return `<svg class="qsvg" width="300" height="210" viewBox="0 0 300 210"><polygon points="60,170 240,170 150,25" fill="#4a7fc1"/>
  <text x="85" y="95" fill="#fff" font-size="20" font-weight="700" text-anchor="end">${a} см</text>
  <text x="215" y="95" fill="#fff" font-size="20" font-weight="700">${b} см</text>
  <text x="150" y="200" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">${c} см</text></svg>`;
}


const PLAN=[["mult","order"],["units","mult"],["order","eq"],["perim","units"],["ALL"],
 ["named","word"],["order","perim"],["eq","units"],["word","mult"],["ALL"],
 ["order","named"],["units","perim"],["eq","word"],["mult","named"],["ALL"],
 ["order","word"],["perim","eq"],["units","named"],["word","order"],["ALL"],
 ["eq","perim"],["named","units"],["order","mult"],["word","perim"],["ALL"],
 ["order","eq"],["units","word"],["named","perim"],["word","order"],["ALL"]];
GALAXY.addSubject({
  id:"math", name:"Математик", subtitle:"Тоо, хэмжээ, бодлого", icon:"🧮", lang:"mn",
  colors:["#66d9e8","#1098ad","#0b5d6b"],
  topics:TOPICS, plan:PLAN,
  make(topic,d){ const q=GEN[topic](d); return Object.assign(q,{id:topic+"|"+q.text}); }
});
})();
