/* =====================================================================
   CREATURE COLLECTIONS: every cleared planet unlocks one creature.
   Load this file AFTER all subjects. Subjects with their own "collect"
   list (iq.js, times.js) are left as they are.
   C  = all creatures: key:[picture, English name, Монгол нэр]
   SETS = 30 creatures per subject, in planet order (the last is the top prize)
   ===================================================================== */
(function(){
const C={
 // dinosaurs and other prehistoric animals
 trex:["🦖","Tyrannosaurus rex","Тираннозавр рекс"],tarbo:["🦖","Tarbosaurus (Mongolia)","Тарбозавр (Монгол)"],velo:["🦖","Velociraptor (Mongolia)","Велоцираптор (Монгол)"],
 ovi:["🥚","Oviraptor (Mongolia)","Овираптор (Монгол)"],proto:["🦕","Protoceratops (Mongolia)","Протоцератопс (Монгол)"],tri:["🦕","Triceratops","Трицератопс"],
 stego:["🦕","Stegosaurus","Стегозавр"],anky:["🦕","Ankylosaurus","Анкилозавр"],brachio:["🦕","Brachiosaurus","Брахиозавр"],diplo:["🦕","Diplodocus","Диплодок"],
 spino:["🦖","Spinosaurus","Спинозавр"],allo:["🦖","Allosaurus","Аллозавр"],carno:["🦖","Carnotaurus","Карнотавр"],galli:["🦖","Gallimimus (Mongolia)","Галлимимус (Монгол)"],
 theri:["🦖","Therizinosaurus (Mongolia)","Теризинозавр (Монгол)"],deino:["🦖","Deinocheirus (Mongolia)","Дейнохейрус (Монгол)"],para:["🦕","Parasaurolophus","Паразауролоф"],
 pachy:["🦕","Pachycephalosaurus","Пахицефалозавр"],micro:["🪶","Microraptor","Микрораптор"],ptera:["🦅","Pteranodon","Птеранодон"],plesio:["🦕","Plesiosaurus","Плезиозавр"],
 mosa:["🐊","Mosasaurus","Мозазавр"],mega:["🦈","Megalodon","Мегалодон"],mammoth:["🦣","Woolly mammoth","Арслан заан"],saber:["🐅","Sabre-toothed cat","Сэлмэн соёот бар"],dodo:["🦤","Dodo","Додо шувуу"],
 // creatures from myths and stories
 uni:["🦄","Unicorn","Ганц эвэрт"],kraken:["🦑","Kraken","Кракен"],sea:["🐉","Dalangor the sea giant","Далангор, далайн аварга мангас"],
 fire:["🐲","Fire dragon","Галт луу"],ice:["🐉","Ice dragon","Мөсөн луу"],cloud:["🐉","Cloud dragon","Үүлэн луу"],phoenix:["🔥","Phoenix","Галт шувуу Финикс"],
 pegasus:["🐎","Pegasus","Далавчит морь Пегас"],griffin:["🦅","Griffin","Грифон"],garuda:["🦅","Garuda","Хангарди"],mermaid:["🧜","Mermaid","Лусын дагина"],fairy:["🧚","Fairy","Далавчит дагина"],
 genie:["🧞","Genie","Дэнлүүний жинни"],wizard:["🧙","Wizard","Шидтэн"],elf:["🧝","Elf","Элф"],stone:["🗿","Stone giant","Чулуун аварга"],almas:["🦍","Almas (Mongolia)","Алмас (Монгол)"],
 ghost:["👻","Friendly ghost","Найрсаг сүнс"],alien:["👽","Space visitor","Сансрын зочин"],monster:["👾","Space monster","Сансрын мангас"],cyclops:["👁️","Cyclops","Ганц нүдэт аварга"],
 hydra:["🐍","Hydra","Олон толгойт могой"],basil:["🦎","Basilisk","Василиск"],cerb:["🐕","Three-headed dog","Гурван толгойт нохой"],mino:["🐂","Minotaur","Минотавр"],
 kitsune:["🦊","Nine-tailed fox","Есөн сүүлт үнэг"],lion:["🦁","Winged lion","Далавчит арслан"],wolf:["🐺","Blue wolf (Mongolia)","Хөх чоно (Монгол)"],deer:["🦌","Golden deer","Алтан буга"],
 wind:["🐴","Wind horse (Mongolia)","Хийморь (Монгол)"],turtle:["🐢","Island turtle","Арал үүрсэн мэлхий"],whale:["🐋","Sky whale","Тэнгэрийн халим"],octo:["🐙","Giant octopus","Аварга наймаалж"],
 scorp:["🦂","Crystal scorpion","Болор хилэнц"],bat:["🦇","Shadow bat","Сүүдрийн багваахай"],owl:["🦉","Wise owl","Мэргэн шар шувуу"],peacock:["🦚","Rainbow peacock","Солонгон тогос"],
 swan:["🦢","Star swan","Одот хун"],butter:["🦋","Magic butterfly","Шидэт эрвээхэй"],snow:["⛄","Living snowman","Амьд цасан хүн"],tree:["🌳","Talking tree","Ярьдаг мод"],
 rabbit:["🐇","Moon rabbit","Сарны туулай"],frog:["🐸","Golden frog","Алтан мэлхий"],worm:["🪱","Olgoi-Khorkhoi (Mongolia)","Олгой хорхой (Монгол)"]
};
const SETS={
 english:      "ovi owl proto elf wizard tri ghost stego griffin fire velo cyclops galli genie kraken para mino spino cerb phoenix ptera pegasus allo hydra sea brachio lion tarbo uni trex",
 math:         "ovi frog tri stone scorp anky basil stego mino hydra velo cyclops pachy worm carno diplo octo theri kitsune kraken mosa garuda deino almas ice brachio uni tarbo sea trex",
 mongol:       "ovi proto rabbit velo wolf galli deer worm theri garuda tarbo wind deino almas cloud mammoth frog micro turtle fire pegasus tri mermaid lion kraken phoenix brachio uni sea trex",
 mathwords:    "ovi alien pachy stone snow tri cyclops anky turtle monster stego scorp diplo genie ice para basil ptera griffin kraken spino whale carno pegasus phoenix plesio uni mega sea trex",
 prep:         "ovi butter tri fairy uni rabbit swan stego snow cloud brachio deer mermaid peacock pegasus diplo elf turtle dodo fire kitsune para whale genie ice mammoth lion kraken phoenix trex",
 animals:      "ovi dodo frog tri wolf mammoth rabbit stego deer saber turtle micro owl brachio mega ptera kitsune wind plesio kraken lion anky pegasus mosa griffin tarbo uni whale sea trex",
 daily:        "ovi snow butter tri tree swan rabbit stego ghost ice frog brachio fairy peacock fire turtle diplo owl uni cloud mammoth pegasus para mermaid kraken deer wind phoenix sea trex",
 littleenglish:"ovi uni butter tri frog fairy dodo stego owl fire rabbit brachio snow mermaid kraken ghost swan diplo turtle ice pegasus wizard mammoth peacock whale lion para phoenix sea trex",
 memory:       "ovi ghost tri kitsune owl butter stego alien octo monster brachio uni bat elf cloud turtle diplo genie wizard kraken plesio peacock griffin deer fire mammoth pegasus whale sea trex"
};
GALAXY.subjects.forEach(function(s){
  if(s.collect||!SETS[s.id])return;
  const en=s.lang==="en";
  s.collect=SETS[s.id].split(" ").map(function(k){return [C[k][0],C[k][en?1:2]];});
  s.collectTitle=en?"🐉 My creatures":"🐉 Миний амьтад";
  s.collectWord=en?"🎉 New creature:":"🎉 Шинэ амьтан:";
});
})();
