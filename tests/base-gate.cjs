// 본진 정문: 아군은 언제나 드나들고 적은 부수기 전까지 못 들어온다. 성벽은 두꺼워(피해 ×WALL_DMG) 정문보다 오래 걸린다. 시설·망루가 무너지면 강화만 사라지고, 본진 건물이 무너지면 패배.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{titleHide();setRoute('qing');newRealm();showRealm();launchChapter(SAGA.find(c=>c.id==='c4'));const o={};const g=units.find(u=>u.door);o.has=!!g;const gx=g.x,gy=g.y;
const path=s=>{walkSide=s;const n=findPath(gx,gy-300,KEEP.x,KEEP.y).length;const w=walkable(gx,gy);walkSide=0;return[n,w]};
[o.allyPath,o.allyWalk]=path(0);[o.foePath,o.foeWalk]=path(1);[o.thirdPath]=path(2);
// 적이 가까이 오면 닫힌 그림, 아군은 여전히 지나간다
const e=units.find(u=>u.side===1&&u.hp>0&&u.type==='spear');for(const u of units)if(u.side&&u.hp>0&&!['keep','gate'].includes(u.type)&&u!==e){u.x=200;u.y=200}e.x=gx;e.y=gy-300;doorT=0;doorTick(.3);o.closed=!g.open;[o.allyPath2]=path(0);
// 실제 이동: 적 창병은 문 앞에서 막히고, 아군 창병은 문을 지나간다
const a=units.find(u=>u.side===0&&u.hp>0&&u.type==='spear');for(const u of units)if(u!==a&&u!==e&&!u.side&&u.hp>0&&!['keep','gate'].includes(u.type)&&!u.structure){u.x=200;u.y=WH-200}
// 피해: 같은 공격에 성벽은 정문의 WALL_DMG배만 깎인다
const w=units.find(u=>u.structure==='wall'&&!u.door);const w0=w.hp,g0=g.hp;hit(w,100);hit(g,100);o.wallLoss=w0-w.hp;o.doorLoss=g0-g.hp;
// 문을 부수면 적도 길이 뚫린다
g.hp=0;fortDown(g);[o.breachPath]=path(1);
// 시설 강화 → 파괴 시 강화 사라짐, 패배는 아님
const sp=units.find(u=>u.side===0&&['spear','bow','shield','horse'].includes(u.type)&&u.hp>0&&!u.commander&&baseFacility(u.type)),f=baseFacility(sp.type);Object.assign(f,{hp:f.max,branch:0,buildLeft:0});o.tech1=!!unitTech(sp);f.hp=0;fortDown(f);o.tech2=!!unitTech(sp);o.branch=f.branch;
units.filter(u=>!u.side&&u.type==='keep'&&u.structure).forEach(u=>u.hp=0);o.fallen1=baseFallen();state='playing';update(.05);o.state1=state;
const k=baseMain();k.hp=0;fortDown(k);o.fallen2=baseFallen();update(.05);o.state2=state;o.reason=loseReason;return o});
console.log(JSON.stringify(r));
assert.ok(r.has&&r.allyPath>0&&r.allyWalk,'아군은 정문으로 드나든다');assert.ok(r.foePath===0&&!r.foeWalk&&r.thirdPath===0,'적·제3세력은 정문을 못 지난다');
assert.ok(r.closed&&r.allyPath2>0,'적이 와도 아군은 지나간다');
assert.ok(Math.abs(r.wallLoss/r.doorLoss-.3)<.02,'성벽 피해 ×0.3');assert.ok(r.breachPath>0,'문을 부수면 길이 뚫린다');
assert.ok(r.tech1&&!r.tech2&&r.branch===null,'시설이 무너지면 강화가 사라진다');
assert.equal(r.fallen1,false);assert.equal(r.state1,'playing','시설·망루·성벽이 다 무너져도 본진이 서 있으면 계속');assert.equal(r.fallen2,true);assert.equal(r.state2,'ending');assert.equal(r.reason,'keep');
assert.deepEqual(errs,[]);await b.close();console.log('base-gate ok')})().catch(e=>{console.error(e);process.exit(1)});
