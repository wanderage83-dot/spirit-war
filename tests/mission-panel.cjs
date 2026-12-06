// 임무 창: 「📜 임무」 단추·목표 띠를 누르면 승리·패배 조건과 진행, 이 판의 특징이 한 장에 뜨고, 실행 중이면 멈췄다가 닫으면 이어 간다. 4화면 무스크롤.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});const errs=[];
for(const [w,h,id] of [[320,568,'c6'],[390,844,'c4'],[844,390,'c6'],[1280,720,'c10']]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);
await p.evaluate(id=>{titleHide();setRoute('qing');newRealm();showRealm();launchChapter(SAGA.find(c=>c.id===id))},id);await p.waitForTimeout(800);
const hud=await p.evaluate(()=>{const b=$('#missionbtn').getBoundingClientRect(),ph=$('#phasehud');return{w:b.width,in:b.right<=innerWidth&&b.left>=0,ov:ph.scrollWidth>ph.clientWidth+1}});assert.ok(hud.w>0&&hud.in&&!hud.ov,w+' 단추 '+JSON.stringify(hud));
await p.click('#missionbtn');await p.waitForTimeout(200);
const m=await p.evaluate(()=>{const s=$('#hmodal .scroll');return{on:$('#hmodal').classList.contains('on'),scroll:s.scrollHeight>s.clientHeight+1,st:state,t:s.innerText}});
assert.ok(m.on&&!m.scroll,w+' 창 '+m.scroll);assert.equal(m.st,'paused');assert.match(m.t,/패배 조건/);assert.match(m.t,/🏆/);assert.doesNotMatch(m.t,/이\(가\)/);
if(id==='c6'){assert.match(m.t,/수레를 모두 잃으면/);assert.match(m.t,/진행 · /);assert.match(m.t,/매복/)}
await p.click('#hmodal .rbtn.primary');await p.waitForTimeout(150);assert.equal(await p.evaluate(()=>state),'planning');
if(id!=='c4'){await p.click('#goalchip');await p.waitForTimeout(150);assert.ok(await p.evaluate(()=>$('#hmodal').classList.contains('on')),'목표 띠로 열림');await p.click('#hmodal .rbtn:not(.primary)');await p.waitForTimeout(150);assert.ok(await p.evaluate(()=>!$('#hmodal').classList.contains('on')&&state==='planning'),'목표 위치 보기')}
// 실행 중에 열면 멈추고 닫으면 실행으로
await p.evaluate(()=>{for(const g of apPending()){selected=g;apSkip();apCancelAdvance()}apReadyClose();resumeCombat(true);openMission()});assert.equal(await p.evaluate(()=>state),'paused');await p.evaluate(()=>closeHelp());assert.equal(await p.evaluate(()=>state),'playing');await p.close()}
assert.deepEqual(errs,[]);await b.close();console.log('mission-panel ok')})().catch(e=>{console.error(e);process.exit(1)});
