// 구원 시퀀스(RESCUE): c4·x3·c13에서 포위된 우군(npc, 우리 지휘 밖)과 둘러싼 적 생성·경보·대화·목표 표식·임무 문구, 적을 다 물리치면 우리 부대에 합류, 우군이 전멸하면 사기 하락. 위기(DRAMA) 부상: c10·c14·x7 위기 때 군주 체력·대열 타격, x7 청룡 원군.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const b=await chromium.launch(),url=process.argv[2]||'http://127.0.0.1:8782/',errors=[];
for(const [w,h] of[[1280,800],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await p.goto(url);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t));titleHide?.();for(const k in GCMD_X)delete GCMD_X[k];
 const open=async id=>{setRoute(id[0]==='x'?'xuan':'qing');newRealm();showRealm();const c=SAGA.find(c=>c.id===id);R.saga.act=c.act;launchChapter(c);await wait(150);return c};
 const turn=()=>{if(btalkOn())btalkStop(true);selected=-1;apSkip();if(!apReady)apReadyOpen();document.querySelector('#apready-run').click();for(let i=0;i<18/.025&&state==='playing';i++)advancePhase(.025)};
 const out={};
 for(const id of['c4','x3','c13']){const c=await open(id),d=RESCUE[id],o=out[id]={};o.none=!units.some(u=>u.npc);
  if(d.t>1)while(ap.round<d.t&&state==='planning')turn();else rescueGo();
  o.al=units.filter(u=>u.npc&&u.hp>0).length;o.fo=units.filter(u=>u.resFoe&&u.hp>0).length;o.talk=btalkOn()||!!shot;await wait(1800);o.talk2=btalkOn();o.chip=document.querySelector('#dramachip')?.textContent||'';o.mark=goalMarks().some(m=>m.ic==='🆘');o.mis=missionHTML().includes('구출');
  // 우리 부대에 안 잡힘
  const n=units.find(u=>u.npc&&u.hp>0);o.pick=!tapPick(n.x,n.y-20).f;
  // 둘러싼 적을 없앰 → 구출
  if(btalkOn())btalkStop(true);if(shot)shotEnd(true);for(const u of units)if(u.resFoe){u.hp=0}rescueTick(1);o.end=resS.end;const g=units.find(u=>u.hp>0&&!u.side&&u.joining&&u.squad&&u.g!==RESCUE_G);o.join=!!g&&!units.some(u=>u.npc&&u.hp>0);o.joinG=g?.g;
  turn();o.after=state;
 }
 // 전멸
 await open('c4');rescueGo();if(btalkOn())btalkStop(true);if(shot)shotEnd(true);const m0=[...morale.values()].filter(m=>m&&m.v!=null)[0];for(const u of units)if(u.npc)u.hp=0;rescueTick(1);out.lost=resS.end;await wait(200);
 // 위기 부상
 for(const id of['c10','c14','x7']){const c=await open(id),d=DRAMA[id],o=out['d'+id]={};while(ap.round<d.t&&state==='planning')turn();const L=units.find(u=>!u.side&&u.type==='hero'&&u.hp>0);o.lord=L?L.hp/L.max:-1;o.talk=btalkOn();o.first=BT?.L?.[0]?.[1]||'';btalkStop(true);while(ap.round<d.t+d.n&&state==='planning')turn();o.step=dramaState?.step;o.cut=document.querySelector('#cutin .ci-name')?.textContent||''}
 return out});
for(const id of['c4','x3','c13']){const o=r[id];assert.ok(o.none,id+' 처음엔 없음');assert.ok(o.al>=8&&o.fo>=5,id+' 우군·적 '+o.al+'/'+o.fo);assert.ok(o.talk||o.talk2,id+' 대화');assert.ok(o.chip.includes('구출'),id+' 띠 '+o.chip);assert.ok(o.mark&&o.mis,id+' 표식·임무');assert.ok(o.pick,id+' 우군은 못 고름');assert.equal(o.end,1,id+' 구출');assert.ok(o.join&&o.joinG>0,id+' 합류');assert.equal(o.after,'planning',id+' 다음 턴')}
assert.equal(r.lost,2,'전멸');for(const id of['c10','c14','x7']){const o=r['d'+id];assert.ok(o.lord>0&&o.lord<=.46,id+' 군주 부상 '+o.lord);assert.ok(o.talk,id+' 위기 대화');assert.equal(o.step,3,id+' 구원')}
console.log(w+'x'+h,JSON.stringify(r).slice(0,600));await p.close()}
assert.deepEqual(errors,[]);console.log('rescue-crisis ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
