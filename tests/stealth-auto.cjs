// 잠행 전략: 자동 잠행(숲·덤불 구간), 발각 손해(정면 시야), 등 뒤 안전, 적의 잠행 우회, 정면 방패진 판, 경로 미리보기.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const o={};const open=id=>{closeModal();titleHide();CHRON=false;setRoute(id[0]==='x'?'xuan':'qing');newRealm();storyState().intro=true;showRealm();BASE_TURN_MENU=false;launchChapter(SAGA.find(c=>c.id===id))};
open('c7');o.front=battleCfg.frontHard;o.brief=goalHeadline&&true;
// 1) 자동 잠행: 덤불 한가운데로 옮긴 부대가 이동 명령 중이면 숨는다
let spot=null;for(let x=300;x<WW-300&&!spot;x+=80)for(let y=300;y<WH-300;y+=80){if(walkable(x,y)&&coverAt(x,y)&&coverNear(x,y)&&units.every(u=>u.side!==1||Math.hypot(u.x-x,u.y-y)>700)){spot={x,y};break}}
const g=1,us=apUnits(g);us.forEach((u,i)=>{u.x=u.tx=u.rx=spot.x+(i%4-1.5)*40;u.y=u.ty=u.ry=spot.y+Math.floor(i/4)*40});selected=g;apAdd('move',{x:spot.x+60,y:spot.y+60});for(let n=0;n<12&&apPending().length;n++){selected=apPending()[0];apSkip()}closeRing();apReadyClose();resumeCombat(true);for(let i=0;i<20;i++)advancePhase(1/30);o.autoStealth=us.filter(u=>u.stealth&&u.autoSn).length;o.slow=AUTO_SNEAK_SPD;visAt=0;computeVision();o.hid=us.filter(u=>u.hid).length;
// 2) 발각: 적 정면 120에 숨은 부대 → 발각·기절·사기·역습 배율
const e=units.find(u=>u.hp>0&&u.side===1&&u.order==='hold'&&u.type!=='boss'&&!u.guardLord);alertAt=-99;const al=apUnits(2);const m0=mor(al[0].squad).v;for(const u of al){u.x=e.x+Math.cos(e.dir)*110;u.y=e.y+Math.sin(e.dir)*110;u.stealth=true;u.autoSn=true;u.caughtT=0;u.exposedT=0}visAt=0;computeVision();o.caught=al.filter(u=>u.caughtT>time).length===al.length;o.stun=al[0].stun>=1;o.mor=m0-mor(al[0].squad).v;o.exposed=al[0].exposedT>time;o.alert=document.querySelector('#powerup')?.textContent||'';
const t=al[0],base=attackDamage(e,t);t.caughtT=0;const plain=attackDamage(e,t);o.counter=+(base/plain).toFixed(2);
// 3) 등 뒤(숲 속)로 다가가면 안전 / 4) 정면 방패진
const d0=e.dir;e.x=spot.x+Math.cos(d0)*75;e.y=spot.y+Math.sin(d0)*75;e.order='hold';for(const v of units)if(v.side===1&&v!==e&&Math.hypot(v.x-spot.x,v.y-spot.y)<500)v.hp=0;const al3=apUnits(3);for(const u of al3){u.x=spot.x;u.y=spot.y;u.stealth=true;u.autoSn=true;u.caughtT=0;u.exposedT=0;u.revT=0}visAt=0;computeVision();o.rearSafe=al3.every(u=>!(u.caughtT>time));o.eOrder=e.order;
o.frontMul=1;o.rearMul=0;for(let k=0;k<16;k++){const q={x:e.x+Math.cos(k/16*6.283)*60,y:e.y+Math.sin(k/16*6.283)*60,side:0},asp=attackAspect(q,e),m=frontHard(q,e);if(asp==='front')o.frontMul=Math.min(o.frontMul,m);if(asp==='back')o.rearMul=Math.max(o.rearMul,m)}
// 5) 적의 잠행 우회(2턴 끝)
open('c7');for(let r=0;r<2;r++){for(let n=0;n<12&&apPending().length;n++){selected=apPending()[0];apSkip()}closeRing();apReadyClose();resumeCombat(true);for(let i=0;i<500&&state==='playing';i++)advancePhase(1/30)}o.flank=flankState?.us?.length||0;o.flankAI=!!flankState?.us?.every(u=>u.sneakAI&&u.order==='wave'&&u.route?.length);
for(let n=0;n<12&&apPending().length;n++){selected=apPending()[0];apSkip()}closeRing();apReadyClose();resumeCombat(true);let sn=0;for(let i=0;i<360;i++){advancePhase(1/30);if(flankState.us.some(u=>u.hp>0&&u.stealth))sn++}o.flankSneakFrames=sn;
// 6) 적 잠행 부대를 찾아내면 금빛 알림
const fu=flankState.us.filter(u=>u.hp>0);for(const u of fu){u.stealth=true;u.autoSn=true;u.caughtT=0;u.exposedT=0;u.revT=0}const ally=apUnits(1)[0];const f0=fu[0];ally.x=f0.x+100;ally.y=f0.y;ally.dir=Math.PI;ally.revT=0;visAt=0;computeVision();o.enemyCaught=fu.some(u=>u.caughtT>time);
// 7) 다른 판은 정면 방패진 없음
open('c3');o.c3front=battleCfg.frontHard;
// 8) 미리보기
open('c7');selected=1;let txt=[];const ft=ctx.fillText;ctx.fillText=function(t){txt.push(t);return ft.apply(this,arguments)};const u1=apUnits(1);let tgt=null;for(let x=300;x<WW-300&&!tgt;x+=80)for(let y=300;y<WH-300;y+=80)if(walkable(x,y)&&coverAt(x,y)&&Math.hypot(x-centroid(u1).x,y-centroid(u1).y)<1400){tgt={x,y};break}apAdd('move',tgt);drawSneakPreview();ctx.fillText=ft;o.preview=txt.includes('🌫 숨어서 이동');
o.help=HELP.join('').includes('발각');return o});
console.log(JSON.stringify(r));
assert.equal(r.front,true,'c7 정면 방패진');assert.ok(r.autoStealth>=6,'숲 속 이동은 자동 잠행');assert.ok(r.hid>=6,'숨은 부대는 보이지 않음');assert.ok(r.caught&&r.stun&&r.exposed,'정면에서 발각');assert.ok(r.mor>=20,'발각 사기 손실');assert.equal(r.counter,1.35,'발각된 부대는 역습 ×1.35');assert.ok(/발각/.test(r.alert),'발각 경보');assert.ok(r.rearSafe,'등 뒤로는 안전');assert.equal(r.frontMul,.45);assert.equal(r.rearMul,1);assert.ok(r.flank>=4&&r.flankAI,'적 잠행 우회 부대');assert.ok(r.flankSneakFrames>0,'적도 숲에서 숨어 온다');assert.ok(r.enemyCaught,'적 잠행 부대도 발각');assert.equal(r.c3front,false);assert.ok(r.preview,'숨어서 이동 미리보기');assert.ok(r.help,'도움말');assert.deepEqual(errs,[]);console.log('PASS stealth auto');await b.close()})();
