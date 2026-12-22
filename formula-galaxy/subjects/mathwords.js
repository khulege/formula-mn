/* =====================================================================
   SUBJECT: Maths words (Cambridge Primary-style vocabulary, Stage 2–3)
   2D / 3D shape names, sides, vertices, faces, edges, number & measure words.
   ===================================================================== */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

/* ---------- drawings ---------- */
const F="#4dabf7",S="#fff",SW=3;
const svg=(inner,w=220,h=170)=>`<svg class="qsvg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
function poly(n,rot=-90){const p=[];for(let i=0;i<n;i++){const a=(rot+i*360/n)*Math.PI/180;p.push((110+70*Math.cos(a)).toFixed(1)+","+(88+70*Math.sin(a)).toFixed(1));}return `<polygon points="${p.join(" ")}" fill="${F}" stroke="${S}" stroke-width="${SW}"/>`;}
const D2={
 circle:svg(`<circle cx="110" cy="85" r="70" fill="${F}" stroke="${S}" stroke-width="${SW}"/>`),
 semicircle:svg(`<path d="M30 120 A80 80 0 0 1 190 120 Z" fill="${F}" stroke="${S}" stroke-width="${SW}"/>`),
 triangle:svg(poly(3)),
 square:svg(`<rect x="45" y="20" width="130" height="130" fill="${F}" stroke="${S}" stroke-width="${SW}"/>`),
 rectangle:svg(`<rect x="15" y="40" width="190" height="95" fill="${F}" stroke="${S}" stroke-width="${SW}"/>`),
 pentagon:svg(poly(5)),
 hexagon:svg(poly(6,0)),
 octagon:svg(poly(8,22.5)),
 oval:svg(`<ellipse cx="110" cy="85" rx="95" ry="58" fill="${F}" stroke="${S}" stroke-width="${SW}"/>`)
};
const G="#69db7c",GD="#2f9e44",GL="#b2f2bb",dash=`stroke-dasharray="6 5"`;
const D3={
 cube:svg(`<polygon points="40,60 130,60 130,150 40,150" fill="${G}" stroke="${S}" stroke-width="${SW}"/><polygon points="40,60 80,25 170,25 130,60" fill="${GL}" stroke="${S}" stroke-width="${SW}"/><polygon points="130,60 170,25 170,115 130,150" fill="${GD}" stroke="${S}" stroke-width="${SW}"/>`),
 cuboid:svg(`<polygon points="15,70 155,70 155,150 15,150" fill="${G}" stroke="${S}" stroke-width="${SW}"/><polygon points="15,70 55,35 195,35 155,70" fill="${GL}" stroke="${S}" stroke-width="${SW}"/><polygon points="155,70 195,35 195,115 155,150" fill="${GD}" stroke="${S}" stroke-width="${SW}"/>`),
 sphere:svg(`<circle cx="110" cy="85" r="72" fill="${G}" stroke="${S}" stroke-width="${SW}"/><ellipse cx="110" cy="85" rx="72" ry="20" fill="none" stroke="${S}" stroke-width="2" ${dash}/><circle cx="85" cy="58" r="14" fill="#ffffff55"/>`),
 cylinder:svg(`<rect x="55" y="35" width="110" height="105" fill="${G}"/><ellipse cx="110" cy="140" rx="55" ry="16" fill="${GD}" stroke="${S}" stroke-width="${SW}"/><rect x="55" y="35" width="110" height="105" fill="${G}" stroke="none"/><line x1="55" y1="35" x2="55" y2="140" stroke="${S}" stroke-width="${SW}"/><line x1="165" y1="35" x2="165" y2="140" stroke="${S}" stroke-width="${SW}"/><path d="M55 140 A55 16 0 0 0 165 140" fill="none" stroke="${S}" stroke-width="${SW}"/><ellipse cx="110" cy="35" rx="55" ry="16" fill="${GL}" stroke="${S}" stroke-width="${SW}"/>`),
 cone:svg(`<path d="M110 15 L50 135 A60 18 0 0 0 170 135 Z" fill="${G}" stroke="${S}" stroke-width="${SW}"/><path d="M50 135 A60 18 0 0 1 170 135" fill="none" stroke="${S}" stroke-width="2" ${dash}/>`),
 "square-based pyramid":svg(`<polygon points="35,130 130,150 110,20" fill="${G}" stroke="${S}" stroke-width="${SW}"/><polygon points="130,150 190,115 110,20" fill="${GD}" stroke="${S}" stroke-width="${SW}"/><polyline points="35,130 95,105 190,115" fill="none" stroke="${S}" stroke-width="2" ${dash}/><line x1="95" y1="105" x2="110" y2="20" stroke="${S}" stroke-width="2" ${dash}/>`),
 "triangular prism":svg(`<polygon points="20,140 70,50 120,140" fill="${GL}" stroke="${S}" stroke-width="${SW}"/><polygon points="70,50 170,30 220,120 120,140" fill="${G}" stroke="${S}" stroke-width="${SW}"/><line x1="20" y1="140" x2="120" y2="140" stroke="${S}" stroke-width="${SW}"/>`,230)
};
const P2={circle:[1,0],semicircle:[2,2],triangle:[3,3],square:[4,4],rectangle:[4,4],pentagon:[5,5],hexagon:[6,6],octagon:[8,8]};
const P3={cube:[6,12,8],cuboid:[6,12,8],sphere:[1,0,0],cylinder:[3,2,0],cone:[2,1,1],"square-based pyramid":[5,8,5],"triangular prism":[5,9,6]};
const REAL=[["⚽","a football","sphere"],["🌍","the Earth","sphere"],["🎲","a dice","cube"],["🧊","an ice cube","cube"],["📦","a box","cuboid"],["🧱","a brick","cuboid"],
 ["🥫","a tin can","cylinder"],["🕯️","a candle","cylinder"],["🍦","an ice cream","cone"],["⛺","a tent","triangular prism"],["🎉","a party hat","cone"]];

const TOPICS={
 shape2d:{name:"2D shapes",icon:"🔷",tip:"Count the <b>sides</b>: 3 triangle, 4 square/rectangle, 5 pentagon, 6 hexagon, 8 octagon. A circle has 1 curved side."},
 prop2d:{name:"Sides & vertices",icon:"📐",tip:"A <b>side</b> is a straight edge of a flat shape. A <b>vertex</b> is a corner (more than one = <b>vertices</b>)."},
 shape3d:{name:"3D shapes",icon:"🧊",tip:"cube (all squares), cuboid (box), sphere (ball), cylinder (tin), cone (ice cream), pyramid (point at top), prism (same shape at both ends)."},
 prop3d:{name:"Faces, edges, vertices",icon:"🎲",tip:"<b>Face</b> = flat or curved surface. <b>Edge</b> = where two faces meet. <b>Vertex</b> = corner point. Cube: 6 faces, 12 edges, 8 vertices."},
 numwords:{name:"Number words",icon:"🔢",tip:"<b>sum</b> = add, <b>difference</b> = take away, <b>product</b> = multiply, <b>double</b> = ×2, <b>halve</b> = ÷2. Odd numbers end in 1,3,5,7,9."},
 measure:{name:"Measures & time",icon:"📏",tip:"length: cm, m · mass: g, kg · capacity: ml, l · 60 minutes = 1 hour · 7 days = 1 week · 12 months = 1 year."}
};
const MEASURE=[
 [1,"We measure how long a pencil is in…","centimetres","kilograms","litres"],
 [1,"We measure how heavy a bag of rice is in…","kilograms","metres","millilitres"],
 [1,"We measure how much water is in a bottle in…","litres","centimetres","grams"],
 [1,"How many days are there in a week?","7","5","12"],
 [1,"How many minutes are there in an hour?","60","100","30"],
 [2,"How many months are there in a year?","12","10","7"],
 [2,"1 metre = ___ centimetres","100","10","1000"],
 [2,"1 kilogram = ___ grams","1000","100","10"],
 [2,"1 litre = ___ millilitres","1000","100","10"],
 [2,"A corner like the corner of a book is a…","right angle","circle","half turn"],
 [2,"Half past 3 is the same as…","3:30","3:15","3:45"],
 [3,"Quarter past 7 is the same as…","7:15","7:45","7:30"],
 [3,"Quarter to 9 is the same as…","8:45","9:15","9:45"],
 [3,"Which is the heaviest?","2 kg","200 g","20 g"],
 [3,"A line that cuts a shape into two matching halves is a line of…","symmetry","sides","faces"],
 [3,"A full turn is the same as ___ right angles.","4","2","3"]
];

const GEN={
 shape2d(d){const keys=Object.keys(D2),k=pick(d===1?["circle","triangle","square","rectangle","oval"]:keys);
  const o=[k,...shuf(keys.filter(x=>x!==k&&!(k==="square"&&x==="rectangle")&&!(k==="rectangle"&&x==="square"))).slice(0,d===1?2:3)];
  return {ask:"What is the name of this shape?",svg:D2[k],text:"",ans:k,opts:o,id:"s2|"+k};},
 prop2d(d){const k=pick(Object.keys(P2)),[sd,vx]=P2[k];
  if(d>1&&Math.random()<.4){const n=pick([3,4,5,6,8]),name=Object.keys(P2).find(x=>P2[x][0]===n&&x!=="square"&&x!=="rectangle")||"rectangle";
   return {ask:"Which shape?",text:`I have ${n} straight sides and ${n} vertices. What am I?`,ans:name,opts:[name,...shuf(["triangle","pentagon","hexagon","octagon","rectangle"].filter(x=>x!==name)).slice(0,2)],word:true,id:"p2n|"+n};}
  const v=Math.random()<.5,ans=v?vx:sd;
  return {ask:v?`How many vertices (corners) does a ${k} have?`:`How many sides does a ${k} have?`,svg:D2[k],text:"",ans,opts:[...new Set([ans,ans+1,Math.max(0,ans-1),ans+2])].slice(0,3),id:"p2|"+k+v};},
 shape3d(d){const keys=Object.keys(D3);
  if(d>1&&Math.random()<.45){const [e,obj,k]=pick(REAL);return {ask:"Real-life shapes",text:`${e}  ${obj[0].toUpperCase()+obj.slice(1)} is shaped like a…`,ans:k,opts:[k,...shuf(keys.filter(x=>x!==k)).slice(0,2)],word:true,id:"r3|"+obj};}
  const k=pick(d===1?["cube","sphere","cylinder","cone","cuboid"]:keys);
  return {ask:"What is the name of this 3D shape?",svg:D3[k],text:"",ans:k,opts:[k,...shuf(keys.filter(x=>x!==k)).slice(0,d===1?2:3)],id:"s3|"+k};},
 prop3d(d){const k=pick(d===1?["cube","cuboid","sphere"]:Object.keys(P3)),[fa,ed,vx]=P3[k],w=r(0,2);
  if(d===3&&Math.random()<.35){const pairs=[["I have 1 curved face, no edges and no vertices.","sphere"],["I have 2 flat faces and 1 curved face.","cylinder"],["I have 1 vertex at the top and a circle at the bottom.","cone"],["I have 6 square faces.","cube"],["I have 5 faces: 4 triangles and 1 square.","square-based pyramid"]];
   const [t,a]=pick(pairs);return {ask:"Which 3D shape am I?",text:t,ans:a,opts:[a,...shuf(Object.keys(P3).filter(x=>x!==a&&!(a==="cube"&&x==="cuboid"))).slice(0,2)],word:true,id:"p3r|"+a};}
  const word=["faces","edges","vertices"][w],ans=[fa,ed,vx][w];
  return {ask:`How many ${word} does a ${k} have?`,svg:D3[k],text:"",ans,opts:[...new Set([ans,ans+1,ans+2,Math.max(0,ans-2),ans+4])].slice(0,3),id:"p3|"+k+w};},
 numwords(d){const a=r(2,9),b=r(2,9),t=d===1?r(0,3):d===2?r(0,6):r(2,8);
  const big=Math.max(a,b),small=Math.min(a,b);
  const L=[
   ()=>({text:`What is the sum of ${a} and ${b}?`,ans:a+b,o:[a+b,Math.abs(a-b)||a+b+2,a*b]}),
   ()=>({text:`Double ${a} is…`,ans:2*a,o:[2*a,a+1,a*a]}),
   ()=>{const e=pick([12,24,36,48,58,70]),o=pick([13,25,37,49,51,77]),od=Math.random()<.5;return {text:`Which number is ${od?"odd":"even"}?`,ans:od?o:e,o:[o,e,od?e+2:o+2]};},
   ()=>({text:`Halve ${2*a}. The answer is…`,ans:a,o:[a,2*a,a+2]}),
   ()=>({text:`What is the difference between ${big+5} and ${small}?`,ans:big+5-small,o:[big+5-small,big+5+small,big-small]}),
   ()=>({text:`What is the product of ${a} and ${b}?`,ans:a*b,o:[a*b,a+b,a*b+a]}),
   ()=>{const n=r(21,98),tens=Math.floor(n/10);return {text:`In ${n}, the digit ${tens} is worth…`,ans:tens*10,o:[tens*10,tens,n]};},
   ()=>({text:`The answer to a multiplication is called the…`,ans:"product",o:["product","sum","difference"]}),
   ()=>({text:`The answer to a subtraction is called the…`,ans:"difference",o:["difference","product","sum"]})];
  const q=L[t]();return {ask:"Maths words",text:q.text,ans:q.ans,opts:[...new Set(q.o.map(String))],word:true,id:"nw|"+q.text};},
 measure(d){const q=pick(MEASURE.filter(x=>x[0]<=d));return {ask:"Measures & time",text:q[1],ans:q[2],opts:q.slice(2),word:true,id:"ms|"+q[1]};}
};
const PLAN=[["shape2d","numwords"],["shape2d","prop2d"],["shape3d","measure"],["prop2d","numwords"],["ALL"],
 ["shape3d","prop3d"],["numwords","measure"],["shape2d","prop3d"],["prop2d","shape3d"],["ALL"],
 ["prop3d","numwords"],["measure","shape2d"],["shape3d","prop2d"],["numwords","prop3d"],["ALL"],
 ["prop3d","measure"],["shape3d","numwords"],["prop2d","prop3d"],["measure","shape3d"],["ALL"],
 ["prop3d","numwords"],["shape2d","measure"],["prop3d","shape3d"],["numwords","prop2d"],["ALL"],
 ["prop3d","measure"],["numwords","shape3d"],["prop2d","prop3d"],["measure","numwords"],["ALL"]];

GALAXY.addSubject({
  id:"mathwords", name:"Maths words", subtitle:"Shapes, faces, edges & more (Cambridge-style)", icon:"📐", lang:"en", speak:"en-GB",
  colors:["#ffd43b","#f59f00","#a35f00"],
  topics:TOPICS, plan:PLAN,
  make(topic,d){const q=GEN[topic](d);q.ans=String(q.ans);q.opts=shuf(q.opts.map(String));return q;}
});
})();
