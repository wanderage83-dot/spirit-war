// 밸런스: 우리 편의 정면 공격은 절반(활 ×0.7), 옆·뒤로 돌아가야 이긴다. 「목적지 도달」(c5)은 군주가 다가갈수록 세 번 저지대가 나타난다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);await p.evaluate(()=>{BENT_ON=false});
const r=await p.evaluate(()=>{titleHide();setRoute('qing');newRealm();showRealm();launchChapter(SAGA.find(c=>c.id==='c5'));const o={};
const e=units.find(u=>u.hp>0&&u.side===1&&u.type==='spear'&&!u.guardLord);const a=units.find(u=>u.hp>0&&u.side===0&&u.type==='shield'&&!u.royalGuard);const ar=units.find(u=>u.hp>0&&u.side===0&&u.type==='bow');
const at=(u,k)=>{const d=e.dir;u.x=e.x+Math.cos(d+k)*60;u.y=e.y+Math.sin(d+k)*60;return attackDamage(u,e)};
o.front=at(a,0);o.side=at(a,Math.PI/2);o.back=at(a,Math.PI);o.bowFront=at(ar,0);o.bowBack=at(ar,Math.PI);
a.x=e.x+Math.cos(e.dir)*60;a.y=e.y+Math.sin(e.dir)*60;o.frontMul=frontHard(a,e);o.enemyHits=frontHard(e,a);
const h=units.find(u=>u.type==='hero'&&u.hp>0),s=goalState;o.goal=battleCfg.goal.t;const n0=units.filter(u=>u.harass).length;
const sx=s.spot.x,sy=s.spot.y,hx=h.x,hy=h.y;o.counts=[];for(const f of [.9,.6,.35,.15]){h.x=sx+(hx-sx)*f;h.y=sy+(hy-sy)*f;goalTick(0,null);o.counts.push(units.filter(u=>u.harass&&u.hp>0).length)}
o.rh=s.rh;o.chase=units.filter(u=>u.harass&&u.hp>0).every(u=>u.order==='attack'&&u.focus===h);o.n0=n0;
o.help=HELP.join('').includes('정면은 절반');return o});
console.log(JSON.stringify(r));
assert.ok(r.front>0&&r.front<r.side&&r.side<r.back,'정면<옆<뒤');assert.ok(Math.abs(r.front/r.back-.25)<.05,'정면은 뒤의 1/4 '+(r.front/r.back));
assert.ok(r.bowFront/r.bowBack>.3&&r.bowFront/r.bowBack<.4,'활 정면 ×0.7 '+(r.bowFront/r.bowBack));
assert.equal(r.frontMul,.5);assert.equal(r.enemyHits,1,'적의 공격은 그대로');
assert.equal(r.goal,'reach');assert.equal(r.n0,0);assert.equal(r.rh,3,'저지대 세 번');assert.ok(r.counts[0]===0&&r.counts[1]>0&&r.counts[2]>r.counts[1]&&r.counts[3]>r.counts[2],'다가갈수록 늘어남 '+r.counts);assert.ok(r.chase,'저지대는 군주를 노림');assert.ok(r.help);
assert.deepEqual(errs,[]);await b.close();console.log('front-reach ok')})().catch(e=>{console.error(e);process.exit(1)});
