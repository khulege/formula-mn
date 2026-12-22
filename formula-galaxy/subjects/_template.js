/* =====================================================================
   TEMPLATE FOR A NEW SUBJECT  (this file is not loaded; copy it)
   1. Copy to subjects/<name>.js and fill it in.
   2. Add  <script src="subjects/<name>.js"></script>  in index.html
      next to the other subject lines.
   The game engine does the rest: 30 planets, stars, ranks, boss levels,
   skill bars, mistake review and progress saving.
   ===================================================================== */
(function(){
const TOPICS={
  // key: { name shown to the child, icon, tip shown after a wrong answer (may use <b>) }
  animals:{name:"Амьтад",icon:"🐎",tip:"Тайлбар энд."},
  plants:{name:"Ургамал",icon:"🌱",tip:"Тайлбар энд."}
};
// Fixed questions: [difficulty 1-3, question text, correct answer, wrong, wrong(, wrong)]
// Put _ in the text to show it as a fill-in blank (set blank:true below).
const BANK={
  animals:[[1,"Морь хэдэн хөлтэй вэ?","4","2","6","8"]],
  plants:[[1,"Ургамалд юу хэрэгтэй вэ?","Ус, нар","Чулуу","Цас","Элс"]]
};
// Focus topics for planets 1..30 ("ALL" = every topic, used on boss planets 5,10,...).
const PLAN=Array.from({length:30},(_,i)=>(i+1)%5===0?["ALL"]:[Object.keys(TOPICS)[i%Object.keys(TOPICS).length]]);

GALAXY.addSubject({
  id:"science",                 // unique, never change it later (progress is saved under it)
  name:"Байгаль ухаан", subtitle:"Амьтан, ургамал", icon:"🔬",
  lang:"mn",                    // "mn" or "en" for the buttons and messages
  colors:["#ffa94d","#f76707","#a33e00"],
  // speak:"en-GB",             // optional: read-aloud button (English subjects)
  topics:TOPICS, plan:PLAN,
  // make() returns one question. used = ids already in this level (avoid repeats).
  make(topic,d,used){
    const all=BANK[topic].map((q,i)=>({id:topic+"-"+i,d:q[0],text:q[1],ans:q[2],opts:q.slice(2)}));
    let pool=all.filter(q=>q.d===d&&!used.has(q.id)); if(!pool.length) pool=all.filter(q=>!used.has(q.id)); if(!pool.length) pool=all;
    const q=pool[Math.floor(Math.random()*pool.length)];
    return {id:q.id,text:q.text,ans:q.ans,opts:q.opts,word:true /* word:true = long text question */};
  }
});
})();
