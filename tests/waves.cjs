const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const source = fs.readFileSync('app.js','utf8');
const names=['enemyDefense','damageEnemy','waveNumber','bossPhase'];
const definitions=names.map(name=>{const match=source.match(new RegExp('^function '+name+'\\([^\\n]+','m'));assert(match,'missing '+name);return match[0];}).join('\n');
const c=vm.createContext({Math,state:{weaponLevels:{}}});vm.runInContext(definitions,c);
assert.deepStrictEqual([0,59.99,60,120,180].map(c.waveNumber),[1,1,2,3,3]);
assert.deepStrictEqual([450,300,150,1].map(hp=>c.bossPhase(hp,450)),[1,2,3,3]);
for(let level=1;level<=50;level++){
 const defense=c.enemyDefense(1+(level-1)*.5);
 assert(defense>=0&&defense<=.35);
 const basePower=1+(level-1)*.12;
 assert(basePower*(1-defense)>=1,'baseline damage must not fall below level 1');
}
const enemy={hp:100,defense:.2};c.damageEnemy(enemy,10);assert.strictEqual(enemy.hp,92);
console.log('wave boundaries, boss phases, defense cap, baseline scaling, and damage: passed');
