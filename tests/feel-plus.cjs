// 손맛 보강: ① 공격 고르기 중 적 부대 위 「정면/측면 ×1.5/뒤 ×2」·목표 화살표·공격 안내 띠 ② 적 부대 격파 「격파!」·연속 격파·슬로우 ③ 장수 한마디(격파·배후·위기·동료 전사). 3화면.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),errs=[],URL=process.argv[2]||'http://127.0.0.1:8782/';
for(const vp of[{width:390,height:844},{width:844,height:390},{width:1280,height:800}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL);await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t)),o={};closeModal();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;showRealm();R.saga.cleared=['c1'];launchChapter(SAGA.find(c=>c.id==='c2'));await wait(400);
const sqs=[...new Set(units.filter(u=>u.side===1&&isSoldier(u)&&u.squad&&!units.some(v=>v.squad===u.squad&&v.type==='boss')).map(u=>u.squad))];const c1=centroid(apUnits(1));const es=units.filter(u=>u.squad===sqs[0]);es.forEach((u,i)=>{u.x=c1.x+(i%4)*60;u.y=c1.y-500+Math.floor(i/4)*60;u.dir=-Math.PI/2;u.seen=true});
choose(1);await wait(100);closeRing();mode='apengage';await wait(200);const cnt=f=>{let c=0;const U=upright;upright=(...a)=>{c++;return U(...a)};f();upright=U;return c};
o.badges=cnt(()=>drawAspectHints(1));o.groundNoTarget=cnt(()=>drawAspectHints());const L=es.find(isBattleLeader)||es[0];o.asp=attackAspect({x:apPoint(1).x,y:apPoint(1).y},L);
// 정면이면 정면
es.forEach(u=>u.dir=Math.PI/2);o.aspFront=attackAspect({x:apPoint(1).x,y:apPoint(1).y},L);es.forEach(u=>u.dir=0);o.aspSide=attackAspect({x:apPoint(1).x,y:apPoint(1).y},L);
mode=null;apTargetOpen(L,L.x,L.y);await wait(100);let st=0;const S=ctx.stroke.bind(ctx);ctx.stroke=(...a)=>{st++;return S(...a)};drawAspectHints();ctx.stroke=S;o.arrow=st>0;o.tgBadge=cnt(()=>drawAspectHints(1));apTargetClose&&apTargetClose();o.off=(mode=null,cnt(()=>drawAspectHints(1)));
// 격파·연속
state='playing';barkAt=-1e9;for(const u of units)u.barkAt=-1e9;focusPoint(c1.x,c1.y-120);await wait(50);let k=0;for(const s of sqs.slice(0,2)){for(const u of units)if(u.squad===s){u.x=c1.x+k*150;u.y=c1.y-300;u.hp=0}k++}slowmo=0;dropTick(1);o.brk=fx.filter(f=>f.kind==='brk').map(f=>f.n);o.slow=slowmo>0;o.breakBark=units.filter(u=>u.shout&&u.shout.dur).map(u=>u.shout.text);
// 배후 한마디
state='paused';cineReset&&cineReset();shotEnd&&shotEnd(true);barkAt=-1e9;for(const u of units){u.barkAt=-1e9;u.shout=null}rearHit.clear();const g2=barkLeader(2);focusPoint(g2.x,g2.y);await wait(50);const t=units.find(u=>u.side===1&&u.hp>0&&isSoldier(u)&&u.squad&&canRout(u)&&!(mor(u.squad).rout>0)&&!u.sleep);const at=apUnits(2).find(isSoldier);o.dbg={t:!!t,iv:inView(g2.x,g2.y,.02),ba:barkAt,gb:g2.barkAt,at:!!at,ag:at&&at.g};rearShock(at,t);o.back=g2.shout?.text;
// 위기 한마디
barkAt=-1e9;const g3=barkLeader(3);focusPoint(g3.x,g3.y);await wait(50);for(const u of units)if(!u.side&&u.g===3&&u!==g3)u.hp=u.max*.1;barkT=0;barkTick(.6);o.low=g3.shout?.text;
// 동료 전사
barkAt=-1e9;for(const u of units)u.barkAt=-1e9;const g1=barkLeader(1);focusPoint(g1.x,g1.y);await wait(50);barkFall(g3);o.fall=(units.filter(u=>u.shout&&/!$/.test(u.shout.text)&&u.shout.text.includes(heroName(barkHero(g3)))).length);
o.male=Object.entries(BARKS).filter(([k])=>/o_hero|o_muk|o_un|o_yeon|o_dog|o_ho|o_eun|o_hong/.test(k)).flatMap(([,v])=>Object.values(v)).filter(t=>/요[!.?…]*$/.test(t)&&!/지요[!.?…]*$/.test(t));state='paused';return o});
console.log(vp.width,JSON.stringify(r));assert(r.badges>=1&&r.groundNoTarget===0,'배지');assert.equal(r.asp,'back');assert.equal(r.aspFront,'front');assert.equal(r.aspSide,'side');assert(r.arrow&&r.tgBadge===1&&r.off===0,'목표 화살표');assert.deepEqual(r.brk,[1,2]);assert(r.slow);assert(r.breakBark.length>=1);assert(r.back,'배후 한마디');assert(r.low,'위기 한마디');assert(r.fall>=1,'전사 한마디');assert.deepEqual(r.male,[],'남성 해요체 없음');await p.close()}
assert.deepEqual(errs,[]);console.log('PASS feel-plus: aspect badges/arrow/banner, squad break + combo + slowmo, hero barks (break/back/low/fall), 3 viewports');await b.close()})();
