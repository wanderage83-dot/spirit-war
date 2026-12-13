// 리듬·기세: 북 박자, 기세→총공격, 호령, 붕괴 도미노, 지난 공격 반복
const {chromium}=require('playwright');const url=(process.argv[2]||'http://127.0.0.1:8782')+'/?rhythm=1';
(async()=>{const b=await chromium.launch();const errs=[];let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m)}};
for(const vp of[{width:390,height:844},{width:844,height:390},{width:1280,height:800}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));await p.goto(url);await p.waitForFunction(()=>typeof startNewRealm==='function'&&typeof rhyTick==='function');await p.evaluate(()=>{KEEP_FORCE=false;CRY_ON=true});
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const o={};startNewRealm('qing',true);titleHide();launchChapter(SAGA.find(c=>c.id==='c3'));await W(300);o.on=RHY_ON;hudStack();o.hud=!!document.querySelector('#rhyhud')&&!document.querySelector('#rhyhud').hidden;
// 기세
const al=units.find(u=>!u.side&&u.hp>0&&isSoldier(u)),en=units.filter(u=>u.side===1&&u.hp>0&&isSoldier(u)&&canRout(u));const e0=en[0];
rhyFlank(al,e0,2);o.g1=rhy.gauge;rhyFlank(al,e0,2);o.g2=rhy.gauge;rhyGain(200);o.full=rhy.gauge===MOM_MAX;
o.atk0=bfv(al,'atk');rhyArm();o.armed=rhy.armed;hudStack();o.lab=document.querySelector('#mombtn span').textContent;
// 실행
for(const g of apAlive())apMark(g);apReadyClose();resumeCombat(true);o.state=state;o.out=rhy.allOut>time;o.atk1=bfv(al,'atk');o.spd1=bfv(al,'spd');o.foe=bfv(e0,'atk');o.g3=rhy.gauge;
// 박자
units.forEach(u=>{if(u.type!=='keep')u.cd=.5});advancePhase(.05);o.beat0=rhy.beat;o.sync=units.filter(u=>u.hp>0&&isSoldier(u)).every(u=>u.cd<.2);for(let i=0;i<82;i++)advancePhase(.05);o.beat1=rhy.beat;
// 호령: 박자 직후 = 완벽
ap.elapsed=4.1;o.cryOk=rhyCryOk();o.perf=rhyCry();o.cry=bfv(al,'atk');o.again=rhyCryOk();
// 박자 밖 = 보통
rhy.cryRound=-1;rhy.cryUntil=-9;rhy.allOut=-9;ap.elapsed=6;rhy.clashAt=-9;o.perf2=rhyCry();o.cry2=bfv(al,'atk');hudStack();o.act=document.querySelector('#rhyact span').textContent;
// 도미노
rhy.cryUntil=-9;const sq=e0.squad,c=centroid(units.filter(u=>u.squad===sq&&u.hp>0));const near=[...new Set(en.map(u=>u.squad))].filter(q=>q!==sq).slice(0,2);near.forEach((q,i)=>{units.filter(u=>u.squad===q&&u.hp>0).forEach((u,j)=>{u.x=c.x+120+i*90+j*4;u.y=c.y+60});mor(q).v=i?15:60});
routSquad(sq);o.m0=mor(near[0]).v;o.q=rhy.dom.length;for(let i=0;i<30;i++)advancePhase(.05);o.dom=mor(near[1]).rout>0;o.keep=!(mor(near[0]).rout>0);
// 반복
state='planning';ap.round=3;ap.plans.clear();ap.done.clear();ap.advance=null;const tg=units.find(u=>u.side===1&&u.hp>0&&isSoldier(u)&&!(mor(u.squad).rout>0));tg.seen=true;tg.hid=false;ap.intent.set(1,tg);ap.intentKind=ap.intentKind||new Map();o.rl=rhyRepeatList().length;o.rn=rhyRepeat();o.plan=apPlan(1)[0]?.kind;o.done=ap.done.has(1);
hudStack();const w=document.querySelector('#rhyhud').getBoundingClientRect();o.in=w.right<=innerWidth+1&&w.left>=0&&w.top>=0;const fh=document.querySelector('#foodhud').getBoundingClientRect();o.nov=w.top>=fh.bottom-1;return o});
ok(r.on&&r.hud,'hud');ok(r.g1===6&&r.g2===6,'flank gain rate-limited '+r.g1+','+r.g2);ok(r.full&&r.armed&&/총공격/.test(r.lab),'full/arm');ok(r.state==='playing'&&r.out&&Math.abs(r.atk1/r.atk0-1.25)<1e-6&&Math.abs(r.spd1-1.2)<.01&&r.foe===1&&r.g3===0,'allout '+JSON.stringify(r));ok(r.beat0===0&&r.sync&&r.beat1===1,'beat '+r.beat0+r.sync+r.beat1);ok(r.cryOk&&r.perf===true&&!r.again&&r.cry>1.9,'cry perfect '+r.cry);ok(r.perf2===false&&Math.abs(r.cry2-1.3)<1e-6,'cry normal '+r.cry2);ok(r.m0===38&&r.q===1&&r.dom&&r.keep,'domino '+JSON.stringify([r.m0,r.q,r.dom,r.keep]));ok(r.rl>=1&&r.rn>=1&&['attack','engage'].includes(r.plan)&&r.done,'repeat '+r.plan);ok(r.in&&r.nov,'layout '+vp.width);await p.close()}
// 끄면 영향 없음
const p=await b.newPage();await p.goto(url.replace('?rhythm=1',''));await p.waitForFunction(()=>typeof rhyTick==='function');ok(await p.evaluate(()=>RHY_ON===false&&rhyBf({side:0},'atk')===1),'off under webdriver');
ok(!errs.length,'errors '+errs.join('|'));console.log(fail?'FAILED '+fail:'rhythm OK');await b.close();process.exit(fail?1:0)})();
