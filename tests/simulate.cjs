const fs = require('fs'), vm = require('vm');
const source = fs.readFileSync('app.js','utf8');
class Element {
 constructor(){this.children=[];this.style={};this.hidden=false;this.listeners={};this.width=400;this.height=700;this.textContent='';this.classList={add(){},remove(){}};}
 addEventListener(name,fn){this.listeners[name]=fn;}
 setAttribute(name,value){this[name]=value;}
 append(...items){this.children.push(...items);}
 appendChild(item){this.children.push(item);}
 replaceChildren(...items){this.children=[...items];}
 querySelector(sel){if(!this.nodes)this.nodes={};return this.nodes[sel] ||= new Element();}
 getContext(){return {};}
 getBoundingClientRect(){return {width:400,height:700};}
 focus(){}
}
function simulation(seed, strategy){
 let randomSeed=seed;const math=Object.create(Math);math.random=()=>{randomSeed=(randomSeed*1664525+1013904223)>>>0;return randomSeed/4294967296;};
 const elements={};const document={querySelector:s=>elements[s] ||= new Element(),createElement:()=>new Element(),addEventListener(){},hidden:false};
 const window={addEventListener(){},setTimeout(){return 1;},SHOP_CATALOG:[{id:'test_body',name:'테스트 장갑',slot:'body',price:60,color:'#ff0000',description:'테스트'}]};const storageValues={};const localStorage={getItem(key){return storageValues[key]??null},setItem(key,value){storageValues[key]=String(value)}};
 const context=vm.createContext({document,window,localStorage,Image:class {addEventListener(){}},PixelArt:{sprite(){}},Math:math,console,devicePixelRatio:1,requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){}});
 vm.runInContext(fs.readFileSync('drop-config.js','utf8'),context);vm.runInContext(source,context);vm.runInContext("start('rank')",context);
 if(seed===1&&strategy==='damage'){
   const assert=require('assert');
   const intro=vm.runInContext('app',context).children.find(child=>child.className==='startup-intro');assert(intro,'startup appears');assert.strictEqual(elements['.content'].inert,true);intro.querySelector('.intro-skip').listeners.click();assert.strictEqual(elements['.content'].inert,false,'skip restores lobby interaction');
   vm.runInContext("launch('normal',true)",context);const story=vm.runInContext('storyDialog',context);let training=vm.runInContext('state',context);assert.strictEqual(story.hidden,false);assert.strictEqual(training.paused,true);assert(story.querySelector('#story-text').textContent.includes('관제탑'));story.querySelector('.story-next').listeners.click();story.querySelector('.story-next').listeners.click();assert(story.querySelector('#story-text').textContent.includes('가상 패드'));assert.strictEqual(story.querySelector('.story-next').hidden,true);assert.strictEqual(vm.runInContext('tutorial.phase',context),'move');story.querySelector('.story-next').listeners.click();assert.strictEqual(vm.runInContext('tutorial.phase',context),'move','action cannot be skipped with next');vm.runInContext("heldKeys.add('d');updateTutorial(.2)",context);assert.strictEqual(vm.runInContext('tutorial.phase',context),'bomb');const tutorialScreen=vm.runInContext('overlay',context);tutorialScreen.querySelector('.bomb-button').listeners.click();assert.strictEqual(vm.runInContext('tutorial.phase',context),'collect');assert.strictEqual(training.bombs,3);training.x=training.drops[0].x;training.y=training.drops[0].y;vm.runInContext('updateTutorial(.016)',context);assert.strictEqual(vm.runInContext('tutorial.phase',context),'upgrade');const practicePanel=vm.runInContext('panel',context);const practiceBox=practicePanel.children[0];assert.strictEqual(practiceBox.children[2].children.length,3);practiceBox.children[2].children[0].listeners.click();assert.strictEqual(vm.runInContext('tutorial.phase',context),'dialog');assert.strictEqual(story.hidden,false);story.querySelector('.story-next').listeners.click();const real=vm.runInContext('state',context);assert.notStrictEqual(real,training);assert.strictEqual(real.t,0);assert.strictEqual(real.level,1);assert.strictEqual(real.bombs,3);assert.strictEqual(real.score,0);assert.strictEqual(real.paused,false);assert.strictEqual(real.storyEnabled,true);
   vm.runInContext("launch('normal')",context);assert.strictEqual(story.hidden,false,'unchecked tutorial returns');story.querySelector('.tutorial-hide').checked=true;story.querySelector('.story-skip').listeners.click();assert.strictEqual(vm.runInContext('state.level',context),1);vm.runInContext("launch('normal')",context);assert.strictEqual(story.hidden,true,'checked skip hides subsequent tutorial');vm.runInContext("launch('normal',true)",context);assert.strictEqual(story.querySelector('.tutorial-hide').checked,true);story.querySelector('.tutorial-hide').checked=false;story.querySelector('.story-skip').listeners.click();vm.runInContext("launch('normal')",context);assert.strictEqual(story.hidden,false,'unchecking re-enables tutorial');story.querySelector('.story-skip').listeners.click();vm.runInContext("start('rank')",context);
   const recipes=vm.runInContext('hiddenRecipes',context);
   assert.strictEqual(recipes.length,4);
   for(const recipe of recipes){assert.strictEqual(recipe.ingredients.length,5);const groups={main:['rate','spread','power','cross','cannon'],aux:['orbit','missile','pulse','rail','lightning','drone','blade'],utility:['auxpower','magnet','repair']};assert.strictEqual(recipe.ingredients.filter(id=>groups.main.includes(id)).length,2);assert.strictEqual(recipe.ingredients.filter(id=>groups.aux.includes(id)).length,1);assert.strictEqual(recipe.ingredients.filter(id=>groups.utility.includes(id)).length,2);const levels={};for(const id of recipe.ingredients)levels[id]=2;assert(vm.runInContext('recipeMet',context)(recipe,levels));levels[recipe.ingredients[0]]=1;assert(!vm.runInContext('recipeMet',context)(recipe,levels));}
   const initial=vm.runInContext('state',context);
   Object.assign(initial.weaponLevels,{spread:2,rate:2,missile:2,magnet:2,auxpower:2});vm.runInContext('updateHiddenSkills()',context);assert(initial.activeSkills.includes('guided'));assert(initial.skillFlash>0);vm.runInContext('updateHiddenSkills()',context);assert.strictEqual(initial.activeSkills.filter(x=>x==='guided').length,1);initial.enemies=[{x:200,y:100,hp:100,maxHp:100,speed:0,r:12,kind:'scout',phase:0}];initial.spawn=100;initial.missileTimer=0;vm.runInContext('update(1/60)',context);assert.strictEqual(initial.bullets.filter(b=>b.missile).length,2,'guided recipe should fire two missiles');assert(initial.skillEffects.length>0);vm.runInContext('openRecipes()',context);assert.strictEqual(initial.paused,true);const recipeBox=vm.runInContext('panel',context).children[0];const recipeList=recipeBox.children[2];assert.strictEqual(recipeList.children.length,4);assert.strictEqual(recipeList.children[0].children[1].children.length,9);const owned=recipeList.children[0].children[1].children[0];const unowned=recipeList.children[1].children[1].children[2];assert(owned.className.includes('selected'));assert(owned.className.includes('met'));assert(!unowned.className.includes('selected'));assert.strictEqual(recipeList.children[0].children[0].children[1].textContent,'발동 중');recipeBox.children[3].listeners.click();assert.strictEqual(initial.paused,false);
   vm.runInContext("start('rank')",context);
   const fresh=vm.runInContext('state',context);assert.strictEqual(fresh.activeSkills.length,0);
   const state=vm.runInContext('state',context);
   state.loadout={main:['rate','spread','power'],aux:['missile'],utility:['magnet','auxpower']};
   Object.assign(state.weaponLevels,{rate:1,spread:1,power:1,missile:1,magnet:1,auxpower:1});state.hp=50;state.xp=state.need;
   vm.runInContext('levelUp()',context);
   const panelElement=vm.runInContext('panel',context);const upgradeBox=panelElement.children[0];const optionCards=upgradeBox.children[2].children;
   assert.strictEqual(optionCards.length,3);upgradeBox.children[3].listeners.click();assert.strictEqual(state.paused,true);const hiddenBox=panelElement.children[0];hiddenBox.children[3].listeners.click();assert.strictEqual(panelElement.children[0],upgradeBox);assert.strictEqual(upgradeBox.children[2].children,optionCards);assert.strictEqual(state.paused,true);
   const xpRequired=vm.runInContext('xpRequired',context);for(let level=1;level<50;level++)assert(xpRequired(level+1)>xpRequired(level));
   const allowed=['연사 모듈','분열탄','주무기 화력','추적 미사일','에너지 자석','보조 화력'];
   assert(optionCards.length>0);for(const card of optionCards)assert(allowed.some(name=>card['aria-label'].includes(name)),'full slots must not offer new items');
   const missileCard=optionCards.find(card=>card['aria-label'].includes('추적 미사일'));if(missileCard){missileCard.listeners.click();assert.strictEqual(state.weaponLevels.missile,2);assert.strictEqual(state.loadout.aux.length,1);}
   vm.runInContext("start('rank')",context);
   const maxState=vm.runInContext('state',context);maxState.loadout={main:['rate','spread','power'],aux:['missile'],utility:['magnet','auxpower']};Object.assign(maxState.weaponLevels,{rate:5,spread:2,power:5,missile:4,magnet:3,auxpower:5});maxState.xp=maxState.need;
   vm.runInContext('levelUp()',context);const maxCards=vm.runInContext('panel',context).children[0].children[2].children;assert.strictEqual(maxCards.length,3);assert(maxCards.every(c=>c['aria-label'].includes('추가 강화')));const before=maxState.power;maxCards[0].listeners.click();assert(maxState.power>before);assert.strictEqual(maxState.loadout.main.length,3);
   vm.runInContext("start('rank')",context);
   const stageTest=vm.runInContext('state',context);stageTest.level=8;stageTest.xp=7;stageTest.hp=65;stageTest.shield=1;stageTest.bombs=2;stageTest.power=9;stageTest.weaponLevels.missile=3;stageTest.activeSkills=['guided'];stageTest.loadout.aux=['missile'];stageTest.arcs=[{}];stageTest.pulses=[{}];stageTest.coins=12;vm.runInContext('nextStage()',context);assert.strictEqual(stageTest.stage,2);assert.strictEqual(stageTest.level,1);assert.strictEqual(stageTest.xp,0);assert.strictEqual(stageTest.need,5);assert.strictEqual(stageTest.weaponLevels.missile,0);assert.strictEqual(stageTest.loadout.aux.length,0);assert.strictEqual(stageTest.activeSkills.length,0);assert.strictEqual(stageTest.arcs.length,0);assert.strictEqual(stageTest.pulses.length,0);assert.strictEqual(stageTest.hp,65);assert.strictEqual(stageTest.shield,1);assert.strictEqual(stageTest.bombs,2);assert.strictEqual(stageTest.coins,12);vm.runInContext("start('rank')",context);
   const state2=vm.runInContext('state',context);
   const boss={boss:true,type:0,bossTime:0,x:200,y:125,hp:2999,maxHp:4500,defense:.45,speed:0,r:48,shot:2,phase:0,combatPhase:1,pattern:0};
   state2.t=180;state2.boss=true;state2.enemies=[boss];state2.spawn=100;state2.fastTimer=100;
   const shouldDrop=vm.runInContext('shouldDrop',context);assert(shouldDrop('bomb',1,()=>.0024));assert(!shouldDrop('bomb',1,()=>.0025));assert(shouldDrop('shield',1,()=>.0049));assert(!shouldDrop('shield',1,()=>.005));assert(shouldDrop('xp',1,()=>.99));
   boss.hp=4500;boss.lockedX=200;for(let pattern=0;pattern<3;pattern++){
    boss.pattern=pattern;boss.pendingRows=[];boss.shot=0;boss.phase=0;state2.enemyShots=[];vm.runInContext('update(1/60)',context);
    const firstGap=vm.runInContext('bossGapCenter',context)(pattern,0);assert(state2.enemyShots.length>=12,'first curtain covers the screen');
    assert(state2.enemyShots.every(shot=>Math.abs(shot.x-firstGap)>42),'first row preserves safe corridor');
    const rows=vm.runInContext('bossRowCount',context)(pattern,1);assert.strictEqual(boss.pendingRows.length,rows-1);assert.strictEqual(boss.pattern,(pattern+1)%3);assert(boss.shot>2.5);
    const secondGap=vm.runInContext('bossGapCenter',context)(pattern,1);assert(Math.abs(secondGap-firstGap)>80,'successive gaps require movement');assert((Math.abs(secondGap-firstGap)-(84-32))/180<.75,'baseline ship can cross between gaps');
    boss.shot=100;for(let i=0;i<100;i++)vm.runInContext('update(1/60)',context);assert.strictEqual(boss.pendingRows.length,0,'all curtain rows are emitted');
   }

   boss.hp=2999;boss.pattern=0;boss.shot=2;boss.combatPhase=1;state2.enemyShots=[];
   vm.runInContext('update(1/60)',context);assert.strictEqual(boss.combatPhase,2);assert.strictEqual(state2.debris.length,1);
   boss.hp=1499;vm.runInContext('update(1/60)',context);assert.strictEqual(boss.combatPhase,3);assert.strictEqual(state2.debris.length,2);
   vm.runInContext("start('rank')",context);const run=vm.runInContext('state',context);run.hp=73;run.weaponLevels.missile=2;run.loadout.aux.push('missile');run.totalTime=42;
   for(let stage=1;stage<=5;stage++){assert.strictEqual(run.stage,stage);assert.strictEqual(run.round,1);run.t=180;run.boss=true;run.bossCleared=false;run.spawn=100;run.fastTimer=100;run.enemies=[{boss:true,x:200,y:125,hp:0,maxHp:4500,defense:.45,speed:0,r:48,shot:2,phase:0,combatPhase:1,pattern:0,lockedX:200}];vm.runInContext('update(1/60)',context);assert.strictEqual(run.paused,true);assert.strictEqual(run.completedStages,stage);const score=run.score;vm.runInContext('clearStage()',context);assert.strictEqual(run.score,score,'stage reward must not duplicate');vm.runInContext('updateStageSequence(1.6)',context);assert.strictEqual(run.stageSequence.phase,'dialog');const radio=vm.runInContext('storyDialog',context);assert.strictEqual(radio.hidden,false);radio.querySelector('.story-skip').listeners.click();assert.strictEqual(run.stageSequence.phase,'departure');vm.runInContext('updateStageSequence(1.31)',context);assert.strictEqual(run.paused,true);vm.runInContext('updateStageSequence(1.2)',context);assert.strictEqual(run.stageSequence,null);assert.strictEqual(run.paused,false);assert.strictEqual(run.hp,73);assert.strictEqual(run.weaponLevels.missile,0);assert.strictEqual(run.level,1);assert(run.totalTime>=42);}
   assert.strictEqual(run.round,2);assert.strictEqual(run.stage,1);assert.strictEqual(run.t,0);assert.strictEqual(vm.runInContext('stageDifficulty(1,2)>stageDifficulty(1,1)',context),true);
   vm.runInContext("start('rank')",context);const state3=vm.runInContext('state',context);
   state3.enemyShots.push({x:20,y:20,vx:0,vy:0,r:6});const screen=vm.runInContext('overlay',context);screen.querySelector('.bomb-button').listeners.click();assert.strictEqual(state3.bombs,2);assert.strictEqual(state3.enemyShots.length,0);assert(state3.bombFlash>0);screen.querySelector('.bomb-button').listeners.click();assert.strictEqual(state3.bombs,2,'cooldown prevents consecutive bombs');
   vm.runInContext("stop();progress.coins=100;showShop()",context);const shop=vm.runInContext('shopModal',context);let itemRow=shop.children[0].children[3].children[2];itemRow.children[2].listeners.click();let savedProgress=vm.runInContext('progress',context);assert.strictEqual(savedProgress.coins,40);assert(savedProgress.ownedParts.includes('test_body'));assert.strictEqual(savedProgress.equippedParts.body,'test_body');shop.children[0].children[3].children[1].listeners.click();savedProgress=vm.runInContext('progress',context);assert.strictEqual(savedProgress.equippedParts.body,undefined);shop.children[0].children[3].children[2].children[2].listeners.click();savedProgress=vm.runInContext('progress',context);assert.strictEqual(savedProgress.coins,40,'equipping owned part is free');
   vm.runInContext("start('rank')",context);
 }

 let levels={}, checkpoints={}, result='timeout';
 for(let frame=0;frame<60*240;frame++){
   const state=vm.runInContext('state',context);
   if(state.finished){result=state.hp>0?'win':'loss';break;}
   if(state.paused){const panel=vm.runInContext('panel',context);const choices=panel.children[0].children[2].children;const preference=strategy==='damage'?['화력','연사','미사일','분열','위성','파동']:['자석','수리','위성','파동','미사일','분열','연사','화력'];let choice=choices.find(c=>preference.some(p=>(c["aria-label"]||c.textContent).includes(p)))||choices[0];for(const p of preference){const hit=choices.find(c=>(c["aria-label"]||c.textContent).includes(p));if(hit){choice=hit;break;}}choice.listeners.click();}
   // Approximate player: track nearest enemy horizontally; stay low and collect nearby drops.
   const candidates=state.enemies.filter(e=>e.y>30&&e.y<580&&!e.dead).sort((a,b)=>b.y-a.y);
   const target=candidates[0];let desired=target?target.x:200;
   const near=state.drops.filter(d=>d.y>400&&d.y<620).sort((a,b)=>Math.abs(a.x-state.x)-Math.abs(b.x-state.x))[0];if(near&&Math.abs(near.x-state.x)<100)desired=near.x;
   const threat=state.enemyShots.find(q=>q.y>state.y-80&&q.y<state.y+20&&Math.abs(q.x-state.x)<32);if(threat)desired=state.x+(state.x<200?80:-80);
   state.x=Math.max(20,Math.min(380,state.x+Math.max(-150/60,Math.min(150/60,desired-state.x))));state.y=560;
   vm.runInContext('update(1/60)',context);
   for(const t of [45,90,135,180])if(!checkpoints[t]&&state.t>=t)checkpoints[t]={level:state.level,hp:state.hp,kills:state.kills};
 }
 const state=vm.runInContext('state',context);return {result,t:Math.round(state.t),level:state.level,hp:state.hp,kills:state.kills,checkpoints};
}
for(const strategy of ['damage','utility']){const runs=Array.from({length:30},(_,i)=>simulation(i+1,strategy));const reached=runs.filter(r=>r.checkpoints[180]);console.log(JSON.stringify({strategy,count:runs.length,wins:runs.filter(r=>r.result==='win').length,reachedBoss:reached.length,losses:runs.filter(r=>r.result==='loss').length,avgSeconds:Math.round(runs.reduce((a,r)=>a+r.t,0)/runs.length),checkpoints:Object.fromEntries([45,90,135,180].map(t=>{const r=runs.filter(x=>x.checkpoints[t]);return [t,{count:r.length,avgLevel:r.length?+(r.reduce((a,x)=>a+x.checkpoints[t].level,0)/r.length).toFixed(1):null}]}))}));}





