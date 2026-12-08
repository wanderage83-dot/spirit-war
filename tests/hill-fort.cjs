// 고지 투석대: 정해진 판의 가운데 언덕에 중립 투석대. 한 편만 곁에 있으면 점령, 곁에 병사가 있어야 쏘고, 돌은 적 무리를 맞힌다. 적은 수비 부대를 보내 빼앗는다. 둑·붕괴·안개 판과 겹치지 않는다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),base=(process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/');
const errors=[],p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>errors.push(String(e)));await p.goto(base,{waitUntil:'load'});await p.waitForFunction(()=>typeof launchChapter==='function');
await p.evaluate(()=>{window.requestAnimationFrame=()=>0;CINE_OPEN=false;window.L=id=>{setRoute(id[0]==='x'?'xuan':'qing');const c=SAGA.find(q=>q.id===id);newRealm();showRealm();titleHide();R.saga.act=c.act;launchChapter(c);hideBattleVoice();return c}});
const ov=await p.evaluate(()=>HILLFORTS.filter(id=>DAM_STAGES[id]!=null||FALLS[id]||MISTS.includes(id)));assert.deepEqual(ov,[],'다른 기믹과 겹침');
for(const id of await p.evaluate(()=>HILLFORTS)){const r=await p.evaluate(id=>{L(id);const f=hillFort,o={id,ok:!!f};if(!f)return o;o.walk=walkable(f.x,f.y);o.gate=units.some(u=>(u.type==='gate'||u.type==='keep')&&u.hp>0&&Math.hypot(u.x-f.x,u.y-f.y)<300);o.side=!passState?.lanes?.length||f.y<PASS_Y;o.brief=missionHTML().includes('고지 투석대');
  const park=u=>{u.x=f.x+4000;u.y=f.y+4000};const allies=units.filter(u=>!u.side&&isSoldier(u)&&u.hp>0),foes=units.filter(u=>u.side===1&&isSoldier(u)&&u.hp>0&&!u.sleep);
  for(const u of units)if(u.hp>0&&isSoldier(u)&&Math.hypot(u.x-f.x,u.y-f.y)<FORT_CAP+200)u.x+=1500;
  const crew=allies.slice(0,4);crew.forEach((u,i)=>{u.x=f.x+i*20;u.y=f.y+30;u.order='hold'});
  for(let i=0;i<10;i++)fortTick(.2);o.half=f.cap>0&&f.owner<0;o.guard=!!(f.guard&&f.guard.length&&f.guard.every(u=>u.order==='wave'&&u.route));
  for(let i=0;i<60;i++)fortTick(.2);o.own=f.owner;
  if(f.guard)for(const u of f.guard){u.x+=3000}
  const tg=foes.filter(u=>!f.guard||!f.guard.includes(u)).slice(0,6);tg.forEach((u,i)=>{u.x=f.x+900+i*15;u.y=f.y;u.seen=true;u.hid=false;u.order='hold'});const hp0=tg.reduce((s,u)=>s+u.hp,0);catShots=[];f.cd=0;fortTick(.1);o.fired=catShots.length===1&&catShots[0].side===0;for(let i=0;i<40;i++)catTick(.1);o.hurt=tg.reduce((s,u)=>s+Math.max(0,u.hp),0)<hp0;
  crew.forEach(park);catShots=[];f.cd=0;fortTick(.1);o.noCrew=catShots.length===0&&f.owner===0;
  const ec=foes.filter(u=>!tg.includes(u)).slice(0,4);ec.forEach((u,i)=>{u.x=f.x+i*20;u.y=f.y+20});for(let i=0;i<100;i++)fortTick(.2);o.lost=f.owner===1;
  try{draw()}catch(e){o.err=String(e)}L(id);o.reset=hillFort&&hillFort.owner===-1&&hillFort.cap===0;return o},id);
  console.log(JSON.stringify(r));assert.ok(r.ok&&r.walk&&!r.gate&&r.side,id+' 자리');assert.ok(r.brief,id+' 임무 창');assert.ok(r.half,id+' 점령 진행');assert.ok(r.guard,id+' 적이 수비 부대를 보냄');assert.equal(r.own,0,id+' 아군 점령');assert.ok(r.fired&&r.hurt,id+' 포격');assert.ok(r.noCrew,id+' 곁에 병사가 없으면 쉼');assert.ok(r.lost,id+' 적이 빼앗음');assert.ok(!r.err,r.err);assert.ok(r.reset,id+' 다시 하면 중립')}
assert.equal(await p.evaluate(()=>{L('c5');return hillFort}),null,'다른 판엔 없음');
assert.deepEqual(errors,[]);console.log('hill-fort ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
