const assert=require('assert'),fs=require('fs'),vm=require('vm');
const source=fs.readFileSync('app.js','utf8');
const section=source.slice(source.indexOf('const BOSS_TYPES='),source.indexOf('function takeHit()'));
const shots=[];const context=vm.createContext({Math,gameStat:(_name,fallback)=>fallback,W:400,state:{x:200,y:560},fireEnemy:(...shot)=>shots.push(shot)});
vm.runInContext(section+'\nthis.types=BOSS_TYPES;this.limit=BOSS_ENRAGE_SECONDS;',context);
assert.strictEqual(context.types.length,6);assert.strictEqual(new Set(context.types.map(x=>x.name)).size,6);assert.deepStrictEqual([1,2,3,4,5].map(stage=>context.bossTypeFor(stage,1)),[0,1,2,3,4]);assert.deepStrictEqual([1,2,3,4,5].map(stage=>context.bossTypeFor(stage,2)),[5,1,2,3,4]);assert.strictEqual(context.bossTypeFor(1,3),0);assert.strictEqual(context.limit,75);
for(const phase of [1,2,3]){
 const boss={type:0,pattern:0,y:125,x:200,lockedX:200,enraged:false};shots.length=0;context.fireBossVolley(boss,phase);
 assert.strictEqual(boss.pendingExtras.length,phase);context.releaseBossRows(boss,.01);
 assert(shots.length>0);assert(shots.every(s=>Math.abs(s[0]-120)>42));
 const curtainShots=shots.length;context.releaseBossRows(boss,1.05);
 if(phase>=2)assert(shots.length>curtainShots,'fan fires while curtain rows remain active');
 if(phase===3){assert.strictEqual(boss.pendingExtras.length,1);context.releaseBossRows(boss,1.1);assert.strictEqual(boss.pendingExtras.length,0);}
}
const signatures=[];for(let type=0;type<6;type++){shots.length=0;context.fireBossSignature({type,x:200,y:125},{speed:200,lockedX:200,lockedY:560});signatures.push(JSON.stringify(shots));}assert.strictEqual(new Set(signatures).size,6,'stage signatures differ');
const normal={type:0,pattern:0,y:125,x:200,lockedX:200,enraged:false};context.fireBossVolley(normal,2);const speed=normal.pendingRows[0].speed;normal.enraged=true;context.fireBossVolley(normal,2);assert(normal.pendingRows[0].speed>speed);
assert.deepStrictEqual([1,2,3,4,5].map(s=>context.enemyHitDamage(s,1)),[22,24,26,28,30]);assert(context.enemyHitDamage(5,3)>context.enemyHitDamage(5,1));assert.strictEqual(context.enemyHitDamage(5,100),42);

// All five stage encounters retain their own scheduling and later phases add attacks.
const schedules=[];
for(let type=1;type<=4;type++){
 const phaseKinds=[];
 for(let phase=1;phase<=3;phase++){
  const boss={type,pattern:0,y:125,x:200,lockedX:200,enraged:false};context.fireBossVolley(boss,phase);
  assert(boss.pendingRows.length>=2,'every later boss retains the full-width curtain');assert.strictEqual(boss.pendingRows[0].delay,0);assert(boss.pendingExtras.some(x=>x.delay===0),'signature starts with the first row');phaseKinds.push(Array.from(boss.pendingExtras,x=>x.kind));
  assert(phaseKinds[phase-1].length>=phaseKinds[0].length);
  for(const kind of phaseKinds[0])assert(phaseKinds[phase-1].includes(kind),'later phases retain the first phase patterns');
 }
 schedules.push(phaseKinds[0].join(','));
}
assert.strictEqual(new Set(schedules).size,4);
context.state.enemyShots=[];context.fireDistinctBossAttack({x:200,y:125},{kind:'laser',speed:200,lockedX:200,lockedY:560,turn:0});
assert(context.state.enemyShots[0].warning>=1,'laser warns before damage');assert.equal(context.state.enemyShots[0].x,200,'laser targets the player locked position');
shots.length=0;context.state.enemyShots=[];const layered={type:1,pattern:0,y:125,x:200,lockedX:200,enraged:false};context.fireBossVolley(layered,1);context.releaseBossRows(layered,.01);assert(shots.length>0&&context.state.enemyShots.some(x=>x.laser),'second boss launches curtain and laser warning together');shots.length=0;context.fireDistinctBossAttack({x:200,y:125},{kind:'ring',speed:200,turn:0});assert.strictEqual(shots.length,16);assert(shots.some(s=>s[2]>Math.PI),'ring fires around the hull');
console.log('boss overlapping patterns, curtain gaps, enrage speed and stage damage: passed');
