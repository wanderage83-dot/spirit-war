// 경쾌하게: 실행 빨리감기(수동 ×2·자동 ×2.5·연출 중 1), 지난 공격 자동 이어 가기·고르면 해제, 마지막 명령 뒤 바로 실행·끄기
const {chromium}=require('playwright');const url=(process.argv[2]||'http://127.0.0.1:8782')+'/?lite=1';
(async()=>{const b=await chromium.launch();const errs=[];let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}};
for(const vp of[{width:390,height:844},{width:844,height:390},{width:1280,height:800}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));await p.goto(url);await p.waitForFunction(()=>typeof liteAuto==='function');await p.evaluate(()=>{KEEP_FORCE=false;FF_AUTO=2.5});
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const o={};localStorage.removeItem(LITE_KEY);startNewRealm('qing',true);titleHide();launchChapter(SAGA.find(c=>c.id==='c3'));await W(300);
// 빨리감기
for(const g of apAlive())apMark(g);apReadyClose();resumeCombat(true);o.st=state;hudStack();const fb=document.querySelector('#ffbtn');o.btn=!!fb&&!fb.hidden;
units.filter(u=>u.side).forEach(u=>u.seen=false);ff.t=-9;o.auto=ffMul();units.filter(u=>u.side).forEach(u=>u.seen=true);const al=units.find(u=>!u.side&&isSoldier(u)&&u.hp>0),en=units.find(u=>u.side===1&&isSoldier(u)&&u.hp>0);en.x=al.x+200;en.y=al.y;ff.t=-9;o.calm=ffMul();fb.click();ff.t=-9;o.man=ffMul();slowmo=.5;o.slow=ffMul();slowmo=0;fb.click();
// 자동 이어 가기
const g=1;ap.intent.set(g,en);ap.intentKind=ap.intentKind||new Map();apEndRound();o.round=ap.round;o.autoPlan=apPlan(g)[0]?.auto===1&&ap.done.has(g);choose(g);o.claimed=!apPlan(g).length&&!ap.done.has(g);
// 바로 실행
ap.plans.clear();ap.done.clear();ap.advance=null;state='planning';for(const k of apAlive())if(k!==0)apMark(k);selected=0;apMark(0);apNext(0);o.quick=state==='playing';
// 끄면 확인 창
state='planning';ap.plans.clear();ap.done.clear();liteSetQuick(false);for(const k of apAlive())apMark(k);apNext(0);o.ready=!!apReady&&state==='planning';const q=document.querySelector('#apready-quick');o.qbox=!!q&&!q.hidden&&!q.querySelector('input').checked;const bx=document.querySelector('#apready .ready-box').getBoundingClientRect();o.fit=bx.bottom<=innerHeight+1;return o});
ok(r.st==='playing'&&r.btn,'btn '+JSON.stringify(r));ok(r.auto===2.5&&r.calm===1&&r.man===2&&r.slow===1,'ff '+[r.auto,r.calm,r.man,r.slow]);ok(r.round>=2&&r.autoPlan&&r.claimed,'auto '+JSON.stringify(r));ok(r.quick,'quick');ok(r.ready&&r.qbox&&r.fit,'ready '+JSON.stringify(r));await p.close()}
const p=await b.newPage();await p.goto(url.replace('?lite=1',''));await p.waitForFunction(()=>typeof liteAuto==='function');ok(await p.evaluate(()=>LITE_ON===false&&ffMul()===1&&!liteQuick()),'off under webdriver');
ok(!errs.length,'errors '+errs.join('|'));console.log(fail?'FAILED '+fail:'lite-play OK');await b.close();process.exit(fail?1:0)})();
