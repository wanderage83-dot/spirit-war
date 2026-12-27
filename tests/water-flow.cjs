// 버들골 3D 물길: 저수지 둑을 터뜨리면 물이 높이를 따라 비탈 아래로 흘러 부대를 휩쓸고, 고지는 섬이 되며, 물은 빠진다.
// 시점: ⟲⟳ 45° 단추·, . 키·두 손가락 비틀기·실행 중 회전, 손으로 돌린 각도는 클로즈업이 되돌리지 않는다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),base=(process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/');
const DAMS_EXPECT={c2:1,c5:1,c8:1,c11:1,c14:1,x2:1,x5:1,x9:1},errors=[],open=async(q,v={width:1280,height:800},o={})=>{const p=await b.newPage({viewport:v,...o});p.on('pageerror',e=>errors.push(String(e)));await p.goto(base+q,{waitUntil:'load'});await p.waitForFunction(()=>typeof launchChapter==='function');await p.evaluate(()=>{RING_SIMPLE=false;DAM_ON=true;DAM_EVERY=true});await p.evaluate(()=>{window.requestAnimationFrame=()=>0;CINE_OPEN=false;window.goTurn=()=>{apCancelAdvance();for(const g of [...apPending()])apMark(g);closeRing(true);resumeCombat(true)};setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice()});return p};
// 3D는 기본으로 켜져 있고 ?relief=0이면 꺼진다
{const p=await open('?relief=0');assert.equal(await p.evaluate(()=>hasRelief()||flowEnsure()),false,'?relief=0이면 3D·물길 없음');await p.close()}
const p=await open('');
const r=await p.evaluate(()=>{const o={relief:hasRelief()};flowEnsure();o.dams=dams.length;o.zone=dams.map(d=>{let b=null;for(let q=0;q<8;q++){const z=damZone(d,q);if(!b||z.deep.length>b.deep.length)b=z}return[b.length,b.deep.length]});
 o.dir=dams.map(d=>[0,1,2,3,4,5,6,7].map(q=>{const z=damZone(d,q),[cx,cy]=damVec(q);let back=0;for(const k of z){const X=(k%FLOW.nx)*60+30-d.x,Y=Math.floor(k/FLOW.nx)*60+30-d.y;if(X*cx+Y*cy<0)back++}return z.length?back/z.length:0}));
 // 저수지 280 안의 부대에만 「둑 터뜨리기」가 켜진다
 const d=dams[0],g=1,us=apUnits(g);for(const u of us){u.x=d.x+150+Math.random()*30;u.y=d.y+120+Math.random()*30}selected=g;o.ringNear=ringKeys(g,true).filter(k=>k.startsWith('dam'));
 for(const u of us){u.x=d.x+600;u.y=d.y+300}o.ringMid=ringKeys(g,true).filter(k=>k.startsWith('dam'));for(const u of us){u.x=d.x+150;u.y=d.y+120}
 // 계획에 넣고 실행하면 둑이 무너지고 물이 흐른다
 let Q=0,best=-1;for(let q=0;q<8;q++){const n=damZone(d,q).deep.filter(k=>{const r=Math.hypot((k%FLOW.nx)*60+30-d.x,Math.floor(k/FLOW.nx)*60+30-d.y);return r>300&&r<450}).length;if(n>best){best=n;Q=q}}
 const[cx,cy]=damVec(Q),[ox,oy]=damVec((Q+4)%8);damStart(g);o.pickMode=mode;commandAt(d.x+ox*400,d.y+oy*400);o.firstQ=damAim&&damAim.q;commandAt(d.x+cx*400,d.y+cy*400);o.secondQ=damAim&&damAim.q;o.planBefore=apPlan(g).some(a=>a.kind==='dam');commandAt(d.x+cx*420,d.y+cy*420);o.plan=apPlan(g).map(a=>a.kind);o.planQ=(apPlan(g).find(a=>a.kind==='dam')||{}).q;o.Q=Q;o.opp=(Q+4)%8;o.modeAfter=mode;
 // 물길 깊은 곳(저수지에서 300~450)에 다른 부대를 둔다
 const deep=damZone(d,Q).deep.map(k=>({x:(k%FLOW.nx)*60+30,y:Math.floor(k/FLOW.nx)*60+30})).filter(c=>{const r=Math.hypot(c.x-d.x,c.y-d.y);return r>300&&r<450}),v=apUnits(2);for(const u of v){const c=deep[0];u.x=c.x+Math.random()*30;u.y=c.y+Math.random()*30}const hp0=v.reduce((s,u)=>s+u.hp,0);o.deepFound=deep.length;
 // 고지 꼭대기(다른 언덕)의 부대는 젖지 않는다
 const h2=HILLS[2],dry=apUnits(3);for(const u of dry){u.x=h2.x+Math.random()*20;u.y=h2.y+Math.random()*20}const hp3=dry.reduce((s,u)=>s+u.hp,0);
 const zsQ=new Set(damZone(d,Q)),behind=[];for(let r=300;r<=500&&!behind.length;r+=40)for(let t=-.5;t<=.5;t+=.25){const a=Math.atan2(-cy,-cx)+t,x=d.x+Math.cos(a)*r,y=d.y+Math.sin(a)*r;if(walkable(x,y)&&!zsQ.has(flowCell(x,y))){behind.push({x,y});break}}const bk=apUnits(4);if(behind[0])for(const u of bk){u.x=behind[0].x+Math.random()*16;u.y=behind[0].y+Math.random()*16}const hp4=bk.reduce((s,u)=>s+u.hp,0)||1;
 goTurn();for(let i=0;i<60&&!d.at;i++)advancePhase(.05);o.armed=!!d.at;o.armedBy=d.by;
 let maxWet=0,wade=false,slowK=1;for(let i=0;i<80;i++){advancePhase(.05);if(state!=='playing')break}const t0=time;
 for(let i=0;i<240;i++){time+=.05;flowTick(.05);let wet=0;for(const x of FLOW.D)if(x>1)wet++;maxWet=Math.max(maxWet,wet);for(const u of v)if(u.wadeT>time){wade=true;slowK=Math.min(slowK,u.wadeK)}}
 o.broken=d.broken;o.maxWet=maxWet;o.wade=wade;o.slowK=slowK;o.lost=1-v.reduce((s,u)=>s+u.hp,0)/hp0;o.swept=v.filter(u=>u.sweptAt).length;o.dryLost=1-dry.reduce((s,u)=>s+u.hp,0)/hp3;o.dryWet=dry.filter(u=>u.wadeT>t0).length;o.behind=!!behind[0]&&bk.length;o.behindLost=1-bk.reduce((s,u)=>s+u.hp,0)/hp4;o.behindWet=bk.filter(u=>u.wadeT>t0).length;
 for(let i=0;i<300&&FLOW.live;i++){time+=.05;flowTick(.05)}o.drained=!FLOW.live&&!FLOW.D.some(x=>x>.05);
 // 같은 둑은 다시 터뜨릴 수 없다
 o.again=damNear(d.x,d.y)===null;return o});
assert.equal(r.relief,true,'버들골은 기본 3D');assert.equal(r.dams,1,'저수지 하나');for(const [a,b2] of r.zone){assert.ok(a>150&&a<1200,'물길 범위 '+a);assert.ok(b2>20,'급류 범위 '+b2)}
assert.deepEqual(r.ringNear,['dam'],'가까우면 둑 터뜨리기');assert.deepEqual(r.ringMid,['dam:off'],'조금 멀면 흐린 안내');assert.ok(r.plan.includes('dam'),'계획에 들어감');assert.equal(r.pickMode,'dam','방향 고르기 상태');assert.equal(r.firstQ,r.opp,'처음 누른 쪽');assert.equal(r.secondQ,r.Q,'다른 쪽을 누르면 바뀜');assert.ok(!r.planBefore,'한 번만 누르면 아직 안 터뜨림');assert.equal(r.planQ,r.Q,'같은 쪽 두 번이면 그 방향으로 계획');assert.equal(r.modeAfter,null);
for(const D of r.dir){const bad=D.filter(x=>x>.12);assert.ok(bad.length===0,'고른 반대쪽으로 새는 물 12% 이하 '+JSON.stringify(D.map(x=>+x.toFixed(2))))}
if(r.behind){assert.equal(r.behindWet,0,'반대쪽 비탈은 젖지 않음');assert.ok(r.behindLost<.001,'반대쪽 피해 없음')}assert.ok(r.deepFound>0);
assert.ok(r.armed&&r.armedBy===0,'실행하면 둑을 터뜨림');assert.ok(r.broken,'둑 붕괴');assert.ok(r.maxWet>100,'물이 퍼짐 '+r.maxWet);assert.ok(r.wade&&r.slowK<.9,'물 속 감속 '+r.slowK);
assert.ok(r.lost>.08&&r.lost<.6,'급류 피해 '+r.lost.toFixed(3));assert.ok(r.swept>=3,'휩쓸림 '+r.swept);assert.equal(r.dryWet,0,'고지는 섬');assert.ok(r.dryLost<.001,'고지 피해 없음');assert.ok(r.drained,'물이 빠짐');assert.ok(r.again,'둑은 한 번');
// 적: 우리 병사가 물길에 몰려 있고 적이 둑 곁에 있으면 터뜨린다
const ai=await p.evaluate(()=>{setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice();flowEnsure();const d=dams[0];const o={};o.before=d.at;let Q=2,bn=-1;for(let q=0;q<8;q++){const n=damZone(d,q).deep.length;if(n>bn){bn=n;Q=q}}o.Q=Q;const deep=damZone(d,Q).deep.map(k=>({x:(k%FLOW.nx)*60+30,y:Math.floor(k/FLOW.nx)*60+30})).filter(c=>Math.hypot(c.x-d.x,c.y-d.y)>250);for(const u of apUnits(1)){const c=deep[0];u.x=c.x+Math.random()*30;u.y=c.y+Math.random()*30}
 FLOW.ai=0;flowTick(.05);o.noFoe=!d.at;const foe=units.find(u=>u.side&&u.hp>0&&isSoldier(u));foe.x=d.x+120;foe.y=d.y;for(let k=0;k<10;k++){FLOW.ai=0;flowTick(.05)}o.wait=!d.at&&d.foeT!=null;time+=DAM_FOE_WAIT;for(let k=0;k<10&&!d.at;k++){FLOW.ai=0;flowTick(.05)}o.at=d.at>0;o.by=d.by;o.q=d.q;{const[own,foe2]=damCount(d,d.q,1);o.inZone=foe2;o.own=own;let mx=0;for(let q=0;q<8;q++){const[a,f]=damCount(d,q,1);mx=Math.max(mx,f*2-a*3)}o.best=mx;o.score=foe2*2-own*3}return o});
assert.ok(ai.noFoe,'적이 멀면 안 터뜨림');assert.ok(ai.wait,'적은 둑을 점령해도 한 턴 기다림');assert.ok(ai.at&&ai.by===1,'적이 둑을 터뜨림');assert.ok(ai.inZone>=5&&ai.own<=ai.inZone/3&&ai.score===ai.best,'적은 우리 병사가 가장 많이 몰리고 자기 병사는 적은 쪽으로 튼다 '+JSON.stringify(ai));
// 수공 계략도 3D 전장에서는 흐르는 물이 된다
const st=await p.evaluate(()=>{setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice();flowEnsure();const h=HILLS[2];floods.push({x:h.x,y:h.y,dir:0,at:time,r:340,life:0,max:6,g:1});const n=units.filter(u=>u.hp>0).length;stratTick(.05);for(let i=0;i<40;i++){time+=.05;flowTick(.05)}let wet=0;for(const x of FLOW.D)if(x>1)wet++;return{wet,done:floods.every(w=>w.done)}});
assert.ok(st.wet>20&&st.done,'수공이 물길로 '+JSON.stringify(st));
// 시점: 단추·키로 45°씩, 실행 중에도, 놓으면 가까운 45°에 붙고, 클로즈업이 되돌리지 않는다
const cam=await p.evaluate(()=>{setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice();const o={};const tick=n=>{for(let i=0;i<n;i++)orbitTick(.05)};
 o.plan=canOrbit();document.querySelector('[data-orbit="cw"]').click();tick(10);o.cw=battleAngle;document.querySelector('[data-orbit="ccw"]').click();document.querySelector('[data-orbit="ccw"]').click();tick(10);o.ccw=battleAngle;
 dispatchEvent(new KeyboardEvent('keydown',{key:'.'}));tick(10);o.key=battleAngle;
 goTurn();for(let i=0;i<10;i++)advancePhase(.05);o.play=state==='playing'&&canOrbit();cine.a0=0;cine.aBack=null;orbitStep(1);tick(10);o.playTurn=battleAngle;o.a0=cine.a0;o.aBack=cine.aBack;
 setBattleAngle(Math.PI/2+.08);orbitSnap();tick(10);o.snap=battleAngle;setBattleAngle(Math.PI/2+.4);orbitSnap();tick(10);o.noSnap=battleAngle;
 const w=unproject(camX+VW/2,camY+VH/2);orbitTo(Math.PI);tick(10);const w2=unproject(camX+VW/2,camY+VH/2);o.centerKept=Math.hypot(w.x-w2.x,w.y-w2.y);return o});
const Q=Math.PI/4,near=(a,b)=>Math.abs(((a-b)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)<1e-3;
assert.ok(cam.plan&&near(cam.cw,Q)&&near(cam.ccw,-Q)&&near(cam.key,0),'단추·키 45° '+JSON.stringify(cam));assert.ok(cam.play&&near(cam.playTurn,Q),'실행 중 회전');assert.ok(cam.a0===null&&cam.aBack===null,'손으로 돌린 각도는 클로즈업이 되돌리지 않음');assert.ok(near(cam.snap,Math.PI/2),'가까우면 45°에 붙음');assert.ok(Math.abs(cam.noSnap-(Math.PI/2+.4))<1e-6,'멀면 그대로');assert.ok(cam.centerKept<2,'돌려도 화면 가운데 유지 '+cam.centerKept);
// 두 손가락 비틀기: 실제 터치 포인터 두 개를 돌리면 시점이 돈다
for(const v of [{width:390,height:844},{width:844,height:390}]){const q=await open('',v,{hasTouch:true,isMobile:true});const cdp=await q.context().newCDPSession(q);const c=await q.evaluate(()=>{const r=canvas.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,a0:battleAngle}}),R=70,pt=a=>[{x:c.x-Math.cos(a)*R,y:c.y-Math.sin(a)*R,id:1},{x:c.x+Math.cos(a)*R,y:c.y+Math.sin(a)*R,id:2}];
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt(0)});for(let i=1;i<=10;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:pt(i*.08)});const mid=await q.evaluate(()=>battleAngle);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const t=await q.evaluate(()=>{for(let i=0;i<10;i++)orbitTick(.05);const hd=document.querySelector('#battle-orbit').getBoundingClientRect();return{end:battleAngle,fits:hd.right<=innerWidth+1&&hd.left>=-1,wide:document.documentElement.scrollWidth<=innerWidth+1}});t.a0=c.a0;t.mid=mid;
 assert.ok(t.mid-t.a0>.5&&t.mid-t.a0<.8,'비틀면 회전 '+JSON.stringify(t));assert.ok(near(t.end,Q),'놓으면 45°에 붙음 '+t.end);assert.ok(t.fits&&t.wide,'시점 단추가 화면 안 '+JSON.stringify(v));await q.close()}
// 모든 장: 3D·저수지 둘·물길 범위
const all=await p.evaluate(()=>{const out=[];for(const r of ['qing','xuan']){setRoute(r);for(const c of SAGA){newRealm();showRealm();titleHide();R.saga.act=c.act;launchChapter(c);hideBattleVoice();flowEnsure();out.push([c.id,hasRelief(),dams.length,Math.min(...dams.map(d=>Math.max(damZone(d,2).deep.length,damZone(d,6).deep.length)))])}}return out});
for(const [id,rel,n,deep] of all){assert.ok(rel,id+' 3D');assert.equal(n,1,id+' 저수지');assert.ok(deep>20,id+' 급류 '+deep)}assert.equal(all.length,26);
// 실제 배치: 한 판에 둑은 하나 이하, 둑 없는 판이 더 많다
const real=await p.evaluate(()=>{DAM_EVERY=false;const out={};for(const r of ['qing','xuan']){setRoute(r);for(const c of SAGA){newRealm();showRealm();titleHide();R.saga.act=c.act;launchChapter(c);hideBattleVoice();flowEnsure();out[c.id]=dams.length}}DAM_EVERY=true;return out});
{const v=Object.values(real);assert.ok(v.every(n=>n<=1),'한 판에 둑 하나 이하 '+JSON.stringify(real));const on=v.filter(n=>n===1).length;assert.ok(on>=4&&on<=13,'둑 있는 판 '+on);for(const id of Object.keys(DAMS_EXPECT))assert.equal(real[id],1,id+' 둑')}
// 동작 줄이기: 단추 회전은 즉시
{const q=await open('',{width:1280,height:800},{reducedMotion:'reduce'});const a=await q.evaluate(()=>{orbitStep(1);return battleAngle});assert.ok(near(a,Q),'동작 줄이기면 바로');await q.close()}
assert.deepEqual(errors,[]);console.log('water-flow ok',JSON.stringify({zone:r.zone,maxWet:r.maxWet,lost:+r.lost.toFixed(3),slowK:+r.slowK.toFixed(2)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
