const {chromium}=require('playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.argv[2]||'http://127.0.0.1:8782');await p.waitForFunction(()=>typeof GCMD==='object');
await p.evaluate(()=>{localStorage.clear();titleHide();document.getElementById('prologue')?.remove()});
for(const id of ['c1','x1','c4','x4','c8','c9','x6','c11','c14','x10','c16']){
 const r=await p.evaluate(async id=>{const route=id[0]==='c'?'qing':'xuan';setRoute(route);newRealm();showRealm();const c=SAGA.find(c=>c.id===id);R.saga.act=c.act;launchChapter(c);if(btalkOn())btalkStop(true);await new Promise(r=>setTimeout(r,300));
  const g=gcmd;if(!g)return{err:'no gcmd'};for(let i=0;i<30&&!companionArt.has(g.u.commander);i++)await new Promise(r=>setTimeout(r,100));const u=g.u,art=companionArt.has(u.commander);
  const label=gcmdName(u);
  // see: move an ally next to it and make visible
  u.seen=true;const a=units.find(v=>!v.side&&v.hp>0&&isSoldier(v));a.x=u.x+200;a.y=u.y+200;shotEnd?.(true);shotAt=-1e9;g.t=0;gcmdTick(.5);const seeShot=!!shot;shotEnd();await new Promise(r=>setTimeout(r,1100));const bt1=BT?BT.L.map(l=>l[0]):null;btalkStop();
  u.hp=u.max*.4;g.t=0;gcmdTick(.5);const bt2=BT?BT.L.map(l=>l[0]):null;btalkStop();
  shotAt=-1e9;hit(u,u.hp+999,'melee');const downShot=!!shot,ttl=$('#letterbox')?.innerText||'';shotEnd();await new Promise(r=>setTimeout(r,1200));const bt3=BT?BT.L.map(l=>l[1]):null;btalkStop();
  const sqAlive=units.filter(v=>v.squad===g.sq&&v.hp>0).length,mor=morale?.[g.sq]||null;
  return{cmd:u.commander,type:u.type,label,art,seeShot,bt1,bt2,downShot,ttl:ttl.slice(0,40),bt3,k:g.d.down.k,rout:Object.values(morale||{}).some?1:0}},id);
 console.log(id,JSON.stringify(r));
 assert(!r.err,id+r.err);assert(r.art,'art '+id);assert(r.seeShot&&r.bt1?.length,'see '+id);assert(r.bt2?.length,'half '+id);assert(r.downShot&&r.bt3?.length,'down '+id);
 const mute=['c1','x1','c4','x4','c8'].includes(id);assert(mute?r.label.startsWith('망자'):!r.label.startsWith('망자'),'label '+id);
 if(!mute)assert(r.bt1.some(s=>s&&s.startsWith('o_')&&['o_iry','o_chg','o_wic','o_sor','o_dam'].includes(s)),'speaks '+id);else assert(!r.bt1.some(s=>['o_iry','o_chg','o_wic','o_sor','o_dam'].includes(s)),'mute '+id);
}
// post story lines present and before reveal no names
const chk=await p.evaluate(()=>{const nm=['이령','철곤','위창','소란','담욱'];const bad=[];for(const [arr,pre] of [[SAGA_Q,['c1','c2','c3','c4','c5','c6','c7','c8']],[SAGA_X,['x1','x2','x3','x4','x5']]])for(const c of arr)if(pre.includes(c.id))for(const k of['pov','pre','post'])for(const l of c[k]||[])if(nm.some(n=>l[1].includes(n))||['o_iry','o_chg','o_wic','o_sor','o_dam'].includes(l[0]))bad.push(c.id);const mute=Object.entries(GCMD).filter(([k,v])=>v.mute).flatMap(([k,v])=>[...v.see,...v.half,...v.down.L]).filter(l=>nm.some(n=>l[1].includes(n))||GUI_STORY_COMMANDERS[l[0]]);return{bad,mute:mute.length,len:Object.values(GCMD).flatMap(v=>[...v.see,...v.half,...v.down.L]).filter(l=>l[1].length>55).map(l=>l[1])}});
console.log(chk);assert(!chk.bad.length&&!chk.mute&&!chk.len.length);
assert(!errs.length,errs.join('\n'));console.log('PASS gui commanders: 11 battles, mute before reveal, speaking after, see/half/down scenes');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
