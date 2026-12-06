// 본진 정문: 적이 가까이 오면 닫혀 부숴야 들어오고, 시설이 무너지면 강화가 사라지며, 본진·시설·망루가 모두 무너져야 패배한다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{titleHide();setRoute('qing');newRealm();showRealm();launchChapter(SAGA.find(c=>c.id==='c4'));const o={};const g=units.find(u=>u.door);o.has=!!g;o.open0=g.open;
const gx=g.x,gy=g.y;o.walk0=walkable(gx,gy);
// 적 하나를 문 앞에 둔다 → 닫힘
const e=units.find(u=>u.side===1&&u.hp>0&&u.type==='spear');for(const u of units)if(u.side&&u.hp>0&&!['keep','gate'].includes(u.type)&&u!==e){u.x=200;u.y=200}const al=units.filter(u=>!u.side&&u.hp>0&&u.type!=='keep'&&Math.abs(u.x-gx)<g.w/2+22&&Math.abs(u.y-gy)<g.h/2+22);e.x=gx;e.y=gy-300;doorT=0;doorTick(.3);o.jam=al.length?g.jam&&g.open:true;o.nJam=al.length;for(const u of al){u.x=gx;u.y=gy+400}e.x=gx;e.y=gy-300;doorT=0;doorTick(.3);o.closed=!g.open;o.walk1=walkable(gx,gy);o.path=findPath(gx,gy-300,KEEP.x,KEEP.y).length;
// 멀어지면 열림
e.x=gx;e.y=gy-1500;doorT=0;doorTick(.3);o.reopen=g.open;o.walk2=walkable(gx,gy);
// 문을 부수면 길이 뚫린다
e.x=gx;e.y=gy-300;doorT=0;doorTick(.3);g.hp=0;fortDown(g);o.breachPath=findPath(gx,gy-300,KEEP.x,KEEP.y).length>0;
// 시설 강화 → 파괴 시 강화 사라짐
const f=baseFacility('spear');Object.assign(f,{hp:f.max,branch:0,buildLeft:0});const sp=units.find(u=>u.side===0&&u.type==='spear'&&u.hp>0);o.tech1=!!unitTech(sp);f.hp=0;fortDown(f);o.tech2=!!unitTech(sp);o.branch=f.branch;
// 본진만 무너지고 망루가 서 있으면 아직 패배 아님
const tw=units.filter(u=>u.structure==='tower');tw.forEach(u=>u.hp=0);const t=tw[0];Object.assign(t,{hp:t.max,buildLeft:0});const k=baseMain();k.hp=0;fortDown(k);o.fallen1=baseFallen();
state='playing';update(.05);o.state1=state;t.hp=0;o.fallen2=baseFallen();update(.05);o.state2=state;o.reason=loseReason;return o});
console.log(JSON.stringify(r));
assert.ok(r.has&&r.open0&&r.walk0,'처음엔 정문이 열려 있다');assert.ok(r.jam,'문 안에 병사가 있으면 닫지 않는다');assert.ok(r.closed&&!r.walk1,'적이 오면 닫힌다');assert.equal(r.path,0,'닫힌 본진은 길이 없다');
assert.ok(r.reopen&&r.walk2,'적이 멀어지면 다시 열린다');assert.ok(r.breachPath,'문을 부수면 길이 뚫린다');
assert.ok(r.tech1&&!r.tech2&&r.branch===null,'시설이 무너지면 강화가 사라진다');
assert.equal(r.fallen1,false);assert.equal(r.state1,'playing','건물이 남아 있으면 계속');assert.equal(r.fallen2,true);assert.equal(r.state2,'ending');assert.equal(r.reason,'keep');
assert.deepEqual(errs,[]);await b.close();console.log('base-gate ok')})().catch(e=>{console.error(e);process.exit(1)});
