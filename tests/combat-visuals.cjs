const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('app.js','utf8');
const line=(prefix)=>{const v=src.split('\n').find(x=>x.startsWith(prefix));assert(v,'missing '+prefix);return v};
const defs=['const extraWeapons=','const extraWeaponColors=','function drawShipEngineLight(','function drawExtraProjectile(','function drawEnemyProjectile(','function drawGuidedMissile('].map(line).join('\n');
const c=vm.createContext({Math,state:{t:1.2}});vm.runInContext(defs+';this.weapons=extraWeapons;',c);
let depth=0,draws=0;const ctx=new Proxy({save(){depth++},restore(){depth--},fillRect(){draws++},fill(){draws++},stroke(){draws++}}, {get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
for(const w of c.weapons){const before=draws;c.drawExtraProjectile(ctx,{weaponId:w.id,x:100,y:150,vx:5,missile:w.homing,angle:-1,trail:[{x:99,y:155}]});assert(draws>before,w.id+' renders');assert.equal(depth,0,w.id+' context restored');}
c.drawShipEngineLight(ctx,200,300,48,56,false);c.drawShipEngineLight(ctx,200,100,48,56,true);c.drawEnemyProjectile(ctx,{x:100,y:100,vx:3,vy:4});c.drawGuidedMissile(ctx,{x:100,y:100,angle:0,trail:[],empowered:false});assert.equal(depth,0);console.log('existing missile variants, ship lights and enemy projectiles render: passed');
