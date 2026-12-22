/* =====================================================================
   SUBJECT: English grammar (original practice questions)
   Each subject file calls GALAXY.addSubject({...}) once.
   Question bank rows: [difficulty 1-3, "sentence with _ blank", correct, wrong, wrong]
   ===================================================================== */
(function(){
const TOPICS={
 helpers:{name:"Helper + verb",icon:"🛠️",tip:"After <b>doesn't, don't, does, can, can't, must, has to, have to</b> use the simple verb: <i>doesn't <b>work</b></i>, <i>can <b>play</b></i>, <i>has to <b>go</b></i>."},
 quantity:{name:"Much / many",icon:"🍎",tip:"Can you count it? <b>many / a few</b> (apples, friends). Can't count it? <b>much / a little</b> (water, money). <b>lots of</b> works for both."},
 prep:{name:"in / on / at",icon:"📅",tip:"<b>at</b> + clock time (at 7 o'clock). <b>on</b> + day (on Monday). <b>in</b> + month, season, year (in May, in winter). Places: in the box, on the table, at school."},
 qwords:{name:"Question words",icon:"❓",tip:"<b>Who</b> = person, <b>What</b> = thing, <b>Where</b> = place, <b>When</b> = time, <b>Why</b> = reason, <b>Whose</b> = owner, <b>Which</b> = choose one, <b>How</b> = the way."},
 past:{name:"Past tense",icon:"⏪",tip:"Yesterday, last week, ago → past. Many verbs change: go→<b>went</b>, eat→<b>ate</b>, take→<b>took</b>, buy→<b>bought</b>, win→<b>won</b>."},
 be:{name:"am / is / are / was",icon:"🔤",tip:"I <b>am</b>, he/she/it <b>is</b>, we/you/they <b>are</b>. Past: I/he/she <b>was</b>, we/you/they <b>were</b>."},
 ing:{name:"-ing words",icon:"🏃",tip:"After <b>like, love, hate, enjoy, good at</b> use -ing: <i>I love <b>reading</b></i>. With <b>Look! / now</b>: <i>is <b>flying</b></i>."},
 compare:{name:"Bigger & best",icon:"🏆",tip:"Two things → <b>-er than</b> (bigger than). The top one → <b>the -est</b> (the biggest). good → better → best."},
 mine:{name:"my / mine / its",icon:"🎒",tip:"<b>my, your, his, her, its</b> + a thing (my bag). <b>mine, yours, his, hers</b> alone (It's mine). <b>its</b> = belongs to it. <b>it's</b> = it is."},
 words:{name:"Word power",icon:"📚",tip:"Read the whole sentence and think: which word makes sense here?"}
};
const BANK = {
 helpers:[
  [1,"My brother _ fish.","doesn't like","doesn't likes","don't likes"],
  [1,"Can your sister _ a kite?","fly","flies","flying"],
  [1,"Fish can _.","swim","swims","swimming"],
  [1,"We _ like rainy days.","don't","doesn't","isn't"],
  [1,"She _ like cold soup.","doesn't","don't","isn't"],
  [1,"My dog can't _ the stairs.","climb","climbs","climbing"],
  [1,"Snakes _ walk.","can't","don't can","aren't"],
  [1,"Does your mum _ in a bank?","work","works","working"],
  [2,"My cousin _ the piano.","plays","can","play"],
  [2,"Grandpa _ chess every evening.","plays","can","is"],
  [2,"My friend can _ the trumpet.","play","plays","playing"],
  [2,"They _ to finish the project today.","have","has","must"],
  [2,"He has _ feed the cat every morning.","to","for","at"],
  [2,"It's very cold. You _ wear a hat.","must","have","has"],
  [2,"Saraa _ eat meat.","doesn't","don't","isn't"],
  [2,"Does he _ Chinese?","speak","speaks","speaking"],
  [2,"My uncle _ on Saturdays.","doesn't work","doesn't works","don't work"],
  [3,"Our team _ to score one more goal.","has","got","is"],
  [3,"My aunt _ to drive to work every day.","has","have","must"],
  [3,"Bilguun _ to wash the dishes.","doesn't want","don't want","doesn't wants"],
  [3,"You must _ your hands before lunch.","wash","to wash","washes"],
  [3,"We _ to wear helmets on our bikes.","have","has","are"],
  [3,"_ she have to go to school on Saturday?","Does","Do","Is"],
  [3,"My neighbour _ tennis on Sundays.","plays","can","play"],
  [3,"He _ ski, but he can skate.","can't","doesn't can","isn't"]
 ],
 quantity:[
  [1,"How _ pencils are in your bag?","many","much","lot"],
  [1,"How _ juice is in the cup?","much","many","few"],
  [1,"She has got _ toys.","lots of","much","a lots of"],
  [1,"_ children like snow.","Many","Much","A little"],
  [1,"How _ sisters have you got?","many","much","lot of"],
  [2,"There isn't _ rice in the pot.","much","many","a few"],
  [2,"I've got _ stickers. Do you want one?","a few","a little","much"],
  [2,"Can I have _ honey, please?","a little","a few","many"],
  [2,"He reads _ books every month.","lots of","much of","a lots"],
  [2,"There are _ cars on the road today.","a lot of","a lot","much"],
  [2,"Are there _ oranges in the fridge?","any","much","an"],
  [2,"We need a _ chairs for the party.","few","little","lot"],
  [3,"We haven't got _ milk left.","much","many","a few"],
  [3,"I need _ potatoes for the soup.","a few","a little","much"],
  [3,"There's only _ soup in the bowl.","a little","a few","many"],
  [3,"How _ salt do you put in it?","much","many","lot"],
  [3,"My dad drinks _ tea every day.","a lot of","many","a few"],
  [3,"How _ homework have you got?","much","many","lots"],
  [3,"There aren't _ people at the lake today.","many","much","a little"],
  [3,"The library has _ books.","lots of","much","a lots of"]
 ],
 prep:[
  [1,"The party is _ Friday.","on","in","at"],
  [1,"School starts _ September.","in","on","at"],
  [1,"The bus leaves _ 8 o'clock.","at","on","in"],
  [1,"The cat is sleeping _ the table.","under","at","of"],
  [1,"There are 12 eggs _ the box.","in","of","at"],
  [2,"It snows a lot _ winter.","in","on","at"],
  [2,"My brother is good _ drawing.","at","in","with"],
  [2,"Please don't be angry _ me!","with","on","for"],
  [2,"Where does your teacher come _?","from","of","at"],
  [2,"The bank is next _ the shop.","to","at","of"],
  [2,"We have music _ Tuesdays.","on","in","at"],
  [3,"Naadam is in the middle _ summer.","of","off","in"],
  [3,"Walk _ the river and you'll see the bridge.","along","into","at"],
  [3,"They went to Japan _ holiday.","on","in","through"],
  [3,"I have lived here _ five years.","for","since","from"],
  [3,"We visit Grandma _ the weekend.","at","by","of"],
  [3,"The airport is 20 kilometres _.","away","from","way"],
  [3,"What's _ TV tonight?","on","in","at"]
 ],
 qwords:[
  [1,"_ is that girl? She's my cousin.","Who","Where","Whose"],
  [1,"_ is your school? It's near the park.","Where","Who","When"],
  [1,"_ is your favourite animal? A horse!","What","Who","Where"],
  [1,"_ old is your brother?","How","What","Who"],
  [2,"_ are you late? The bus was slow.","Why","Who","Which"],
  [2,"_ cake do you want? Chocolate or lemon?","Which","Why","Whose"],
  [2,"_ is this phone? It's Bat's.","Whose","Who's","Who"],
  [2,"_ do you get to the park? On foot.","How","What","Where"],
  [2,"_ do you go to bed? At 9 o'clock.","When","Where","Who"],
  [3,"_ do you usually do after school?","What","Why","Whose"],
  [3,"_ about watching a film tonight?","How","Why","Who"],
  [3,"_ are those people at the door?","Who","Whose","Which"],
  [3,"_ water do you drink every day?","How much","How many","How"],
  [3,"_ apples did you buy?","How many","How much","How old"]
 ],
 past:[
  [1,"Last Sunday we _ to the park.","went","go","goes"],
  [1,"They _ to the mountains last summer.","went","will go","go"],
  [1,"I _ a sandwich for breakfast yesterday.","ate","eat","eated"],
  [2,"Mum _ a photo of the sunset.","took","takes","taked"],
  [2,"Yesterday Dad _ a new bike.","bought","buy","buyed"],
  [2,"We _ our cousins last weekend.","visited","visit","visiting"],
  [2,"Our class has _ the football cup!","won","win","winning"],
  [2,"Long ago, people _ in gers all year.","lived","live","living"],
  [3,"Did you finish your homework? Yes, I _.","did","do","finished"],
  [3,"She _ a postcard to her grandma yesterday.","wrote","writed","writes"],
  [3,"He knows the story. He _ the book before.","has read","read","reading"],
  [3,"We _ a rabbit in the garden yesterday.","saw","seed","see"],
  [3,"I _ my hat on the bus this morning!","left","leaved","leave"],
  [3,"They _ basketball after school yesterday.","played","play","plaied"]
 ],
 be:[
  [1,"_ she your sister?","Is","Are","Am"],
  [1,"_ they at school?","Are","Do","Is"],
  [1,"I _ tired. I want to play!","am not","not am","don't"],
  [1,"Tom _ at the park.","isn't","aren't","don't"],
  [2,"Where _ they yesterday?","were","was","are"],
  [2,"Where _ he last Saturday?","was","were","is"],
  [2,"Bat _ at school yesterday. He was ill.","wasn't","weren't","were"],
  [2,"There _ any bread in the kitchen yesterday.","wasn't","weren't","isn't"],
  [3,"Where is Anu? _ in her room?","Is she","She is","Are you"],
  [3,"_ cold and windy tomorrow.","It will be","It's","It will"],
  [3,"Who _ those boys on the bus?","are","is","was"],
  [3,"My grandparents _ in Darkhan last week.","were","was","are"]
 ],
 ing:[
  [1,"I really like _ comics.","reading","read","to reading"],
  [1,"Dad is _ the car.","washing","doing","brushing"],
  [1,"He is _ a horse now.","riding","driving","doing"],
  [1,"My sister hates _ up early.","waking","wakes","wake"],
  [2,"Look! The bird _ over the house.","is flying","flies","fly"],
  [2,"Do you want to go _ tomorrow?","skating","skate","to skate"],
  [2,"My dad is good at _ bikes.","fixing","fix","fixed"],
  [2,"I love _ songs.","singing","sing","sings"],
  [3,"They don't want _ home yet.","to go","going","go"],
  [3,"Listen! The baby _.","is crying","cries","cry"],
  [3,"She often _ to the radio in the car.","listens","listening","listen"],
  [3,"My friend enjoys _ puzzles.","doing","do","does"]
 ],
 compare:[
  [1,"My dad is _ than my mum.","taller","tallest","more tall"],
  [1,"She is the _ singer in our class.","best","bestest","gooder"],
  [1,"A horse is _ than a cat.","bigger","big","biggest"],
  [2,"Take this bag. It's _ than that one.","lighter","light","lightest"],
  [2,"January is the _ month of the year here.","coldest","colder","cold"],
  [2,"My cousin is younger than _.","me","I","she"],
  [3,"Maths is _ than English for me.","easier","easyer","more easy"],
  [3,"The turtle walks very _.","slowly","slow","very slow"],
  [3,"That was the _ day of my holiday!","worst","baddest","worse"],
  [3,"A plane is _ than a train.","faster","fastest","more fast"]
 ],
 mine:[
  [1,"This pencil is _.","mine","my","me"],
  [1,"Is this hat _?","yours","your","you"],
  [1,"This is my brother. _ name is Temuulen.","His","He","Her"],
  [2,"_ dog is very big.","Bat's","Bats","Bats'"],
  [2,"The bird is in _ nest.","its","it's","his"],
  [2,"The cat is licking _ paw.","its","it's","his"],
  [2,"Are these gloves _?","yours","your","my"],
  [3,"The red pens are mine and the blue _ are Anu's.","ones","one","they"],
  [3,"Those aren't your books. _ are on the desk.","Yours","Your","You"],
  [3,"Is this Saraa's bag? Yes, it's _.","hers","her","she"]
 ],
 words:[
  [1,"It's very sunny. Wear your _.","sunglasses","umbrella","gloves"],
  [1,"Camels live in the _.","desert","sea","jungle"],
  [1,"You cut paper with _.","scissors","a spoon","a cup"],
  [1,"Fish live in _.","water","trees","sand"],
  [1,"When you are sad, you sometimes _.","cry","laugh","jump"],
  [1,"Horses run on the _.","steppe","sea","moon"],
  [2,"You need a _ to travel to another country.","passport","pillow","plate"],
  [2,"Mum _ soup for dinner.","cooks","grows","draws"],
  [2,"There is ice everywhere. It's _.","freezing","hot","sunny"],
  [2,"I don't like the dark. I'm _ of it.","afraid","happy","tired"],
  [2,"_ is a fruit.","A banana","A carrot","Bread"],
  [3,"Dorj is very _; he always helps everyone.","kind","lazy","noisy"],
  [3,"Please _ the window. It's cold.","close","open","break"],
  [3,"I need my _ for the maths lesson.","ruler","pillow","toothbrush"],
  [3,"My sister _ coins from different countries.","collects","plays","cooks"]
 ]
};
const PLAN=[
 ["words","be"],["helpers","be"],["quantity","words"],["prep","qwords"],["ALL"],
 ["helpers","ing"],["quantity","mine"],["past","prep"],["compare","qwords"],["ALL"],
 ["helpers","quantity"],["be","past"],["prep","ing"],["mine","compare"],["ALL"],
 ["helpers","qwords"],["quantity","past"],["prep","words"],["ing","be"],["ALL"],
 ["helpers","mine"],["quantity","compare"],["past","qwords"],["prep","ing"],["ALL"],
 ["helpers","quantity"],["be","words"],["past","mine"],["helpers","prep"],["ALL"]
];
GALAXY.addSubject({
  id:"english", name:"English", subtitle:"Grammar & words", icon:"🔤", lang:"en",
  colors:["#4dabf7","#1c7ed6","#0b4f8a"], speak:"en-GB",
  topics:TOPICS, plan:PLAN,
  make(topic,d,used){
    const all=BANK[topic].map((q,i)=>({id:topic+"-"+i,d:q[0],text:q[1],ans:q[2],opts:[q[2],q[3],q[4]]}));
    let pool=all.filter(q=>q.d===d&&!used.has(q.id));
    if(!pool.length) pool=all.filter(q=>!used.has(q.id));
    if(!pool.length) pool=all;
    const q=pool[Math.floor(Math.random()*pool.length)];
    return {id:q.id,text:q.text,ans:q.ans,opts:q.opts,blank:true};
  }
});
})();
