/* =====================================================================
   SUBJECT: Сургуульд бэлтгэл (5–6 насныханд)
   Picture-first questions for a child who is just starting to read.
   gentle:true → a wrong tap only wiggles; she tries again, never fails a level.
   ===================================================================== */
(function(){
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function numOpts(ans,lo,hi,n){const o=new Set([ans]);let g=0;while(o.size<n&&g++<50){const v=ans+pick([-2,-1,1,2,3]);if(v>=lo&&v<=hi)o.add(v);}let v=lo;while(o.size<n){o.add(v++);}return [...o];}
const THINGS=["🍓","⭐","💎","👑","🎀","🌸","🧁","🎈","🦋","🍭","🐱","🍎"];

const TOPICS={
 count:{name:"Тоолох",icon:"🔢",tip:"Нэг нэгээр нь хуруугаараа зааж тоолоорой: 1, 2, 3…"},
 add:{name:"Нэмэх, хасах",icon:"➕",tip:"<b>Нэмэх</b> = нийлүүлээд тоол. <b>Хасах</b> = авч хаяад үлдсэнийг тоол."},
 compare:{name:"Их, бага",icon:"⚖️",tip:"Аль нь олон байна? Тоог 1, 2, 3… гэж тоолоход хойно нь гардаг нь их."},
 mnLetter:{name:"Монгол үсэг",icon:"🅰️",tip:"Үгийг чангаар хэлээд эхний авиаг сонс: <b>М</b>орь, <b>Н</b>ар."},
 enLetter:{name:"English letters",icon:"🔤",tip:"Say the word out loud and listen to the first sound: <b>A</b>pple, <b>B</b>all."},
 shape:{name:"Хэлбэр, өнгө",icon:"🔷",tip:"Дугуй 🔵 булангүй. Гурвалжин 🔺 3 булантай. Дөрвөлжин 🟥 4 булантай."},
 pattern:{name:"Дараалал",icon:"🔁",tip:"Юу давтагдаж байгааг хар: 👑💎👑💎 … дараа нь 👑!"},
 odd:{name:"Илүүг ол",icon:"🔍",tip:"Аль нь бусдаасаа өөр төрлийнх вэ? Жимс, амьтан, машин…"},
 picIq:{name:"Ухаалаг зураг",icon:"🧠",tip:"Эхний хосыг хар: юу нь юутай холбоотой вэ? Хоёр дахь хосыг ч яг тэгж холбоорой."},
 numIq:{name:"Тооны оньсого",icon:"🔮",tip:"Тоонууд яаж өөрчлөгдөж байгааг хар: 1 нэмэгдэж байна уу, 2 нэмэгдэж байна уу?"}
};

const MN=[["🐴","Морь"],["☀️","Нар"],["🍎","Алим"],["🐟","Загас"],["🌙","Сар"],["🐄","Үхэр"],["🏠","Байшин"],["🐑","Хонь"],["🐫","Тэмээ"],["🐐","Ямаа"],["🌸","Цэцэг"],["🚗","Машин"],["🐻","Баавгай"],["🦊","Үнэг"],["🐺","Чоно"],["🍞","Талх"],["🐭","Хулгана"],["⭐","Од"],["💧","Ус"],["🔥","Гал"],["🥚","Өндөг"],["🎁","Бэлэг"],["🐸","Мэлхий"],["🦁","Арслан"],["🍉","Тарвас"],["🐘","Заан"],["🐰","Туулай"],["🦋","Эрвээхэй"],["🐦","Шувуу"],["🍬","Чихэр"],["🥕","Лууван"],["🐶","Нохой"],["👑","Титэм"],["🎈","Бөмбөлөг"],["🌳","Мод"]];
const EN=[["🍎","Apple"],["⚽","Ball"],["🐱","Cat"],["🐶","Dog"],["🥚","Egg"],["🐟","Fish"],["🍇","Grapes"],["🏠","House"],["🍦","Ice cream"],["🧃","Juice"],["🔑","Key"],["🦁","Lion"],["🌙","Moon"],["👃","Nose"],["🐙","Octopus"],["🐷","Pig"],["👑","Queen"],["🌈","Rainbow"],["☀️","Sun"],["🐯","Tiger"],["☂️","Umbrella"],["🎻","Violin"],["🐋","Whale"],["🦊","Fox"],["🪀","Yo-yo"],["🦓","Zebra"],["🌟","Star"],["🎂","Birthday cake"],["👸","Princess"],["🎤","Microphone"]];
const MN_ALPHA="АБВГДЕЁЖЗИЙКЛМНОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ".split("");
const EN_ALPHA="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const SHAPES=[["🔵","Дугуй"],["🔺","Гурвалжин"],["🟥","Дөрвөлжин"],["⭐","Од"],["💜","Зүрх"]];
const COLORS=[["🔴","Улаан"],["🟢","Ногоон"],["🔵","Цэнхэр"],["🟡","Шар"],["🟣","Ягаан"],["🟠","Улбар шар"],["⚫","Хар"],["⚪","Цагаан"]];
const GROUPS={fruit:["🍎","🍌","🍇","🍓","🍐","🍒","🍑","🍉"],animal:["🐶","🐱","🐰","🐻","🐴","🐑","🐮","🐷"],vehicle:["🚗","🚌","🚲","✈️","🚂","🚀","⛵","🚁"],clothes:["👗","👟","🎩","🧦","👕","🧤","👒","🧣"],sweet:["🍭","🧁","🍩","🍪","🍫","🍦","🎂","🍬"]};

const PAIRS=[
 [["🐶","🦴"],["🐰","🥕"],["🐒","🍌"],["🐭","🧀"],["🐼","🎋"],["🐝","🌸"]],
 [["🐄","🥛"],["🐔","🥚"],["🐝","🍯"],["🐑","🧶"]],
 [["✏️","📄"],["🖌️","🎨"],["🔑","🚪"],["🧦","👟"],["🍴","🍽️"],["🎤","🎶"]],
 [["🌞","😎"],["🌧️","☂️"],["❄️","🧤"],["🌙","🛏️"]],
 [["🐟","🌊"],["🐦","🌳"],["🐪","🏜️"],["🐧","🧊"],["🐄","🌾"]],
 [["🐣","🐔"],["🐛","🦋"],["🐸","🐸"],["🌱","🌳"],["👶","👧"]]
];
const GEN={
 count(d){const n=d===1?r(1,5):d===2?r(3,10):r(6,15),e=pick(THINGS);
  return {ask:`Хэдэн ${e} байна?`,text:e.repeat(n),ans:n,opts:numOpts(n,1,20,3),big:true};},
 add(d){
  const minus=d>1&&Math.random()<.45;
  if(d===1){const a=r(1,4),b=r(1,4),e=pick(THINGS);return {ask:"Нийлээд хэд болох вэ?",text:`${e.repeat(a)} + ${e.repeat(b)}`,ans:a+b,opts:numOpts(a+b,1,10,3),big:true};}
  if(minus){const a=r(3,d===2?7:10),b=r(1,a-1);if(d===2){const e=pick(THINGS);return {ask:`${a} ${e}-ээс ${b}-ыг авбал хэд үлдэх вэ?`,text:`${e.repeat(a)} − ${b}`,ans:a-b,opts:numOpts(a-b,0,10,3),big:true};}
    return {ask:"Хэд вэ?",text:`${a} − ${b} = ?`,ans:a-b,opts:numOpts(a-b,0,10,3),big:true};}
  const a=r(1,d===2?5:9),b=r(1,10-a);return {ask:"Хэд вэ?",text:`${a} + ${b} = ?`,ans:a+b,opts:numOpts(a+b,1,10,3),big:true};},
 compare(d){
  if(d===1){const e=pick(THINGS),a=r(1,5);let b=r(1,5);while(b===a)b=r(1,5);
   return {ask:"Аль нь олон вэ?",text:`${e.repeat(a)}\n${e.repeat(b)}`,ans:String(Math.max(a,b)),opts:[a,b].map(String),big:true};}
  const hi=d===2?10:20,a=r(1,hi);let b=r(1,hi);while(b===a)b=r(1,hi);
  if(d===2)return {ask:"Аль тоо их вэ?",text:"",ans:Math.max(a,b),opts:[a,b],big:true};
  const ab=Math.random()<.2?[a,a]:[a,b],s=ab[0]>ab[1]?">":ab[0]<ab[1]?"<":"=";
  return {ask:"Аль тэмдэг тохирох вэ?",text:`${ab[0]}  ?  ${ab[1]}`,ans:s,opts:[">","<","="],big:true};},
 mnLetter(d){const [e,w]=pick(MN),L=w[0].toUpperCase();
  if(d===1)return {ask:"Энэ үг ямар үсгээр эхэлдэг вэ?",text:`${e}\n?${w.slice(1)}`,ans:L,opts:letterOpts(L,MN_ALPHA),big:true};
  if(d===2){const o=new Set([w]);while(o.size<3)o.add(swapFirst(w,MN_ALPHA));return {ask:`${e} — аль нь зөв бичигдсэн бэ?`,text:"",ans:w,opts:[...o]};}
  const l=L.toLowerCase();return {ask:`Том “${L}” үсгийн жижиг нь аль вэ?`,text:L,ans:l,opts:letterOpts(L,MN_ALPHA).map(x=>x.toLowerCase()),big:true};},
 enLetter(d){const [e,w]=pick(EN),L=w[0].toUpperCase();
  if(d===1)return {ask:"What letter does it start with?",text:`${e}\n?${w.slice(1).toLowerCase()}`,ans:L,opts:letterOpts(L,EN_ALPHA),big:true};
  if(d===2){const l=L.toLowerCase();return {ask:`Find the small “${L}”.`,text:L,ans:l,opts:letterOpts(L,EN_ALPHA).map(x=>x.toLowerCase()),big:true};}
  const i=r(1,24),seq=EN_ALPHA.slice(i-1,i+2);return {ask:"Which letter is missing?",text:`${seq[0]}  ?  ${seq[2]}`,ans:seq[1],opts:letterOpts(seq[1],EN_ALPHA),big:true};},
 shape(d){
  if(Math.random()<.5){const [e,n]=pick(SHAPES);return {ask:`${n} аль нь вэ?`,text:"",ans:e,opts:shuf(SHAPES).map(x=>x[0]).filter(x=>x!==e).slice(0,d===1?1:2).concat([e]),big:true};}
  const [e,n]=pick(COLORS);return {ask:`${n} өнгө аль нь вэ?`,text:"",ans:e,opts:shuf(COLORS).map(x=>x[0]).filter(x=>x!==e).slice(0,d===1?1:2).concat([e]),big:true};},
 pattern(d){const s=shuf(["👑","💎","🌸","⭐","🎀","🍓","🎤","🦋"]),a=s[0],b=s[1],c=s[2];
  const unit=d===1?[a,b]:d===2?pick([[a,b,b],[a,a,b],[a,b,c]]):pick([[a,b,c],[a,a,b,b],[a,b,b,c]]);
  const len=unit.length*2+r(0,unit.length-1),seq=Array.from({length:len},(_,i)=>unit[i%unit.length]),ans=unit[len%unit.length];
  return {ask:"Дараа нь юу ирэх вэ?",text:seq.join("")+" ❓",ans,opts:[...new Set([a,b,c])],big:true};},
 picIq(d){const grp=pick(d===1?PAIRS.slice(0,2):PAIRS),[a,b]=shuf(grp.filter(x=>x[0]!==x[1]||grp.length<3)).slice(0,2);
  const wrong=shuf(grp.filter(x=>x[1]!==b[1]).map(x=>x[1]).concat(shuf(PAIRS.flat()).slice(0,3).map(x=>x[1]))).filter(x=>x!==b[1]);
  const o=[b[1],...new Set(wrong)].slice(0,3);
  return {ask:"Аль нь тохирох вэ?",text:`${a[0]} ➜ ${a[1]}\n${b[0]} ➜ ❓`,ans:b[1],opts:o,big:true};},
 numIq(d){let s,ans;
  if(d===1){const a=r(1,5);s=[a,a+1,a+2];ans=a+3;}
  else if(d===2){const k=pick([2,2,1]),a=r(1,4),down=Math.random()<.35;if(down){const b=r(6,10);s=[b,b-1,b-2];ans=b-3;}else{s=[a,a+k,a+2*k];ans=a+3*k;}}
  else{const t=r(0,2);if(t===0){const a=r(0,2)*5;s=[a,a+5,a+10];ans=a+15;}else if(t===1){const k=pick([2,3]),a=r(1,3);s=[a,a+k,a+2*k,a+3*k];ans=a+4*k;}else{s=[1,2,1,2,1];ans=2;}}
  return {ask:"Дараагийн тоо аль вэ?",text:s.join("  ")+"  ❓",ans,opts:numOpts(ans,0,25,3),big:true};},
 odd(d){const ks=shuf(Object.keys(GROUPS)),g=shuf(GROUPS[ks[0]]).slice(0,d===1?2:3),x=pick(GROUPS[ks[1]]);
  return {ask:"Аль нь илүү вэ? (бусдаасаа өөр)",text:"",ans:x,opts:g.concat([x]),big:true};}
};
function letterOpts(L,alpha){const o=new Set([L]);while(o.size<3)o.add(pick(alpha.filter(c=>!"ЁЙЪЫЬЩ".includes(c))));return [...o];}
function swapFirst(w,alpha){let c;do{c=pick(alpha.filter(x=>!"ЁЙЪЫЬЩ".includes(x)));}while(c===w[0]);return c+w.slice(1);}
function swapFirst2(w,alpha){let v;do{v=swapFirst(w,alpha);}while(v===w);return v;}

const PLAN=[["count","shape"],["enLetter","picIq"],["add","pattern"],["mnLetter","numIq"],["ALL"],
 ["compare","enLetter"],["add","mnLetter"],["pattern","picIq"],["odd","numIq"],["ALL"],
 ["add","compare"],["mnLetter","pattern"],["enLetter","picIq"],["add","numIq"],["ALL"],
 ["compare","mnLetter"],["add","enLetter"],["pattern","picIq"],["numIq","count"],["ALL"],
 ["add","compare"],["enLetter","pattern"],["picIq","odd"],["numIq","mnLetter"],["ALL"],
 ["compare","pattern"],["add","enLetter"],["picIq","numIq"],["add","compare"],["ALL"]];

GALAXY.addSubject({
  id:"prep", name:"Сургуульд бэлтгэл", subtitle:"Үсэг, тоо, хэлбэр ✨", icon:"👑", lang:"mn",
  colors:["#f783ac","#d6336c","#8f1d4a"],
  gentle:true, perLevel:5, ages:["pre"], mapIcon:"🏰", bossIcon:"🐉",
  ranks:["Жижиг од","Дуучин","Гүнж","Тайзны од","Хатан хаан","Супер од","Алтан титэм"],
  rankIcons:["⭐","🎤","👸","💃","👑","🌟","💎"],
  strings:{planet:"Ордон",map:"🏰 Ордны газрын зураг",mapNote:"🐉 Улаан ордонд луу хүлээж байна! Ордон бүрийг дуусгавал дараагийнх нь нээгдэнэ.",
   boss:"Луу",cleared:"Ордон давлаа! 🎉",bossWin:"Луу ялагдлаа! 🐉✨",unlockedLv:n=>`🔓 ${n}-р ордон нээгдлээ!`,
   rankNext:(n,x)=>`${n}-р ордныг давбал ${x} болно`,lastRank:x=>`30 ордныг бүгдийг давбал ${x} болно`,allDone:"Бүх ордныг байлдан дагуулсан! 👑"},
  topics:TOPICS, plan:PLAN,
  make(topic,d){const q=GEN[topic](d);return Object.assign(q,{id:topic+"|"+q.ask+"|"+q.text+"|"+q.ans});}
});
})();
