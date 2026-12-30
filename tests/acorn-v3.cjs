// npm install --no-save @napi-rs/canvas
// node tests/acorn-v3.cjs
// DOM and remote writes are simulated. Run the two-device check in ACORN-SAVE.md separately.
const fs=require('fs'),vm=require('vm'),{createCanvas}=require('@napi-rs/canvas');
function node(){
 let cls=new Set();
 return {click(){this.onclick()},style:{setProperty(){}},children:[],dataset:{},classList:{add(...c){c.forEach(k=>cls.add(k))},remove(...c){c.forEach(k=>cls.delete(k))},toggle(){},contains(k){return cls.has(k)}},appendChild(c){this.children.push(c);if(this.children.length>5&&this.fx)this.children.shift()},querySelector:node,querySelectorAll:()=>[],append(){},replaceWith(){},prepend(){},remove(){},addEventListener(){},cloneNode:node,getContext:()=>createCanvas(240,400).getContext('2d')}
}
const registry={},data={};
(async()=>{const context={Image:class{},window:node(),document:{...node(),querySelector:k=>{if(!registry[k]){registry[k]=node();registry[k].fx=k==='#fx'}return registry[k]},createElement:k=>k==='canvas'?createCanvas(1,1):node()},localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},performance,console,location:{href:'file:///Index.html'},setTimeout(){},clearTimeout(){},requestAnimationFrame(){},createCanvas,fs};
const game=fs.readFileSync(require('path').join(__dirname,'../acorn-knight.html'),'utf8').split('<script>').at(-1).split('</script>')[0];
await vm.runInNewContext(game+'\n('+checks.toString()+')()',context)
})();
function checks(){
const tiles=new Set();
for(let z=0;z<20;z++)for(let s=0;s<3;s++){
 const tile=jewel31({z,s});
 if(tile.width!==24||tile.height!==24)throw Error('tile size');
 tiles.add(tile.toBuffer('image/png').toString('base64'))
}
if(tiles.size!==60)throw Error('duplicate tile');
renderTitle(createCanvas(240,210).getContext('2d'));
const menu=showChoices;
let cards31;
showChoices=(title,sub,cards)=>{cards31=cards};
$('#townKnight').click();cards31[1].pick();
if(townHero()!=='mage'||SCREEN!=='title')throw Error('town selection');
const starter=profile.bag[0];
const spare={...starter,uid:'test',z:1,lock:false};
profile.bag.push(spare);
if(!wear32(spare))throw Error('new gear');
switchHero32('knight');
if(equipped()[0]!==starter||!protected32(spare))throw Error('hero preset');
switchHero32('mage');
if(equipped()[0]!==spare)throw Error('load previous preset');
wear32(starter);
spare.star=true;
if(discard32([starter,spare]))throw Error('favorite lost');
spare.star=false;
if(discard32([starter,spare])!==1||profile.bag.length!==1)throw Error('salvage');
$('#townVault').click();atlas31(village);
if(cards31.length!==60)throw Error('gallery');
$('#btn-new').click();cards31[0].pick();
if(G.hero!=='mage'||G.ancient[0].uid!=='starter')throw Error('loadout');
showChoices=menu;
toMap();
const frame=createCanvas(240,400),ctx=frame.getContext('2d');
startBattle('elite',3);renderBattle(ctx);syncControls();
console.log((()=>{
 const check=(v,m)=>{if(!v)throw Error(m)};
 for(const kind of ['battle','elite']){
 startBattle(kind,2);const total=kind==='battle'?2:3, w=G.wins;
 for(let i=1;i<=total;i++){
 syncControls();if(!$('#round31').dataset.title.includes(i+' / '+total+' 라운드'))throw Error('round display');
 check(B.wave===i&&B.waves===total&&G.wins===w,'round count');
 B.charge=21;B.enemies.forEach(e=>e.hp=0);victory();victory();
 for(let j=0;j<49;j++)updateBattle();
 check(B.charge===21,'charge')
 }
 check(G.wins===w+1,'reward once')
 }
 for(let z=0;z<20;z++){
 G.ancient=[0,1,2].map(s=>({s,z,q:4,opts:[[0,5],[1,4],[2,8],[3,10]]}));
 startBattle('boss',2,true);if(!$('#round31').dataset.title.includes('보스'))throw Error('boss display');fire();
 for(let j=0;j<500&&B.phase==='shot';j++){tick++;updateBattle();if(j%25===0)renderBattle($('#cv-battle').getContext('2d'))}
 }
 const loadGear=ids=>{
  G.ancient=ids.map((z,s)=>({z,s,q:0,opts:[]}));
  startBattle('battle',2,true);fire();
 };
 for(const [ids,name] of sets33){
  loadGear(ids);check(combo33(kit())[1]===name,'set '+name);
  renderBattle(ctx);
 }
 const pin34=(x=110)=>({x,y:240,r:3,type:'n',alive:true});
 G.ancient=[starter];
 startBattle('battle',0,true);
 const oldAim={...B.aim};
 lens35(true);fire();check(B.phase==='aim','lens fired');
 const target=B.pegs.find(p=>p.risk==='aim')||B.pegs[0];
 inspect35(target);check($('#modal').classList.contains('open'),'inspect');
 $('#resume35').click();check(!B.inspect35&&!B.pressed&&B.aim.x===oldAim.x,'resume');
 fire();lens35(true);
 const shotTime=B.shotTick;updateBattle();check(B.shotTick===shotTime,'inspect during shot');
 lens35(false);
 B.element='impact';B.orb={id:'pebble',lvl:1};
 const crowBall=B.balls[0],firstPin=pin34(),secondPin=pin34(130);
 B.pegs=[firstPin,secondPin];
 impact34(crowBall,firstPin,[secondPin]);check(!secondPin.coat,'plain pebble applied a layer');
 infuse34(firstPin,'ice');impact34(crowBall,firstPin,[secondPin]);check(B.k33.seen.has('쇄빙'),'pebble disabled shatter');
 contact33({child:true},firstPin);contact33(crowBall,{type:'u'});
 check(B.k33.n===0,'crown credited bumper or child');
 const victim=frontEnemy();victim.armor=0;victim.hp=victim.maxHp=100;
 const beforeThorns=B.k33.direct['쇄빙']?.hp;
 for(let i=1;i<=15;i++){
  contact33(crowBall,firstPin);
  const hp=victim.hp;
  for(let j=0;j<13;j++)advanceThorns36(B);
  check(victim.hp===hp,'early thorn damage');
  advanceThorns36(B);
  check(victim.hp===100-(B.k33.direct['가시 왕관']?.hp||0)&&B.k33.direct['쇄빙']?.hp===beforeThorns,'instant damage not deferred');
  check((B.k33.direct['가시 왕관']?.hp||0)===(i>=12?15:Math.floor(i/3)*3),'thorn threshold '+i)
 }
 check(B.k33.spikes35.length===4&&secondPin.coat==='leaf','storm');
 renderBattle(ctx);
 for(let i=1;i<=40;i++){
  B.hits=i;B.crit=i%2===0;B.bonus=i/31;B.aimHit=i%3===0;B.jackpot=i%7===0;
  const total=shotDamage(true);
  check(total===B.last35.rows.reduce((a,r)=>a+r[1],0),'damage accounting');
  check(B.last35.thorns<=15&&B.last35.thorns>=0,'cap')
 }
 check(B.last35.thorns===15&&!B.last35.rows.some(r=>r[0]==='가시 왕관'),'double counted');
 loadGear([0]);
 const [left,right]=B.enemies.slice().sort((a,b)=>a.x-b.x);
 B.enemies=[left,right];left.hp=2;left.armor=0;left.noSplit=true;
 right.hp=10;right.armor=2;right.noSplit=true;
 for(let i=0;i<6;i++)contact33(B.balls[0],firstPin);
 lens35(true);updateBattle();check(!B.k33.spikes35[0].age,'paused damage');lens35(false);
 B.balls=[];B.freeze=0;
 for(let i=0;i<14;i++)updateBattle();
 check(left.hp===0&&right.hp===9&&right.armor===0&&B.last35.thorns===3&&B.last35.armor===2,'retarget, armor, final projectile');
 loadGear([0]);
 const last=frontEnemy();B.enemies=[last];last.hp=1;last.armor=0;last.noSplit=true;
 for(let i=0;i<3;i++)contact33(B.balls[0],firstPin);
 B.skipAvailable=true;forceNextOrb();
 check(last.hp===0&&B.phase==='resolve'&&B.last35.total===0&&B.last35.thorns===1,'thorn finish');
 gearInfo35(starter);closeModal();report35();closeModal();
 openHelp();$('#renew35').click();syncControls();check(profile.guides35.length===1,'first hint');
 for(let j=0;j<10;j++)syncControls();check(profile.guides35.length===1,'repeated tip');
 const dummy37=ids=>{
  loadGear(ids);const target=frontEnemy();
  B.enemies=[target];target.maxHp=target.hp=300;target.armor=0;target.noSplit=true;
  return target
 };
 const contacts37=n=>{for(let j=0;j<n;j++)contact33(B.balls[0],pin34())};
 const laser=dummy37([11,18,14]);
 G.ancient[0].q=3;B.hits=10;
 const charge0=B.charge;
 contacts37(2);check(laser.hp===298,'immediate laser');
 contacts37(4);
 check(laser.hp===294&&B.k33.fireballs.length===1,'launched dragon');
 lens35(true);updateBattle();check(!B.k33.fireballs[0].age,'paused fireball');lens35(false);
 for(let j=0;j<11;j++)advanceAttacks37(B);
 check(laser.hp===294,'early fireball');renderBattle(ctx);advanceAttacks37(B);
 check(laser.hp===290,'fireball hit');
 contacts37(6);
 check(laser.hp===268&&B.k33.direct['뇌신 강림'].hp===10&&B.k33.direct['전설 핵'].hp===6,'set and core');
 contacts37(6);advanceAttacks37(B,true);
 check(laser.hp===260&&B.k33.direct['아기 용'].hits===3&&B.charge===charge0,'multi source limit');
 const result=shotDamage(true);report35();closeModal();
 check(!B.last35.rows.some(r=>r[0]==='기타 고정 피해')&&laser.hp===260,'separate ledger');
 endShot();check(B.dispVal===result,'shot total changed');
 for(let i=0;i<70&&laser.hp===260;i++){tick++;updateBattle()}
 check(laser.hp===260-result,'direct damage counted twice');
 const storm=dummy37([11]);
 wake34(B.balls[0],pin34());check(storm.hp===297,'first lightning');
 B.balls=[];B.freeze=0;
 for(let i=0;i<18;i++)updateBattle();
 check(B.phase==='resolve'&&storm.hp===291&&B.last35.direct['천둥폭풍'].hits===3,'last lightning');
 for(const [z,amount] of [[4,7],[5,5]]){
  const enemy=dummy37([z]);wake34(B.balls[0],pin34());
  check(enemy.hp===300-amount,'instant awakening '+z)
 }
 const fireTarget=dummy37([4,17]);const hot=pin34();B.k33.echo.set(hot,'lava');contact33(B.balls[0],hot);
 check(fireTarget.hp===295,'lava');
 for(let j=0;j<10;j++){const q=pin34();B.k33.marks.add(q);contact33(B.balls[0],q)}
 check(fireTarget.hp===283&&B.k33.direct['작은 태양'].hits===6,'solar limit');
 const buff=dummy37([17,18,15]);contacts37(12);
 check(buff.hp===300&&B.bonus>.35,'multiplier only');
 const shield=dummy37([11]);shield.armor=3;contacts37(4);
 check(shield.armor===0&&shield.hp===299&&B.k33.direct['인공위성'].armor===3,'laser armor');
 const boss=dummy37([11]);boss.scale=4;boss.hp=150;contacts37(2);
 check(boss.hp===149&&boss.overflow===1&&B.k33.direct['인공위성'].bank===1,'boss phase');
 const stop=dummy37([11]);stop.hp=2;contacts37(2);for(let i=0;i<6&&B.phase==='shot';i++)updateBattle();
 check(B.directClear&&B.phase==='resolve'&&B.last35.total===0&&B.last35.direct['인공위성'].hp===2,'early kill');
 const savedRelics37=G.relics;G.relics=['rune50'];
 const spear=dummy37([]);B.hits=19;triggers37();check(spear.hp===300,'early spear');
 B.hits=20;triggers37();triggers37();check(spear.hp===280,'spear once');
 G.relics=savedRelics37;
 const electric=dummy37([]),other={...electric,x:186};B.enemies.push(other);B.sets.lightning=6;
 B.hits=9;triggers37();check(electric.hp===300,'before milestone');
 B.hits=21;triggers37();triggers37();
 check(electric.hp===284&&other.hp===284,'group lightning');
 finishFlight();check(electric.hp===284&&other.hp===284,'bonus repeated at settlement');
 const dmg37={대화재:1,감전:1,쇄빙:1,열충격:5,'전자 폭풍':3,일식:3,과부하:3,산불:1,초전도:2};
 for(const [a,b,name] of reactions){
  const foe=dummy37([]);B.element=b;
  const q=pin34(),next=pin34(128);B.pegs=[q,next];
  infuse34(q,a);infuse34(q,a);infuse34(q,a);infuse34(q,a);
  check(q.depth===3&&match34(b,a).name===name,'stack '+name);
  const charge=B.charge;
  impact34(B.balls[0],q,[next]);
  check(B.reactions===1&&B.k33.seen.has(name)&&!q.coat&&next.alive&&B.charge===charge,'reaction '+name);
  check(foe.hp===300-(dmg37[name]||0),'immediate reaction '+name);
  react34(B.balls[0],q,[a,b],1);check(foe.hp===300-(dmg37[name]||0),'duplicate '+name);
  drawField34(ctx)
 }
 loadGear([2]);B.element='impact';
 const twin=pin34();infuse34(twin,'ice');infuse34(twin,'fire');infuse34(twin,'leaf');
 check(twin.second==='fire'&&pair34(twin,B.element)[1]==='fire','prepared pair priority');
 impact34({child:true},twin,[]);check(!B.reactions&&twin.coat==='ice','no child reaction');
 for(let i=0;i<5;i++){
  const q=pin34();infuse34(q,'ice');impact34(B.balls[0],q,[])
 }
 check(B.reactions===3&&B.k33.revives===5,'reaction limit');
 for(const [id,el] of Object.entries(cores34)){
  loadGear([Number(id)]);B.element='impact';B.shotTick=15;
  for(let i=0;i<10;i++){
   const q=pin34();infuse34(q,el);impact34(B.balls[0],q,[]);B.shotTick++
  }
  check(B.k33.awake===22&&B.k33.meter===8,'one awakening '+el);
  renderBattle(ctx)
 }
 loadGear([2]);B.element='fire';
 const iceBall=B.balls[0],frozen=pin34(iceBall.x+17);frozen.y=iceBall.y;
 B.pegs=[frozen];tick3(iceBall,0);
 check(frozen.coat==='ice'&&frozen.alive&&!B.hits,'ice orbit');
 onPegHit(iceBall,frozen);
 check(B.k33.seen.has('열충격')&&frozen.regen===11,'orbit + fire');
 for(let i=0;i<18;i++){tick++;updateBattle()}
 check(frozen.alive,'ice restoration');
 loadGear([]);B.tuned={...B.tuned,chain:true};B.reactions=1;B.zapDepth=1;
 addHits(1,120,210);check(B.hits===.6,'chain after reaction');
 B.zapDepth=0;addHits(1,120,210);check(B.hits===1.6,'direct hit');
 loadGear([4]);
 const ball=B.balls[0], peg={x:ball.x+17,y:ball.y,alive:true,type:'n'};
 B.pegs=[peg];tick3(ball,0);
 check(peg.alive&&B.k33.marks.has(peg)&&!B.k33.n&&!B.hits,'orbit cannot hit remotely');
 contact33({child:true},peg);
 check(!B.k33.n&&!B.k33.direct['작은 태양'],'child triggered effects');
 contact33(ball,peg);
 check(B.k33.n===1&&B.k33.direct['작은 태양'].hp===2,'marked impact');
 loadGear([13,13,15]);
 B.pegs=Array.from({length:12},(_,x)=>({type:'n',x,y:220,alive:false}));
 restore33(12);restore33(12);
 check(B.k33.revives===7&&B.k33.echo.size===7,'regen cap');
 for(let i=0;i<12;i++)contact33(B.balls[0],B.pegs[i]);
 copy33(B.balls[0],1,1);
 check(B.balls.filter(o=>o.echo33).length===1,'copy cap');
 loadGear([19]);B.shotTick=5;
 const main=B.balls[0];hand33({x:main.x,y:main.y+10});hand33({x:main.x,y:main.y-10});
 check(main.vy<0&&B.k33.pushed,'one manual push per shot');
 toMap();G.gold=9999;resume3(0);check(G.gold!==9999,'resume');
 startBattle('boss',5,true);loot3('boss',()=>toMap());const n=profile.bag.length;check(available3()>=2,'ring unlock');
 $('#take3').click();loot3('boss',()=>{});check(profile.bag.length===n,'dupe');
 const originalWear=JSON.stringify(profile.wear);
 training();$('#practiceGear').value='core2';$('#pair').value='';$('#trainer').value='knight';$('#trial').value='fire';$('#arenaChoice').value='0|';
 $('#testPlay').click();check(kit()[0].z===2&&JSON.stringify(profile.wear)===originalWear,'trial gear');
 comboGuide();elementGuide();
 return 'direct hits, projectiles, boss phase, crown, inspection, damage breakdown, tips, rounds, gear, resume, loot, reactions, awakenings and training ok'
 })());
return (async()=>{
 let server=null;client3={d:{runTransaction:async(_,f)=>{const value=f(server);if(value)server=value;return {committed:!!value}},serverTimestamp:()=>123}};
 cloud={key:'mock',user:{email:'fixture'}};pending3=true;await push3();if(server.rev!==1)throw Error('push');profile.nuts=123;pending3=true;await push3();if(JSON.parse(server.body).nuts!==123)throw Error('save');
 server.rev++;pending3=true;await push3();if(!conflict3)throw Error('conflict');
 return 'sync ok'
 })().then(console.log)
}
