/* =====================================================================
   SUBJECT: Үржүүлэх хүснэгт (×2 … ×10 and division) with block pictures
   ===================================================================== */
(function(){
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const COLORS=["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#38d9a9","#4dabf7","#748ffc","#da77f2","#f783ac","#a9e34b"];
function opts(ans,n){const o=new Set([ans]);for(const v of [ans+n,ans-n,ans+1,ans-1,ans+2,ans+n+1])if(v>0&&o.size<4)o.add(v);let k=ans+3;while(o.size<4)o.add(k++);return [...o];}

// rows × cols coloured cubes; each row its own colour, so a row = one group
function blocks(rows,cols,hideFrom){
  const s=Math.max(16,Math.min(30,Math.floor(300/Math.max(rows,cols)))),g=4,W=cols*(s+g)+g,H=rows*(s+g)+g;
  let out=`<svg class="qsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const c=COLORS[i%COLORS.length],x=g+j*(s+g),y=g+i*(s+g);
    out+=`<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s/5}" fill="${c}"/><rect x="${x+2}" y="${y+2}" width="${s-4}" height="${s/3}" rx="${s/8}" fill="#ffffff55"/>`;}
  return out+"</svg>";
}
const TABLES=[2,3,4,5,6,7,8,9,10];
const NM={2:"2-ын",3:"3-ын",4:"4-ийн",5:"5-ын",6:"6-гийн",7:"7-гийн",8:"8-ын",9:"9-ийн",10:"10-ын"};
const INS={2:"2-оор",3:"3-аар",4:"4-өөр",5:"5-аар",6:"6-гаар",7:"7-гоор",8:"8-аар",9:"9-өөр",10:"10-аар"};
const ICON={2:"2️⃣",3:"3️⃣",4:"4️⃣",5:"5️⃣",6:"6️⃣",7:"7️⃣",8:"8️⃣",9:"9️⃣",10:"🔟"};
const TOPICS={};
TABLES.forEach(n=>TOPICS["t"+n]={name:NM[n]+" хүснэгт",icon:ICON[n],
  tip:NM[n]+" хүснэгт: "+[1,2,3,4,5,6,7,8,9,10].map(k=>`${k}×${n}=${k*n}`).join(", ")+`. <b>Хуваах</b> нь эсрэг үйлдэл: ${3*n} : ${n} = 3.`});

function gen(n,d){
  const k=r(1,10);
  if(d===1){return {ask:`${k} эгнээ, эгнээ бүрт ${n} шоо. Нийт хэд вэ?`,svg:blocks(k,n),text:`${k} × ${n} = ?`,ans:k*n,opts:opts(k*n,n)};}
  if(d===2){
    if(Math.random()<.6)return {ask:"Үржүүлээрэй",text:`${k} × ${n} = ?`,ans:k*n,opts:opts(k*n,n),big:true};
    return {ask:`${k*n} шоог ${INS[n]} нь бүлэглэвэл хэдэн эгнээ болох вэ?`,svg:blocks(k,n),text:`${k*n} : ${n} = ?`,ans:k,opts:opts(k,1)};}
  const t=r(0,2);
  if(t===0)return {ask:"Хуваагаарай",text:`${k*n} : ${n} = ?`,ans:k,opts:opts(k,1),big:true};
  if(t===1)return {ask:"Дутуу тоог ол",text:`? × ${n} = ${k*n}`,ans:k,opts:opts(k,1),big:true};
  return {ask:"Дутуу тоог ол",text:`${n} × ? = ${k*n}`,ans:k,opts:opts(k,1),big:true};
}
const P=a=>a.map(n=>"t"+n);
const PLAN=[P([2]),P([2]),P([10]),P([5]),P([2,5,10]),
 P([3]),P([3]),P([4]),P([3,4]),P([2,3,4,5,10]),
 P([6]),P([6]),P([7]),P([6,7]),P([2,3,4,5,6,7,10]),
 P([8]),P([8]),P([9]),P([8,9]),["ALL"],
 P([6,7,8]),P([7,8,9]),P([3,6,9]),P([4,8]),["ALL"],
 P([6,7]),P([7,9]),P([8,9]),P([6,7,8,9]),["ALL"]];

GALAXY.addSubject({
  id:"times", name:"Үржүүлэх хүснэгт", subtitle:"Мангас цуглуулж үржүүлье ×÷", icon:"🐲", lang:"mn",
  colors:["#ffa94d","#f76707","#8a3a00"],
  // Original monster-collecting theme: each cleared zone catches one creature.
  collect:[["🦎","Цахиурхан"],["🐢","Хясаахан"],["🦊","Очит Үнэг"],["🐸","Бөмбөлгөнө"],["🐲","Галт Луу"],
   ["🦉","Шөнийн Шар"],["🦔","Өргөстэй"],["🐙","Наймаахан"],["🐝","Шуугиан"],["🐉","Үүлэн Луу"],
   ["🦂","Хатгуур"],["🐞","Цэгэн"],["🦇","Харанхуйч"],["🦚","Өнгөт Өд"],["🐺","Сарны Чоно"],
   ["🐌","Удаахан"],["🦋","Гялбаа"],["🐧","Мөсөн Хөлт"],["🦈","Сэрвээт"],["🐊","Намгийн Хаан"],
   ["🐿️","Самарчин"],["🦜","Яриахан"],["🦀","Хавчуур"],["🦅","Салхин Жигүүр"],["🦄","Солонгорог"],
   ["🐍","Ороолт"],["🐳","Далайн Аварга"],["🐯","Аянгат Бар"],["🦖","Чулуун Шүд"],["👾","Сансрын Мангас"]],
  collectTitle:"🎒 Миний мангасууд", collectWord:"🎉 Шинэ мангас барилаа:",
  bossIcon:"🐲",
  ranks:["Шинэ сургагч","Мангасын анчин","Сургагч","Ахлах сургагч","Аварга сургагч","Мангасын мастер","Домогт сургагч"],
  rankIcons:["🎒","🧭","🥾","🏅","🎖️","👑","🏆"],
  strings:{planet:"Бүс",map:"🗺️ Мангасын газрын зураг",mapNote:"Бүс бүрийг давж шинэ мангас бариарай! 🐲 Улаан бүсэд аварга мангас хүлээж байна. 8-аас 5-ыг зөв бод.",
   nextLv:"Дараагийн бүс ➜",mapBtn:"🗺️ Газрын зураг",boss:"Аварга",cleared:"Бүс давлаа! 🎉",bossWin:"Аварга мангас ялагдлаа! 🐲",unlockedLv:n=>`🔓 ${n}-р бүс нээгдлээ!`,
   rankNext:(n,x)=>`${n}-р бүсийг давбал ${x} болно`,lastRank:x=>`30 бүсийг бүгдийг давбал ${x} болно`,allDone:"Бүх мангасыг цуглуулсан! 🏆"},
  topics:TOPICS, plan:PLAN,
  make(topic,d){const n=+topic.slice(1),q=gen(n,d);return Object.assign(q,{id:topic+"|"+q.text});}
});
})();
