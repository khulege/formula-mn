/* =====================================================================
   SUBJECT: Монгол хэл – 2-р анги, цээжлэх 50 үг
   New words unlock gradually: planets 1–6 use words 1–10, 7–12 add 11–20, …
   To change the word list, edit WORDS below (keep the order).
   ===================================================================== */
(function(){
const WORDS=["шударга","даалгавар","саримс","эрвээхэй","талхчин","будагчин","тариачин","загасчин","мэргэжил","үнэрээрээ",
 "мушгирсан","зоргодос","ханхална","үйлдвэрээс","ажлын","үнэртнийг","амьдралын","талархсанаа","анкет","үлгэрлэвэл",
 "амгалан","бэлгэдэл","хооллохдоо","зовдоггүй","гарахаа","тавилаа","шидэхэд","урьдчилан","алгадан","бэлтгэлээ",
 "өнгөрөхдөө","ажиллахын","ургасан","өдрийн","мэндчилгээ","хүргэе","талархал","илэрхийлье","аварга","зогсоно",
 "архирсан","ясан хуяг","хэлье","тавья","үсэрье","харайя","наадъя","амьтдын","эрдмийн","азарганы төл"];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

// Typical spelling slips: long/short vowels, ий/ы, ь/ъ, double consonants, о/ө, у/ү, е/э, д/т …
const RULES=[["аа","а"],["ээ","э"],["оо","о"],["өө","ө"],["үү","ү"],["уу","у"],["ий","ы"],["ийн","ын"],["ы","ий"],
 ["ь",""],["ъ","ь"],["ъя","ья"],["ья","ъя"],["ье","ъе"],["ье","ие"],["йя","я"],["гг","г"],["лл","л"],["е","ээ"],["э","е"],
 ["о","ө"],["ө","о"],["у","ү"],["ү","у"],["д","т"],["т","д"],["г","х"],["э","ээ"],["а","аа"],["и","ы"],["ч","ц"],["с","з"]];
function variants(w){const out=new Set();
  for(const [a,b] of RULES){let i=w.indexOf(a);while(i>=0){out.add(w.slice(0,i)+b+w.slice(i+a.length));i=w.indexOf(a,i+1);}}
  out.delete(w);return [...out].filter(v=>v.length>2&&!/(.)\1\1/.test(v));}
function wrongs(w,n){const v=variants(w);
  // prefer vowel-length / ь / ий slips (the ones children really make)
  const pri=v.filter(x=>Math.abs(x.length-w.length)===1||/[ьъый]/.test(x+w));
  const res=[...new Set(shuf(pri).concat(shuf(v)))].slice(0,n);return res;}
const CONF={"а":["о","э"],"э":["е","а"],"о":["ө","у"],"ө":["о","ү"],"у":["ү","о"],"ү":["у","ө"],"и":["ы","й"],"ы":["и","ий"],
 "ь":["ъ","и"],"ъ":["ь","и"],"й":["и","ы"],"е":["э","ё"],"я":["а","ё"],"г":["х","к"],"д":["т","з"],"т":["д","х"],"л":["р","н"]};

function poolFor(lv){const top=Math.min(50,10*Math.ceil((lv||1)/6)),all=WORDS.slice(0,top);
  if(lv%5===0||top<=10)return all;return Math.random()<.6?WORDS.slice(top-10,top):all;}

const TOPICS={
 spell:{name:"Зөв бичих",icon:"✍️",tip:"Урт эгшиг (аа, ээ, оо, өө, уу, үү), <b>ь</b>, <b>ъ</b>, <b>ий / ы</b>-г анхаар. Үгийг үеэр нь хувааж уншаарай."},
 missing:{name:"Дутуу үсэг",icon:"🔤",tip:"Үгийг бүтнээр нь чанга хэлээд, ямар авиа дутуу байгааг сонс."},
 flash:{name:"Санаж ав",icon:"👀",tip:"Үгийг харах үедээ үе бүрийг нь дотроо хэлээрэй: шу-дар-га."},
 count:{name:"Үсэг тоолох",icon:"🔢",tip:"Үсэг бүрийг хуруугаараа зааж тоол. ь, ъ ч бас үсэг!"}
};
const GEN={
 spell(d,lv){const w=pick(poolFor(lv)),o=[w,...wrongs(w,d===1?1:d===2?2:3)];
  return {ask:"Аль нь зөв бичигдсэн бэ?",text:"",ans:w,opts:o,id:"spell|"+w};},
 missing(d,lv){const w=pick(poolFor(lv));
  const idx=[...w].map((c,i)=>i).filter(i=>CONF[w[i]]);const i=pick(idx.length?idx:[1]);const c=w[i];
  const o=[c,...(CONF[c]||["а","э"])].slice(0,d===1?2:3);
  return {ask:"Ямар үсэг дутуу байна?",text:w.slice(0,i)+"_"+w.slice(i+1),ans:c,opts:[...new Set(o)],blank:true,id:"missing|"+w+"|"+i};},
 flash(d,lv){const w=pick(poolFor(lv));
  return {ask:"Үгийг сайн хараад санаарай…",text:w,ans:w,opts:[w,...wrongs(w,d===1?1:2)],flash:d===3?1800:2600,big:true,id:"flash|"+w};},
 count(d,lv){const w=pick(poolFor(lv)).replace(" ",""),n=[...w].length,o=new Set([n]);while(o.size<3)o.add(n+pick([-2,-1,1,2]));
  return {ask:"Энэ үгэнд хэдэн үсэг байна?",text:w,ans:n,opts:[...o],big:true,id:"count|"+w};}
};
const PLAN=[["spell","flash"],["missing","spell"],["flash","count"],["spell","missing"],["ALL"],
 ["flash","spell"],["spell","missing"],["flash","missing"],["spell","count"],["ALL"],
 ["missing","flash"],["spell","flash"],["missing","spell"],["flash","count"],["ALL"],
 ["spell","missing"],["flash","spell"],["missing","flash"],["spell","count"],["ALL"],
 ["flash","spell"],["missing","spell"],["spell","flash"],["missing","count"],["ALL"],
 ["spell","flash"],["missing","spell"],["flash","missing"],["spell","missing"],["ALL"]];

GALAXY.addSubject({
  id:"mongol", name:"Монгол хэл", subtitle:"Цээжлэх 50 үг ✍️", icon:"📜", lang:"mn",
  colors:["#ffa94d","#e8590c","#8a3405"],
  topics:TOPICS, plan:PLAN,
  make(topic,d,used,lv){const q=GEN[topic](d,lv);q.opts=shuf(q.opts);return q;}
});
})();
