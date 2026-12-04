// 버들골 3D 물길: 저수지 둑을 터뜨리면 물이 높이를 따라 비탈 아래로 흘러 부대를 휩쓸고, 고지는 섬이 되며, 물은 빠진다.
// 시점: ⟲⟳ 45° 단추·, . 키·두 손가락 비틀기·실행 중 회전, 손으로 돌린 각도는 클로즈업이 되돌리지 않는다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),base=(process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/');
const errors=[],open=async(q,v={width:1280,height:800},o={})=>{const p=await b.newPage({viewport:v,...o});p.on('pageerror',e=>errors.push(String(e)));await p.goto(base+q,{waitUntil:'load'});await p.waitForFunction(()=>typeof launchChapter==='function');await p.evaluate(()=>{RING_SIMPLE=false;DAM_ON=true});await p.evaluate(()=>{window.requestAnimationFrame=()=>0;CINE_OPEN=false;window.goTurn=()=>{apCancelAdvance();for(const g of [...apPending()])apMark(g);closeRing(true);resumeCombat(true)};setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice()});return p};
// 3D는 기본으로 켜져 있고 ?relief=0이면 꺼진다
{const p=await open('?relief=0');assert.equal(await p.evaluate(()=>hasRelief()||flowEnsure()),false,'?relief=0이면 3D·물길 없음');await p.close()}
const p=await open('');
const r=await p.evaluate(()=>{const o={relief:hasRelief()};flowEnsure();o.dams=dams.length;o.zone=dams.map(d=>[d.zone.length,d.zone.deep.length]);
 // 저수지 280 안의 부대에만 「둑 터뜨리기」가 켜진다
 const d=dams[0],g=1,us=apUnits(g);for(const u of us){u.x=d.x+150+Math.random()*30;u.y=d.y+120+Math.random()*30}selected=g;o.ringNear=ringKeys(g,true).filter(k=>k.startsWith('dam'));
 for(const u of us){u.x=d.x+600;u.y=d.y+300}o.ringMid=ringKeys(g,true).filter(k=>k.startsWith('dam'));for(const u of us){u.x=d.x+150;u.y=d.y+120}
 // 계획에 넣고 실행하면 둑이 무너지고 물이 흐른다
 apAdd('dam');o.plan=apPlan(g).map(a=>a.kind);
 // 물길 깊은 곳(저수지에서 300~450)에 다른 부대를 둔다
 const deep=d.zone.deep.map(k=>({x:(k%FLOW.nx)*60+30,y:Math.floor(k/FLOW.nx)*60+30})).filter(c=>{const r=Math.hypot(c.x-d.x,c.y-d.y);return r>300&&r<450}),v=apUnits(2);for(const u of v){const c=deep[0];u.x=c.x+Math.random()*30;u.y=c.y+Math.random()*30}const hp0=v.reduce((s,u)=>s+u.hp,0);o.deepFound=deep.length;
 // 고지 꼭대기(다른 언덕)의 부대는 젖지 않는다
 const h2=HILLS[2],dry=apUnits(3);for(const u of dry){u.x=h2.x+Math.random()*20;u.y=h2.y+Math.random()*20}const hp3=dry.reduce((s,u)=>s+u.hp,0);
 goTurn();for(let i=0;i<60&&!d.at;i++)advancePhase(.05);o.armed=!!d.at;o.armedBy=d.by;
 let maxWet=0,wade=false,slowK=1;for(let i=0;i<80;i++){advancePhase(.05);if(state!=='playing')break}const t0=time;
 for(let i=0;i<240;i++){time+=.05;flowTick(.05);let wet=0;for(const x of FLOW.D)if(x>1)wet++;maxWet=Math.max(maxWet,wet);for(const u of v)if(u.wadeT>time){wade=true;slowK=Math.min(slowK,u.wadeK)}}
 o.broken=d.broken;o.maxWet=maxWet;o.wade=wade;o.slowK=slowK;o.lost=1-v.reduce((s,u)=>s+u.hp,0)/hp0;o.swept=v.filter(u=>u.sweptAt).length;o.dryLost=1-dry.reduce((s,u)=>s+u.hp,0)/hp3;o.dryWet=dry.filter(u=>u.wadeT>t0).length;
 for(let i=0;i<300&&FLOW.live;i++){time+=.05;flowTick(.05)}o.drained=!FLOW.live&&!FLOW.D.some(x=>x>.05);
 // 같은 둑은 다시 터뜨릴 수 없다
 o.again=damNear(d.x,d.y)===null;return o});
assert.equal(r.relief,true,'버들골은 기본 3D');assert.equal(r.dams,2,'저수지 둘');for(const [a,b2] of r.zone){assert.ok(a>150&&a<1200,'물길 범위 '+a);assert.ok(b2>20,'급류 범위 '+b2)}
assert.deepEqual(r.ringNear,['dam'],'가까우면 둑 터뜨리기');assert.deepEqual(r.ringMid,['dam:off'],'조금 멀면 흐린 안내');assert.ok(r.plan.includes('dam'),'계획에 들어감');assert.ok(r.deepFound>0);
assert.ok(r.armed&&r.armedBy===0,'실행하면 둑을 터뜨림');assert.ok(r.broken,'둑 붕괴');assert.ok(r.maxWet>100,'물이 퍼짐 '+r.maxWet);assert.ok(r.wade&&r.slowK<.9,'물 속 감속 '+r.slowK);
assert.ok(r.lost>.08&&r.lost<.6,'급류 피해 '+r.lost.toFixed(3));assert.ok(r.swept>=3,'휩쓸림 '+r.swept);assert.equal(r.dryWet,0,'고지는 섬');assert.ok(r.dryLost<.001,'고지 피해 없음');assert.ok(r.drained,'물이 빠짐');assert.ok(r.again,'둑은 한 번');
// 적: 우리 병사가 물길에 몰려 있고 적이 둑 곁에 있으면 터뜨린다
const ai=await p.evaluate(()=>{setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[0]);hideBattleVoice();flowEnsure();const d=dams[1];const o={};o.before=d.at;const deep=d.zone.deep.map(k=>({x:(k%FLOW.nx)*60+30,y:Math.floor(k/FLOW.nx)*60+30})).filter(c=>Math.hypot(c.x-d.x,c.y-d.y)>250);for(const u of apUnits(1)){const c=deep[0];u.x=c.x+Math.random()*30;u.y=c.y+Math.random()*30}
 FLOW.ai=0;flowTick(.05);o.noFoe=!d.at;const foe=units.find(u=>u.side&&u.hp>0&&isSoldier(u));foe.x=d.x+120;foe.y=d.y;FLOW.ai=0;flowTick(.05);o.at=d.at>0;o.by=d.by;return o});
assert.ok(ai.noFoe,'적이 멀면 안 터뜨림');assert.ok(ai.at&&ai.by===1,'적이 둑을 터뜨림');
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
const all=await p.evaluate(()=>{const out=[];for(const r of ['qing','xuan']){setRoute(r);for(const c of SAGA){newRealm();showRealm();titleHide();R.saga.act=c.act;launchChapter(c);hideBattleVoice();flowEnsure();out.push([c.id,hasRelief(),dams.length,Math.min(...dams.map(d=>d.zone.deep.length))])}}return out});
for(const [id,rel,n,deep] of all){assert.ok(rel,id+' 3D');assert.equal(n,2,id+' 저수지');assert.ok(deep>20,id+' 급류 '+deep)}assert.equal(all.length,26);
// 동작 줄이기: 단추 회전은 즉시
{const q=await open('',{width:1280,height:800},{reducedMotion:'reduce'});const a=await q.evaluate(()=>{orbitStep(1);return battleAngle});assert.ok(near(a,Q),'동작 줄이기면 바로');await q.close()}
assert.deepEqual(errors,[]);console.log('water-flow ok',JSON.stringify({zone:r.zone,maxWet:r.maxWet,lost:+r.lost.toFixed(3),slowK:+r.slowK.toFixed(2)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
