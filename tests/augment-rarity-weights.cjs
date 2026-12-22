const assert=require('assert'),fs=require('fs'),vm=require('vm'),manager=require('../tools/game-manager.cjs');
const src=fs.readFileSync('app.js','utf8'),body=src.slice(src.indexOf('const rarityNames='),src.indexOf('function slotResult('));
const cfg=manager.read(),c={window:{GAME_CONFIG:structuredClone(cfg)},Math,state:{mainBoostLevel:0,auxBoostLevel:0,power:1,auxPower:1}};
vm.runInNewContext(body+';this.pick=weightedUpgrade;',c);
c.window.GAME_CONFIG.augmentRarityWeights.spread={common:10,uncommon:0,rare:0,legendary:0,mythic:0};
c.window.GAME_CONFIG.augmentRarityWeights.missile={common:0,uncommon:0,rare:20,legendary:0,mythic:70};
const pool=[{id:'spread'},{id:'missile'}];assert.equal(c.pick(pool,()=>.05).id,'spread');assert.equal(c.pick(pool,()=>.2).rarity,'rare');assert.equal(c.pick(pool,()=>.9).rarity,'mythic');
assert.equal(c.pick([{id:'missile',lockedRarity:'rare'}],()=>.9).rarity,'rare');assert.equal(c.pick([{id:'missile',lockedRarity:'common'}],()=>0),null);
assert(manager.validate(cfg));let bad=structuredClone(cfg);bad.augmentRarityWeights.spread.common+=1;assert.throws(()=>manager.validate(bad),/100%/);
let uneven=structuredClone(cfg);uneven.augmentRarityWeights.spread.common+=.1;uneven.augmentRarityWeights.missile.common-=.1;assert.throws(()=>manager.validate(uneven),/동일/);let valid=structuredClone(cfg);for(const row of Object.values(valid.augmentRarityWeights)){row.common+=.001;row.uncommon-=.001;}assert(manager.validate(valid));for(const grade of Object.keys(cfg.rarityWeights)){const vals=Object.values(cfg.augmentRarityWeights).map(row=>row[grade]);assert(vals.every(v=>Math.abs(v-vals[0])<1e-12),grade+' equal across augments');}
console.log('equal grade probabilities, eligible grade lock and total validation passed');

const equalCtx={window:{GAME_CONFIG:structuredClone(cfg)},Math,state:{mainBoostLevel:0,auxBoostLevel:0,power:1,auxPower:1}};vm.runInNewContext(body+';this.pick=weightedUpgrade;',equalCtx);const equalPool=Object.keys(cfg.augments).map(id=>({id,lockedRarity:'common'}));const counts=Object.fromEntries(equalPool.map(x=>[x.id,0]));const samples=equalPool.length*1000;for(let i=0;i<samples;i++)counts[equalCtx.pick(equalPool,()=>(i+.5)/samples).id]++;assert(Object.values(counts).every(n=>n===1000),'eligible augments have equal common weight');console.log('uniform conditional choice across all augments: passed');
