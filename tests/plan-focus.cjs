// 계획 단계 첫 화면: 실행(클로즈업·큰 장면) 뒤 계획으로 돌아오면 고른 부대가 화면 가운데에 온다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});
for(const [w,h,id] of [[390,844,'c3'],[844,390,'c2']]){const p=await b.newPage({viewport:{width:w,height:h}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);
await p.evaluate(id=>{closeModal();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;showRealm();BASE_TURN_MENU=false;launchChapter(SAGA.find(c=>c.id===id))},id);await p.waitForTimeout(1200);
const c0=await p.evaluate(()=>{const s=scrPt(...Object.values(leadPoint(apUnits(selected))).slice(0,2));return [s.x,s.y]});
for(let r=0;r<4;r++){await p.evaluate(()=>{for(let n=0;n<12&&apPending().length;n++){const g=apPending()[0];selected=g;const c=centroid(apUnits(g));try{apAdd('move',{x:c.x,y:c.y-700})}catch(e){}if(apPending()[0]===g)apSkip()}apCancelAdvance();let gd=0;while(apPending().length&&gd++<20)apSkip();closeRing();apReadyClose();resumeCombat(true)});
for(let k=0;k<90&&await p.evaluate(()=>state!=='planning');k++)await p.waitForTimeout(400);
let ok=false,last;for(let k=0;k<25&&!ok;k++){await p.waitForTimeout(200);last=await p.evaluate(()=>{if(state!=='planning'||selected<0)return null;const us=apUnits(selected);if(!us.length)return null;const c=leadPoint(us),s=scrPt(c.x,c.y);return [s.x,s.y,!!shot,!!camGlide]});ok=last&&!last[2]&&!last[3]&&Math.hypot(last[0]-c0[0],last[1]-c0[1])<30}
console.log(w,id,'round',r,JSON.stringify(last));assert.ok(ok,'계획 첫 화면에 고른 부대가 가운데')}
assert.deepEqual(errs,[]);await p.close()}console.log('PASS plan focus');await b.close()})();
