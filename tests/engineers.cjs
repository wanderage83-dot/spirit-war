// 공병·대포: 공병은 현무 도겸 1·백호 은랑·사율 2 부대뿐(근접 약함·느림). 한자리에 9초(백호 6초) 머물면 대포 설치,
// 멈춰 있는 동안 멀리(1100) 포격·범위 피해·성문 1.6배, 움직이면 설치가 풀린다. 투석기 구조물은 만들지 않는다. 적 공병도 같은 규칙. 3화면 오류 없음.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:1280,height:800}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const o={};const run=sec=>{for(let i=0;i<sec*30;i++){if(state!=='playing'){for(const g of apPending()){selected=g;apSkip();apCancelAdvance()}apReadyClose();resumeCombat(true)}advancePhase(1/30)}};
 const freeze=()=>{for(const u of units)if(u.side&&!['gate','keep','cat'].includes(u.type)&&!u.fence){u.x=200;u.y=200;u.speed=0;u.damage=0}for(const u of units)if(!u.side){u.order='hold';u.speed=0}};
 localStorage.clear();titleHide();CHRON=false;MAP_GROW=1;setRoute('qing');newRealm();storyState().intro=true;VN_INTRO=false;const S=R.saga;['o_dog','o_eun','o_sa'].forEach(id=>{if(!S.roster.includes(id))S.roster.push(id)});S.party=['o_dog','o_muk'];
 launchChapter(sagaCh('c7'));o.types=['o_dog','o_eun','o_sa','o_un','o_ho','o_seol','o_yeon'].map(heroType).join();const g=groups.findIndex(x=>x.leader==='o_dog');o.type=groups[g].type;o.name=groups[g].name;const us=units.filter(u=>!u.side&&u.g===g&&u.hp>0);o.eng=us.filter(u=>u.type==='eng').length;o.weak=stats.eng[1]<stats.spear[1]&&stats.eng[0]<stats.spear[0];o.slow=stats.eng[2]<stats.bow[2]&&stats.eng[2]<stats.shield[2];
 freeze();const sq=us[0].squad;run(8);o.p8=engState.get(sq)?.ready;run(2);o.ready=engState.get(sq)?.ready;o.cat=units.some(u=>u.type==='cat');
 // 사거리 안 표적 → 포격 → 범위 피해
 const c=centroid(us),t=units.find(u=>u.side&&u.hp>0&&isSoldier(u)),t2=units.find(u=>u.side&&u.hp>0&&isSoldier(u)&&u!==t);t.x=c.x;t.y=c.y-900;t2.x=c.x+50;t2.y=c.y-900;t.seen=t2.seen=true;t.hid=t2.hid=false;const h0=t.hp,h1=t2.hp;engState.get(sq).cd=0;run(3);o.hit=[h0-t.hp,h1-t2.hp];
 // 움직이면 설치가 풀림
 for(let i=0;i<30;i++){for(const u of us){u.x+=6;u.rx=u.x}advancePhase(1/30)}o.moved=engState.get(sq).ready;
 // 성문 1.6배
 {const gt=units.find(u=>u.side&&u.type==='gate'&&u.hp>0)||null;if(gt){const g0=gt.hp;catShots.push({x0:gt.x,y0:gt.y+600,x1:gt.x,y1:gt.y,t:0,T:.1,side:0,dmg:100});run(.2);o.gate=(g0-gt.hp)/(100*DMG)}}
 draw();
 // 적 공병
 const sqN=()=>new Set(units.filter(u=>u.side&&u.type==='eng').map(u=>u.squad)).size;setRoute('qing');newRealm();storyState().intro=true;launchChapter(sagaCh('c3'));o.xuanSq=sqN();setRoute('qing');newRealm();storyState().intro=true;launchChapter(sagaCh('c5'));o.enemyEng=units.filter(u=>u.side&&u.type==='eng'&&u.hp>0).length;o.baiSq=sqN();
 for(const id of['c7','c9','c12']){setRoute('qing');newRealm();storyState().intro=true;launchChapter(sagaCh(id));o['nc'+id.slice(1)]=sqN()}
 // 적 백호 공병: 6초 설치
 setRoute('qing');newRealm();storyState().intro=true;launchChapter(sagaCh('c5'));{const es=units.filter(u=>u.side&&u.type==='eng'&&u.hp>0);for(const u of units)if(!u.side){u.speed=0;u.damage=0}for(const u of es){u.speed=0;u.order='hold'}run(6.5);o.enemyReady=[...engState.values()].filter(e=>e.side&&e.ready).length;draw()}
 return o});
console.log(JSON.stringify(r));
assert.equal(r.type,'eng');assert(/공병대/.test(r.name));assert(r.eng>=4&&r.weak&&r.slow,'약하고 느림');
assert(!r.p8&&r.ready&&!r.cat,'9초 머물면 대포 설치·투석기 없음');
assert(r.hit[0]>0&&r.hit[1]>0,'범위 포격 '+r.hit);assert.equal(r.moved,false,'움직이면 해체');if(r.gate!=null)assert(Math.abs(r.gate-1.6)<.05,'성문 1.6배 '+r.gate);
assert.equal(r.types,'eng,eng,eng,bow,horse,bow,shield');assert(r.xuanSq===1&&r.baiSq===2&&r.enemyEng>=6&&r.nc9===0&&r.nc12===0&&r.nc7===0,'적 공병 수 '+JSON.stringify(r));assert(r.enemyReady>=1,'백호 적 공병 6초 설치');
for(const vp of[{width:390,height:844},{width:844,height:390}]){await p.setViewportSize(vp);await p.evaluate(()=>{measure&&measure();draw()})}
assert.deepEqual(errs,[]);console.log('PASS engineers: 느린 공병, 9초(백호 6초) 설치 뒤 장거리 범위 포격, 이동 시 해체, 성문 x1.6, 투석기 없음, 적 공병 부대 수');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
