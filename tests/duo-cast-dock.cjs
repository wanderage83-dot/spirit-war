// 1대1 토막 무대·2장 부두 6턴: 여럿이 말하는 장면 안에서도 서술로 나뉜 한 토막에 두 사람만 말하면 무대에 그 둘만 선다(2장 밤배의 청명·비연).
// 2장 부두는 6턴을 지켜야 하고, 첫 턴부터 적이 부두로 몰려오며 2·4턴 증원이 부두를 노리고 3턴에 원군이 온다(2026-12-13 완화).
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(700);
const r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),o={};localStorage.clear();titleHide();CHRON=false;CHAPTER_CARD=false;VN_INTRO=false;
 setRoute('qing');newRealm();storyState().intro=true;const c2=sagaCh('c2'),L=c2.post;
 const cast=()=>[...document.querySelectorAll('#vn .vn-stage .vn-p')].filter(e=>e.dataset.actor).map(e=>e.dataset.actor);
 vnPlay(L,{title:'t'});await w(50);
 const at=k=>{VN.i=k;vnShow();return cast()};
 const iB=L.findIndex(l=>/등불을 끄고/.test(l[1]));o.night=[at(iB+1),at(iB+2),at(iB+4),at(iB+6)];
 o.group=at(5);vnStop&&vnStop();
 o.turns=c2.goal.turns;o.brief=c2.brief;
 launchChapter(c2);await w(100);o.ev=events.filter(e=>e.script).map(e=>[Math.round(e.at),e.tag||'',e.route?.at(-1)]);o.spot=goalState.spot;
 o.rushN=units.filter(u=>u.tag==='rush').length;
 o.head=goalHeadline(c2);
 // 실제로 1턴 실행: 총공세가 부두로 진격
 const sp=goalState.spot,RU=units.filter(u=>u.tag==='rush');RU.forEach(u=>u.rushId=1);const d0=RU.map(u=>Math.hypot(u.x-sp.x,u.y-sp.y));
 state='playing';for(let k=0;k<600;k++){if(state!=='playing')state='playing';update(1/50)}
 const R0=units.filter(u=>u.side===1&&u.hp>0&&u.rushId).map(u=>Math.hypot(u.x-sp.x,u.y-sp.y));o.d0=d0.reduce((a,b)=>a+b,0)/d0.length;o.d1=R0.length?R0.reduce((a,b)=>a+b,0)/R0.length:1e9;o.left=events.some(e=>e.tag==='rush');o.st=state;
 return o});
console.log(JSON.stringify(r));
for(const c of r.night)assert.deepEqual([...c].sort(),['o_bi','o_hero'],'밤배 토막은 청명·비연만');
assert(r.group.length===3,'여럿이 말하는 토막은 셋 무대 유지');
assert.equal(r.turns,7);assert(/7턴/.test(r.brief));
const at=r.ev.map(e=>e[0]);for(const t of [23,47,59,71])assert(at.includes(t),'증원 '+t);assert(at.includes(1),'첫 턴 총공세');
for(const e of r.ev)assert(Math.hypot(e[2].x-r.spot.x,e[2].y-r.spot.y)<1,'증원 목적지 = 부두');
assert(r.rushN>0);assert(!r.left,'총공세 출발');assert(r.d1<r.d0-120,'첫 턴에 부두로 진격 '+Math.round(r.d0)+'→'+Math.round(r.d1));
assert.deepEqual(errs,[]);console.log('PASS duo-cast-dock');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
