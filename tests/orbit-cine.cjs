// 입체 전장(버들골) 카메라 연출: ① 첫 장면 반 바퀴 선회 ② 클로즈업 기울기 ③ 위협 방향을 화면 위로. 모두 끝나면 원래 각도·배율·위치로 돌아온다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),assert=require('node:assert/strict');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium'}),p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push(m.text())});
await p.goto((process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/')+'?relief=1',{waitUntil:'load'});await p.waitForFunction(()=>typeof launchChapter==='function');
// ① 첫 장면: 실제 setTimeout(goalBanner)으로 시작
await p.evaluate(()=>{window.requestAnimationFrame=()=>0;CINE_OPEN=true;setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice()});
await p.waitForFunction(()=>!!sweep,null,{timeout:3000});
const r1=await p.evaluate(()=>{const o={},s=sweep;o.region=battleRegion;o.startOff=Math.abs(yawWrap(battleAngle-s.a1));o.ringClosed=$('#ring')?.classList.contains('hidden')!==false;const A=[];for(let i=0;i<200&&sweep;i++){sweepTick(1/40);A.push(battleAngle)}o.steps=A.length;o.mid=Math.abs(yawWrap(A[Math.floor(A.length/2)]-s.a1));o.mono=A.every((a,i)=>i===0||Math.abs(yawWrap(a-s.a1))<=Math.abs(yawWrap(A[i-1]-s.a1))+1e-9);o.endAngle=battleAngle===s.a1;o.endZoom=Math.abs(zoom-s.z1)<1e-9;const c=unproject(camX+VW/2,camY+VH/2);o.endCentre=Math.hypot(c.x-s.to.x,c.y-s.to.y);o.ringBack=!$('#ring').classList.contains('hidden');
 // 같은 장을 다시 열면 한 번 더 돌지 않는다
 launchChapter(SAGA[0]);return o});
await p.waitForTimeout(500);
const r2=await p.evaluate(()=>{const o={again:!!sweep};
 // 화면을 누르면 즉시 끝나고 그 누름은 명령이 되지 않는다
 sweepSeen.clear();openSweep();o.reopen=!!sweep;const n=ap.plans.length;const r=canvas.getBoundingClientRect();canvas.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:7,button:0,pointerType:'touch'}));canvas.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:7,button:0,pointerType:'touch'}));o.tapEnds=!sweep&&battleAngle===0;o.noCmd=ap.plans.length===n;
 // 동작 줄이기·튜토리얼·평면 전장(?relief=0)에서는 없음
 RELIEF_3D=false;launchChapter(SAGA[1]);sweepSeen.clear();openSweep();o.flat=!sweep&&!hasRelief();RELIEF_3D=true;return o});
// ②③ 실행 중 클로즈업
const r3=await p.evaluate(()=>{launchChapter(SAGA[0]);hideBattleVoice();events=[];nextRaid=1e9;nextWave=null;sweep=null;while(apPending().length)apSkip();$('#apready-run').click();const o={state:state};const tick=n=>{for(let i=0;i<n;i++){cineTick(1/40)}};
 const L=units.find(u=>!u.side&&u.type==='hero'),a0=battleAngle,z0=zoom;
 // ② 기울기: 사건 지점을 화면에 붙잡은 채 15~25° 돌고, 다음 사건은 반대쪽
 CINE_YAW=true;cine.last=-1e9;cine.user=-1e9;cine.cool=0;cineEvent(L.x,L.y,3,'t');tick(36);o.tilt=+yawWrap(battleAngle-a0).toFixed(3);const sp=project(L.x,L.y);o.pinned=Math.round(Math.hypot(sp.x-camX-VW/2,sp.y-camY-VH*.45));
 tick(200);o.back=cine.z0===null&&battleAngle===a0&&Math.abs(zoom-z0)<.01;
 cine.last=-1e9;cine.cool=0;cineEvent(L.x,L.y,2,'t2');tick(36);o.tilt2=+yawWrap(battleAngle-a0).toFixed(3);tick(200);o.back2=battleAngle===a0;
 // ③ 등 뒤(남쪽)에서 온 적: 그 방향이 화면 위로
 const th=Math.PI/2;cine.last=-1e9;cine.cool=0;cineEvent(L.x,L.y+300,3,'적 증원',th);tick(70);const q0=project(L.x,L.y,0),q1=project(L.x+Math.cos(th)*100,L.y+Math.sin(th)*100,0);o.upErr=+Math.abs(yawWrap(Math.atan2(q1.y-q0.y,q1.x-q0.x)+Math.PI/2)).toFixed(3);o.bigTurn=+Math.abs(yawWrap(battleAngle-a0)).toFixed(2);o.hold=+cine.hold.toFixed(2);
 tick(260);o.back3=battleAngle===a0&&cine.z0===null;
 // 이미 위쪽에서 오는 적이면 크게 돌지 않고 기본 기울기
 cine.last=-1e9;cine.cool=0;cineEvent(L.x,L.y-300,3,'적 증원',-Math.PI*.75);o.smallYaw=+Math.abs(cine.yaw).toFixed(2);tick(260);
 // 화면을 만지면 원래 각도로 부드럽게 돌아간다
 cine.last=-1e9;cine.cool=0;cineEvent(L.x,L.y,3,'u',th);tick(30);cineUser();o.aBack=cine.aBack===a0;tick(60);o.userBack=battleAngle===a0&&cine.aBack===null;
 // 실행 중 계획으로 넘어가면 각도·배율 즉시 복귀
 cine.user=-1e9;cine.last=-1e9;cine.cool=0;const zp=zoom;cineEvent(L.x,L.y,3,'p',th);tick(20);o.midTurn=Math.abs(yawWrap(battleAngle-a0))>.3;while(state==='playing')advancePhase(1/40);cineTick(1/40);o.planRestore=state!=='playing'&&battleAngle===a0&&Math.abs(zoom-zp)<.01;
 // 실제 호출부: 숨은 적의 기습은 공격한 쪽 방향을 넘긴다
 let got;const ce=cineEvent;cineEvent=(x,y,pr,l,t)=>{got=t};const e=units.find(u=>u.side&&u.hp>0&&u.type!=='boss'&&!u.structure&&['spear','shield','bow','horse'].includes(u.type)),a=units.find(u=>!u.side&&u.hp>0&&['spear','shield','bow','horse'].includes(u.type));e.hidT=time;surpriseMul(e,a,{total:1});cineEvent=ce;o.surpriseDir=typeof got==='number'&&Math.abs(yawWrap(got-Math.atan2(e.y-a.y,e.x-a.x)))<1e-9;
 return o});
// 평면 전장(?relief=0): 각도 그대로
const r4=await p.evaluate(()=>{RELIEF_3D=false;launchChapter(SAGA[1]);hideBattleVoice();events=[];nextWave=null;while(apPending().length)apSkip();$('#apready-run').click();const L=units.find(u=>!u.side&&u.type==='hero');cine.last=-1e9;cine.user=-1e9;cine.cool=0;cineEvent(L.x,L.y,3,'f',Math.PI/2);for(let i=0;i<40;i++)cineTick(1/40);const o={flatAngle:battleAngle,yaw:cine.yaw};RELIEF_3D=true;return o});
// 동작 줄이기: 첫 장면 선회·기울기 없음
const p2=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});await p2.goto((process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/')+'?relief=1',{waitUntil:'load'});await p2.waitForFunction(()=>typeof launchChapter==='function');
const r5=await p2.evaluate(()=>{window.requestAnimationFrame=()=>0;CINE_OPEN=true;setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);openSweep();cine.a0=0;return{reduced:rReduced,sweep:!!sweep,yaw:cineYaw(3,Math.PI/2)}});
console.log(JSON.stringify({r1,r2,r3,r4,r5}));assert.ok(r5.reduced&&!r5.sweep&&r5.yaw===0,'reduced');
assert.equal(r1.region,'beodeul');assert.ok(r1.startOff>2.5,'start angle '+r1.startOff);assert.ok(r1.ringClosed);assert.ok(r1.steps>=130&&r1.steps<=150,'steps '+r1.steps);assert.ok(r1.mid>.6&&r1.mid<2.2);assert.ok(r1.mono);assert.ok(r1.endAngle&&r1.endZoom);assert.ok(r1.endCentre<2,'centre '+r1.endCentre);assert.ok(r1.ringBack,'ring reopened');
assert.ok(!r2.again,'once per chapter');assert.ok(r2.reopen&&r2.tapEnds&&r2.noCmd,'tap skip');assert.ok(r2.flat);
assert.equal(r3.state,'playing');assert.ok(Math.abs(r3.tilt)>.25&&Math.abs(r3.tilt)<.45,'tilt '+r3.tilt);assert.ok(r3.pinned<40,'pinned '+r3.pinned);assert.ok(r3.back);assert.ok(Math.sign(r3.tilt2)===-Math.sign(r3.tilt)&&r3.back2,'alternate');
assert.ok(r3.upErr<.15,'threat up '+r3.upErr);assert.ok(r3.bigTurn>1.5);assert.ok(r3.hold>0,'longer hold');assert.ok(r3.back3);assert.ok(r3.smallYaw<.45);
assert.ok(r3.aBack&&r3.userBack);assert.ok(r3.midTurn&&r3.planRestore);assert.ok(r3.surpriseDir);
assert.equal(r4.flatAngle,0);assert.equal(r4.yaw,0);
assert.deepEqual(errors,[]);await b.close();console.log('orbit-cine ok')})().catch(e=>{console.error(e);process.exit(1)});
