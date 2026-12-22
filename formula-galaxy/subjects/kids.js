/* =====================================================================
   PRESCHOOL SUBJECTS (4–6 нас): picture-based, gentle (no failing),
   5 questions per level. Four subjects in one file:
   Амьтдын ертөнц · Улирал, өдөр тутам · English for little ones · Санах ой
   ===================================================================== */
(function(){
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const n4=d=>d===1?2:3; // number of options
function choose(ans,pool,n){return [ans,...shuf(pool.filter(x=>x!==ans)).slice(0,n-1)];}
const plan=(topics)=>Array.from({length:30},(_,i)=>(i+1)%5===0?["ALL"]:[topics[i%topics.length],topics[(i+1)%topics.length]]);
const KID={gentle:true,perLevel:5,ages:["pre"]};

/* ---------------- Амьтдын ертөнц ---------------- */
const ANIMALS=[["🐴","Морь"],["🐄","Үхэр"],["🐫","Тэмээ"],["🐑","Хонь"],["🐐","Ямаа"],["🐶","Нохой"],["🐱","Муур"],["🐰","Туулай"],
 ["🦁","Арслан"],["🐘","Заан"],["🐻","Баавгай"],["🐺","Чоно"],["🦊","Үнэг"],["🐔","Тахиа"],["🐷","Гахай"],["🐸","Мэлхий"],["🐟","Загас"],["🐒","Сармагчин"],["🦒","Анааш"],["🐢","Яст мэлхий"]];
const MAL=["🐴","🐄","🐫","🐑","🐐"],NOTMAL=["🐶","🐱","🐰","🐷","🦁","🐔","🐸","🐒"];
const HOME=[["🐟","🌊"],["🐪","🏜️"],["🐧","🧊"],["🐒","🌴"],["🐿️","🌳"],["🐄","🌾"],["🐝","🌸"],["🐦","🪺"]];
const FOOD=[["🐰","🥕"],["🐶","🦴"],["🐒","🍌"],["🐼","🎋"],["🐭","🧀"],["🐄","🌿"],["🐱","🐟"],["🐻","🍯"]];
const GROUPS={"шувуу":["🦅","🐦","🦉","🦆","🐧","🦢"],"загас":["🐟","🐠","🐡","🦈"],"шавж":["🦋","🐝","🐞","🐜"]};
const BABY=[["Хонины","хурга"],["Ямааны","ишиг"],["Үхрийн","тугал"],["Морины","унага"],["Тэмээний","ботго"]];
const LEGS=[["🐔",2],["🐦",2],["🐶",4],["🐄",4],["🐞",6],["🐜",6],["🕷️",8],["🐍",0],["🐟",0]];
GALAXY.addSubject(Object.assign({},KID,{
 id:"animals",name:"Амьтдын ертөнц",subtitle:"Мал, амьтан, шувуу 🐾",icon:"🐾",lang:"mn",colors:["#a9e34b","#66a80f","#3a5e09"],
 topics:{
  name:{name:"Амьтдыг таних",icon:"🦁",tip:"Зургийг сайн хараарай. Энэ амьтан ямар дуу гаргадаг вэ?"},
  mal:{name:"Таван хошуу мал",icon:"🐎",tip:"Таван хошуу мал: <b>морь, үхэр, тэмээ, хонь, ямаа</b>."},
  home:{name:"Хаана амьдардаг вэ?",icon:"🏡",tip:"Загас усанд, тэмээ говьд, оцон шувуу мөсөн дээр амьдардаг."},
  food:{name:"Юу иддэг вэ?",icon:"🥕",tip:"Туулай лууван, сармагчин гадил, баавгай зөгийн бал дуртай."},
  group:{name:"Шувуу, загас, шавж",icon:"🦋",tip:"Шувуу далавчтай, өдтэй. Загас усанд сэлдэг. Шавж 6 хөлтэй."},
  baby:{name:"Малын төл",icon:"🐣",tip:"Хонь → хурга, ямаа → ишиг, үхэр → тугал, морь → унага, тэмээ → ботго."},
  legs:{name:"Хэдэн хөлтэй?",icon:"🦵",tip:"Шувуу 2, нохой 4, шавж 6, аалз 8 хөлтэй. Загас, могой хөлгүй."}},
 plan:[["name","mal"],["home","food"],["name","group"],["mal","food"],["ALL"],["group","home"],["baby","mal"],["food","legs"],["name","baby"],["ALL"],["legs","group"],["home","baby"],["mal","legs"],["food","group"],["ALL"],["baby","home"],["legs","name"],["group","mal"],["food","baby"],["ALL"],["home","legs"],["mal","group"],["baby","food"],["legs","home"],["ALL"],["name","baby"],["group","legs"],["mal","home"],["food","baby"],["ALL"]],
 make(t,d){let q;
  if(t==="name"){const [e,n]=pick(ANIMALS);q={ask:`${n} аль нь вэ?`,text:"",ans:e,opts:choose(e,ANIMALS.map(a=>a[0]),n4(d)),big:true};}
  else if(t==="mal"){const e=pick(MAL);q={ask:"Аль нь таван хошуу мал вэ?",text:"",ans:e,opts:[e,...shuf(NOTMAL).slice(0,n4(d)-1)],big:true};}
  else if(t==="home"){const [a,h]=pick(HOME);q={ask:`${a} хаана амьдардаг вэ?`,text:a,ans:h,opts:choose(h,HOME.map(x=>x[1]),n4(d)),big:true};}
  else if(t==="food"){const [a,f]=pick(FOOD);q={ask:`${a} юу идэх дуртай вэ?`,text:a,ans:f,opts:choose(f,FOOD.map(x=>x[1]),n4(d)),big:true};}
  else if(t==="group"){const k=pick(Object.keys(GROUPS)),e=pick(GROUPS[k]),others=Object.keys(GROUPS).filter(x=>x!==k).flatMap(x=>GROUPS[x]);
   q={ask:`Аль нь ${k} вэ?`,text:"",ans:e,opts:[e,...shuf(others).slice(0,n4(d)-1)],big:true};}
  else if(t==="baby"){const [m,b]=pick(BABY);q={ask:"Малын төл",text:`${m} төлийг юу гэдэг вэ?`,ans:b,opts:choose(b,BABY.map(x=>x[1]),3),word:true};}
  else {const [e,n]=pick(LEGS);q={ask:`${e} хэдэн хөлтэй вэ?`,text:e,ans:n,opts:[...new Set([n,...shuf([0,2,4,6,8].filter(x=>x!==n)).slice(0,2)])],big:true};}
  q.id=t+"|"+q.ask+"|"+q.text;return q;}
}));

/* ---------------- Улирал, өдөр тутам ---------------- */
const SEASON=[["Өвөл","⛄"],["Хавар","🌷"],["Зун","☀️"],["Намар","🍂"]];
const DAYPART=[["Өглөө","🌅"],["Өдөр","☀️"],["Орой","🌇"],["Шөнө","🌙"]];
const WEATHER=[["Бороо орж байна. Юу авах вэ?","☂️",["🕶️","🩴"]],["Цас орж, хүйтэн байна. Юу өмсөх вэ?","🧤",["🩳","👙"]],["Халуун нартай өдөр. Юу өмсөх вэ?","🧢",["🧣","🧤"]],
 ["Салхитай, хүйтэн. Юу өмсөх вэ?","🧥",["🩳","🩴"]]];
const ORDER=[["🥚","🐣","🐔"],["🌱","🌿","🌳"],["👶","🧒","🧑"],["🌑","🌓","🌕"],["🥣","🍽️","🧽"],["🛁","🪥","🛏️"]];
GALAXY.addSubject(Object.assign({},KID,{
 id:"daily",name:"Улирал, өдөр тутам",subtitle:"Улирал, цаг агаар, дараалал 🌦️",icon:"🌦️",lang:"mn",colors:["#74c0fc","#1c7ed6","#0b4f8a"],
 topics:{
  season:{name:"Дөрвөн улирал",icon:"🍂",tip:"Өвөл ⛄ → Хавар 🌷 → Зун ☀️ → Намар 🍂 → дахиад өвөл."},
  weather:{name:"Цаг агаар, хувцас",icon:"☂️",tip:"Бороонд шүхэр ☂️, хүйтэнд бээлий 🧤, халуунд малгай 🧢."},
  day:{name:"Өглөө, орой",icon:"🌅",tip:"Өглөө 🌅 → Өдөр ☀️ → Орой 🌇 → Шөнө 🌙."},
  order:{name:"Юу дараа нь вэ?",icon:"➡️",tip:"Эхлээд юу болдог, дараа нь юу болдгийг бод: 🥚 → 🐣 → 🐔."}},
 plan:plan(["season","weather","day","order"]),
 make(t,d){let q;
  if(t==="season"){const i=r(0,3);
   if(d===1){q={ask:`${SEASON[i][0]} аль нь вэ?`,text:"",ans:SEASON[i][1],opts:choose(SEASON[i][1],SEASON.map(x=>x[1]),3),big:true};}
   else{const nx=SEASON[(i+1)%4];q={ask:`${{"Өвөл":"Өвлийн","Хавар":"Хаврын","Зун":"Зуны","Намар":"Намрын"}[SEASON[i][0]]} дараа ямар улирал ирдэг вэ?`,text:SEASON[i][1]+" ➜ ❓",ans:nx[1],opts:choose(nx[1],SEASON.map(x=>x[1]),3),big:true};}}
  else if(t==="weather"){const [a,b,w]=pick(WEATHER);q={ask:a,text:"",ans:b,opts:[b,...w.slice(0,n4(d)-1)],big:true};}
  else if(t==="day"){const i=r(0,3);
   if(d===1){q={ask:`${DAYPART[i][0]} аль нь вэ?`,text:"",ans:DAYPART[i][1],opts:choose(DAYPART[i][1],DAYPART.map(x=>x[1]),3),big:true};}
   else{const j=(i+1)%4;q={ask:"Дараа нь юу болох вэ?",text:DAYPART[i][1]+" ➜ ❓",ans:DAYPART[j][1],opts:choose(DAYPART[j][1],DAYPART.map(x=>x[1]),3),big:true};}}
  else{const s=pick(ORDER),k=d===1?2:r(1,2);const shown=s.slice(0,k);q={ask:"Дараа нь юу ирэх вэ?",text:shown.join(" ➜ ")+" ➜ ❓",ans:s[k],opts:[...new Set([s[k],...shuf(s.filter((x,i)=>i!==k)),pick(ORDER)[0]])].slice(0,3),big:true};}
  q.id=t+"|"+q.ask+"|"+q.text;return q;}
}));

/* ---------------- English for little ones ---------------- */
const WORDS=[["🍎","apple"],["🐱","cat"],["🐶","dog"],["⚽","ball"],["🏠","house"],["🌞","sun"],["🐟","fish"],["🌳","tree"],["🚗","car"],["🍌","banana"],["🐦","bird"],["⭐","star"],["🌙","moon"],["🎂","cake"],["👑","crown"],["🦋","butterfly"]];
const COL=[["🔴","red"],["🔵","blue"],["🟢","green"],["🟡","yellow"],["🟣","purple"],["🟠","orange"],["⚫","black"],["⚪","white"]];
const NUM=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const BODY=[["👀","eyes"],["👃","nose"],["👂","ear"],["👄","mouth"],["✋","hand"],["🦶","foot"]];
GALAXY.addSubject(Object.assign({},KID,{
 id:"littleenglish",name:"English for little ones",subtitle:"Words, colours, numbers 🎈",icon:"🎈",lang:"en",speak:"en-GB",colors:["#ffa8a8","#e03131","#8a1c1c"],
 strings:{answerIs:"The answer is"},
 topics:{
  words:{name:"Words",icon:"🍎",tip:"Tap 🔊 to hear the word. Say it together: <b>ap-ple</b>!"},
  colours:{name:"Colours",icon:"🎨",tip:"red 🔴, blue 🔵, green 🟢, yellow 🟡, purple 🟣, orange 🟠."},
  numbers:{name:"Numbers",icon:"🔢",tip:"one 1, two 2, three 3, four 4, five 5, six 6, seven 7, eight 8, nine 9, ten 10."},
  body:{name:"My body",icon:"🙋",tip:"eyes 👀, nose 👃, ear 👂, mouth 👄, hand ✋, foot 🦶."}},
 plan:plan(["words","colours","numbers","body"]),
 make(t,d){let q;
  const L={words:WORDS,colours:COL,body:BODY}[t];
  if(L){const [e,w]=pick(L);
   q=d<3||t!=="words"?{ask:`Find: ${w}`,text:w,ans:e,opts:choose(e,L.map(x=>x[0]),n4(d)),big:true}
              :{ask:"What is this?",text:e,ans:w,opts:choose(w,L.map(x=>x[1]),3),big:true};}
  else{const n=r(1,d===1?5:10);q=d<3?{ask:`Find: ${NUM[n]}`,text:NUM[n],ans:n,opts:[...new Set([n,...shuf([1,2,3,4,5,6,7,8,9,10].filter(x=>x!==n)).slice(0,n4(d)-1)])],big:true}
                                  :{ask:"How many?",text:"⭐".repeat(n),ans:NUM[n],opts:choose(NUM[n],NUM.slice(1),3),big:true};}
  q.id=t+"|"+q.ask+"|"+q.text;return q;}
}));

/* ---------------- Санах ой ---------------- */
const ITEMS=["🍎","🐶","⭐","🎈","🌸","🚗","👑","🐱","🍓","🦋","⚽","🎀","🍦","🐰","🌙","🎁"];
GALAXY.addSubject(Object.assign({},KID,{
 id:"memory",name:"Санах ой",subtitle:"Хараад, санаад, ол 🧠",icon:"🧠",lang:"mn",colors:["#da77f2","#ae3ec9","#5f1e70"],
 strings:{flashAsk:"Санаж байна уу?"},
 topics:{
  seen:{name:"Юу байсан бэ?",icon:"👀",tip:"Зураг гарахад нэг нэгээр нь нэрлээд хэлээрэй: алим, нохой, од…"},
  missing:{name:"Юу байгаагүй вэ?",icon:"❔",tip:"Харсан зургуудаа дотроо давтаж хэлээрэй."},
  place:{name:"Хаана байсан бэ?",icon:"📍",tip:"Зүүнээс баруун тийш дарааллаар нь санаарай: эхнийх, дунд нь, сүүлийнх."},
  howmany:{name:"Хэд байсан бэ?",icon:"🔢",tip:"Зураг гарахад хурдан тоолоорой!"}},
 plan:plan(["seen","missing","place","howmany"]),
 make(t,d){const k=d===1?2:d===2?3:4,set=shuf(ITEMS).slice(0,k),rest=ITEMS.filter(x=>!set.includes(x)),ms=d===1?3200:d===2?3000:2600;let q;
  if(t==="seen"){const a=pick(set);q={ask:"Сайн хараарай…",text:set.join("  "),ans:a,opts:[a,...shuf(rest).slice(0,2)],flash:ms,big:true,after:"Аль нь байсан бэ?"};}
  else if(t==="missing"){const a=pick(rest);q={ask:"Сайн хараарай…",text:set.join("  "),ans:a,opts:[a,...shuf(set).slice(0,2)],flash:ms,big:true,after:"Аль нь БАЙГААГҮЙ вэ?"};}
  else if(t==="place"){const s3=set.length<3?shuf(ITEMS).slice(0,3):set.slice(0,3),w=pick([0,1,2]);
   q={ask:"Сайн хараарай… (дарааллыг нь санаарай)",text:s3.join("  "),ans:s3[w],opts:shuf(s3),flash:ms,big:true,after:`${["Эхнийх нь (зүүн талд)","Дунд нь","Сүүлийнх нь (баруун талд)"][w]} юу байсан бэ?`};}
  else{const n=r(2,d===1?4:d===2?6:8),e=pick(ITEMS);q={ask:"Сайн хараарай…",text:e.repeat(n),ans:n,opts:[...new Set([n,n+1,n-1])],flash:d===3?1800:2500,big:true,after:"Хэд байсан бэ?"};}
  q.id=t+"|"+q.text+"|"+q.ans;return q;}
}));
})();
