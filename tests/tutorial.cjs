// 튜토리얼: 처음 「새로 시작」에서 고르기, 저장하지 않는 연습 전투, 실제 조작으로 넘어가는 안내 단계, 끝내면 원래 상태로.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const shotDir=process.env.SHOT_DIR;
for(const vp of[{width:390,height:844},{width:844,height:390},{width:320,height:568}]){const p=await b.newPage({viewport:vp}),errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto(url);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
// 타이틀 화면: 새 게임·이어하기(비활성)·튜토리얼, 한 화면에
const tt=await p.evaluate(()=>{const el=$('#titlescreen'),bs=[...el.querySelectorAll('.tt-btn')];return{on:titleOn(),labels:bs.map(b=>b.firstChild.textContent.trim()),dis:bs.map(b=>b.disabled),fit:bs.every(b=>{const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth}),h1:el.querySelector('h1').getBoundingClientRect().top>=0,focus:document.activeElement?.dataset?.t}});
assert(tt.on&&tt.fit&&tt.h1,JSON.stringify(tt));assert.deepEqual(tt.labels,['새 게임','이어하기','튜토리얼']);assert.deepEqual(tt.dis,[false,true,false]);assert.equal(tt.focus,'new');
if(shotDir)await p.screenshot({path:`${shotDir}/title-${vp.width}x${vp.height}.png`});
await p.click('#titlescreen [data-t="new"]');
assert(await p.getByRole('button',{name:'튜토리얼부터',exact:true}).isVisible(),'ask modal');
await p.getByRole('button',{name:'튜토리얼부터',exact:true}).click();
await p.waitForFunction(()=>TUT.on&&(state==='planning'||state==='playing'));
const keys0=await p.evaluate(()=>Object.keys(localStorage).sort().join());
await p.waitForFunction(()=>!$('#tutcoach').hidden,null,{timeout:6000});
const fit=async tag=>{const r=await p.evaluate(()=>{const c=$('#tutcoach').getBoundingClientRect(),st=$('#stage').getBoundingClientRect();return{top:c.top,bottom:c.bottom,left:c.left,right:c.right,sb:st.bottom,w:innerWidth}});assert(r.left>=0&&r.right<=r.w+1&&r.bottom<=r.sb+1,tag+' '+JSON.stringify(r))};
await fit('step0');if(shotDir)await p.screenshot({path:`${shotDir}/tut-${vp.width}x${vp.height}.png`});
await p.click('#tutcoach .go');assert.equal(await p.evaluate(()=>TUT.step),1);
// 첫 턴부터 적이 군주 사거리 근처에 있다
assert(await p.evaluate(()=>{const c=centroid(apUnits(0));return units.some(u=>u.side===1&&u.hp>0&&isSoldier(u)&&Math.hypot(u.x-c.x,u.y-c.y)<700)}),'enemy near lord on turn 1');
// ① 부대 고르기 → 원형 메뉴
await p.evaluate(()=>{choose(0)});await p.waitForFunction(()=>TUT.step===2,null,{timeout:3000});
// 안내 상자가 고른 부대(화면 가운데)를 가리지 않는다
assert(await p.evaluate(()=>{const c=$('#tutcoach').getBoundingClientRect(),cv=canvas.getBoundingClientRect(),q=centroid(apUnits(0)),s=project(q.x,q.y),x=cv.left+(s.x-camX)*viewScale,y=cv.top+(s.y-camY)*viewScale;return !(x>=c.left&&x<=c.right&&y>=c.top&&y<=c.bottom)}),'coach does not cover selected squad');
// ② 공격 → 나머지 부대 자동 대기 + 실행 확인 창
await p.evaluate(()=>{const e=units.find(u=>u.side===1&&u.hp>0&&isSoldier(u)&&u.squad===TUT.stage)||units.find(u=>u.side===1&&u.hp>0&&isSoldier(u));selected=0;apAdd('engage',{target:e})});await p.waitForFunction(()=>TUT.step===3,null,{timeout:3000});
assert(await p.evaluate(()=>apPending().length===0&&!!apReady),'others auto-wait + ready dialog');
await fit('step3');
// ③ 실행
await p.evaluate(()=>{apReadyClose();resumeCombat(true)});await p.waitForFunction(()=>TUT.step===4,null,{timeout:3000});
// 12초 진행: 첫 턴에 교전이 일어난다 → 다음 계획 턴
const hp0=await p.evaluate(()=>units.filter(u=>u.side===1&&u.squad===TUT.stage).reduce((a,u)=>a+Math.max(0,u.hp),0));
await p.evaluate(()=>{let n=0;while(state==='playing'&&n++<2000)advancePhase(1/30)});await p.waitForFunction(()=>TUT.step===5,null,{timeout:3000});
const hp1=await p.evaluate(()=>units.filter(u=>u.side===1&&u.squad===TUT.stage).reduce((a,u)=>a+Math.max(0,u.hp),0));
assert(hp1<hp0,'clash on turn 1 '+hp0+'→'+hp1);
assert.equal(await p.evaluate(()=>TUT_STEPS[TUT.step].t),'이동과 대기');await p.click('#tutcoach .go');
// 병종 카드: 세 줄 요약 + 카드 창 + 넘기기
assert.equal(await p.evaluate(()=>TUT_STEPS[TUT.step].t),'병종 카드');await fit('cards');
await p.click('#tutcoach .cd');await p.waitForFunction(()=>$('#hmodal').classList.contains('on')&&$('#hmodal').textContent.includes('공병'));
await p.evaluate(()=>closeHelp());await p.click('#tutcoach .go');
// 본진 열기
assert.equal(await p.evaluate(()=>TUT_STEPS[TUT.step].t),'본진');
await p.evaluate(()=>openBase(0));await p.waitForFunction(()=>TUT_STEPS[TUT.step]?.t==='필살기',null,{timeout:3000});
assert(await p.evaluate(()=>$('#tutcoach').classList.contains('mini')),'coach shrinks while base open');
await p.evaluate(()=>$('#production').classList.add('hidden'));await p.waitForTimeout(300);
await p.click('#tutcoach .go');await p.click('#tutcoach .go');assert.equal(await p.evaluate(()=>TUT.step),10);
assert(await p.evaluate(()=>TUT_STEPS.reduce((a,s)=>a+s.b.replace(/<[^>]+>/g,'').length,0))<700,'tutorial text compressed');
assert(await p.evaluate(()=>$('#tutcoach').classList.contains('mini')),'mini after last');
// 저장 안 함
assert.equal(await p.evaluate(()=>Object.keys(localStorage).sort().join()),keys0,'no saves during tutorial');
assert(!await p.evaluate(()=>localStorage.getItem(CHRON_KEY)),'no chronicle save');
// 승리로 끝 → 결과 버튼 → 튜토리얼 완료 창 → 이야기 시작
await p.evaluate(()=>{end(true)});await p.evaluate(()=>{let n=0;while(state==='ending'&&n++<200)advancePhase(1/30)});await p.waitForFunction(()=>!$('#overlay').classList.contains('hidden'),null,{timeout:4000});
await p.locator('#overlay button').first().click();
await p.waitForFunction(()=>!TUT.on&&$('#rmodal').classList.contains('on'));
assert(await p.evaluate(()=>$('#rmodal').textContent.includes('튜토리얼 승리')),'win modal');
assert.equal(await p.evaluate(()=>localStorage.getItem('spiritwar-tutorial-v1')),'win');
await p.getByRole('button',{name:'이야기 시작',exact:true}).click();await p.waitForTimeout(300);
const st=await p.evaluate(()=>({chron:R.chron,cleared:R.saga.cleared.length,route:ROUTE,saved:!!localStorage.getItem(CHRON_KEY),prologue:!!prologue}));
assert(st.chron&&st.cleared===0&&st.route==='qing'&&st.saved,JSON.stringify(st));
// 두 번째부터는 새로 시작에서 묻지 않음, 시작 화면 튜토리얼 버튼 → 중간에 끝내기 → 원래 진행 그대로
await p.evaluate(()=>{if(prologue)prologueEnd(true);closeModal();R.saga.gold=4321;saveRealm()});
await p.evaluate(()=>{startTutorial()});await p.waitForFunction(()=>TUT.on&&state==='planning');await p.waitForFunction(()=>!$('#tutcoach').hidden,null,{timeout:6000});
await p.click('#tutcoach button:not(.go)');
await p.waitForFunction(()=>!TUT.on);
const back=await p.evaluate(()=>({gold:R.saga.gold,chron:R.chron,state,save:JSON.parse(localStorage.getItem(CHRON_KEY)).saga.gold,modal:$('#rmodal').textContent.includes('튜토리얼을 마쳤습니다'),tbtn:$('#rmodal .rbtn.primary').textContent}));assert.equal(back.tbtn,'타이틀 화면으로');
assert(back.gold===4321&&back.chron&&back.state==='realm'&&back.save===4321&&back.modal,JSON.stringify(back));
// 타이틀로 → 이어하기가 맨 위·주 단추, 튜토리얼 단추로 다시 시작 가능
await p.click('#rmodal .rbtn.primary');await p.waitForTimeout(100);
const t2=await p.evaluate(()=>({on:titleOn(),first:$('#titlescreen .tt-btn').dataset.t,prim:$('#titlescreen .tt-btn.primary').dataset.t,sub:$('#titlescreen [data-t="cont"] small').textContent}));
assert(t2.on&&t2.first==='cont'&&t2.prim==='cont'&&/청명 0\/16/.test(t2.sub),JSON.stringify(t2));
await p.click('#titlescreen [data-t="cont"]');await p.waitForTimeout(600);assert(await p.evaluate(()=>!titleOn()&&R.saga.gold===4321&&$('#titlescreen').classList.contains('hidden')));
await p.evaluate(()=>{closeModal();titleScreen()});await p.click('#titlescreen [data-t="new"]');
assert(!await p.getByRole('button',{name:'튜토리얼부터',exact:true}).isVisible().catch(()=>false),'no ask after done');
assert.deepEqual(errs,[]);await p.close()}
console.log('PASS title+tutorial: title new/continue/tutorial fit+order, first-new ask, no-save practice battle, 10 steps: select→attack→run (others auto-wait), turn-1 clash, unit card, corner coach, base/mini coach, win→story start, quit restores progress, 3 viewports');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
