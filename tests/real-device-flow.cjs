// 실제 휴대폰 흐름: 자동 검사 표시(navigator.webdriver)를 끄고 CPU를 4배 느리게 한 채
// 타이틀 → 새 게임 → 서막 → 연대기 → 천하도 → 출진 준비 → 대화 → 전투까지 실제로 눌러 간다.
// 전투 그림이 뒤늦게 도착할 때 화면이 얼어붙지 않는지(긴 작업), 그림이 도착한 뒤 배경이 갱신되는지,
// 그리기 오류가 한 번 나도 화면 갱신이 멈추지 않는지 확인한다.
// Requires Playwright and Chromium. Serve the repository (or dist/) and pass its URL.
const{chromium,devices}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{
const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});
const url=process.argv[2]||'http://127.0.0.1:8782/';
const ctx=await b.newContext({...devices['iPhone 13']});
await ctx.addInitScript(()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(Math.round(e.duration))}).observe({entryTypes:['longtask']})}catch(e){}});
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e)));
const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
const tapText=async(sel,re)=>{for(const x of await p.$$(sel))if(re.test(await x.textContent())&&await x.isVisible()){await x.tap();return true}return false};
const lt=()=>p.evaluate(()=>{const a=window.__lt;window.__lt=[];return{n:a.length,total:a.reduce((s,x)=>s+x,0),max:Math.max(0,...a)}});
await p.goto(url);await p.waitForTimeout(3000);
assert.equal(await p.evaluate(()=>navigator.webdriver),false);
assert.equal(await p.evaluate(()=>hdArt.size),0,'부팅 때는 전투 그림을 받지 않는다');
await p.tap('#titlescreen [data-t=new]');await p.waitForTimeout(800);
assert.ok(await tapText('#rmodal button',/바로 이야기 시작/),'튜토리얼 묻기 창');await p.waitForTimeout(1500);
for(let i=0;i<4;i++){if(!await tapText('#prologue button',/건너/))break;await p.waitForTimeout(900)}
await p.waitForTimeout(2500);
assert.ok(await p.isVisible('#chron-go'),'연대기 화면');await p.tap('#chron-go');await p.waitForTimeout(1800);
assert.equal(await p.evaluate(()=>state),'realm');await lt();
// 출진 준비: 창이 뜨고, 그 뒤 전투 그림이 도착하는 동안 화면이 얼지 않는다
assert.ok(await tapText('#rpanel button',/출진 준비/),'출진 준비 단추');await p.waitForTimeout(600);
assert.ok(await p.evaluate(()=>!!document.querySelector('#rmodal.on .chapter-prep')),'출진 준비 창');
await p.waitForTimeout(7000);const L=await lt();
assert.ok(await p.evaluate(()=>hdArt.size>20&&illustArt.size>=3&&illustArt.size<=10),'출진 준비 뒤 전투 그림 도착(나오는 인물만)');
assert.ok(L.max<700,'그림 도착 중 한 번에 멈추는 시간 '+L.max+'ms');
assert.ok(L.total<7000,'그림 도착 중 멈춘 시간 합 '+L.total+'ms');
assert.equal(await p.evaluate(()=>state),'realm');
assert.equal(await p.evaluate(()=>artStale),1,'천하도에서는 전장 배경을 다시 그리지 않고 미뤄 둔다');
// 출진 → 장 제목 → 대화 → 전투
// 출진 단추를 연달아 두 번 눌러도 장 제목 화면은 한 번만, 누르지 않아도 제때(2.7초) 대화로 넘어간다
const sb=await (await p.$('#rmodal .rbtn.primary')).boundingBox();await p.evaluate(()=>{window.__cc=0;const cc0=chapterCard;chapterCard=function(c,t){window.__cc++;return cc0(c,t)}});
const tc=Date.now();await p.touchscreen.tap(sb.x+sb.width/2,sb.y+sb.height/2);await p.evaluate(()=>{const b=[...document.querySelectorAll('#rmodal button')].find(x=>/출진/.test(x.textContent));if(b)b.click();else startChapter('c1')});
await p.waitForFunction(()=>!!VN,null,{timeout:15000,polling:100});const cardMs=Date.now()-tc;
assert.equal(await p.evaluate(()=>window.__cc),1,'장 제목 화면은 한 번');assert.ok(cardMs<6000,'장 제목 화면이 제때 넘어간다 '+cardMs+'ms');
assert.ok(await p.evaluate(()=>document.querySelector('#chapcard').classList.contains('hidden')),'장 제목 화면 닫힘');
let ok=false;for(let i=0;i<160&&!ok;i++){await p.waitForTimeout(350);const s=await p.evaluate(()=>({state,vn:!!VN,card:!!document.querySelector('#chapcard')&&!document.querySelector('#chapcard').classList.contains('hidden')}));if(s.state!=='realm'){ok=true;break}if(s.card)await p.tap('#chapcard').catch(()=>{});else if(s.vn)await p.touchscreen.tap(195,330)}
assert.ok(ok,'대화를 넘겨 전투에 들어간다');await p.waitForTimeout(2500);
const B=await p.evaluate(()=>({state,units:units.length,stale:artStale,ring:!!document.querySelector('#ring')}));
assert.equal(B.state,'planning');assert.ok(B.units>20);assert.equal(B.stale,0,'전투에 들어가면 미뤄 둔 배경을 그린다');
// 전투 중 늦게 온 그림: 묶어서 한 번만 배경을 다시 그린다
const R=await p.evaluate(async()=>{let n=0;const bg=background;background=function(){n++;return bg()};for(let i=0;i<12;i++)artRefresh();await new Promise(r=>setTimeout(r,ART_WAIT+400));background=bg;return{n,stale:artStale}});
assert.equal(R.n,1,'그림 12장 도착 → 배경 1번');assert.equal(R.stale,0);
// 흑화 그림은 처음 쓸 때 만든다
const D=await p.evaluate(()=>{const a=companionArt.has('o_muk:dark'),c=compArt('o_muk:dark');return{a,ok:!!c&&c.width>0,b:companionArt.has('o_muk:dark')}});
assert.deepEqual(D,{a:false,ok:true,b:true});
// 그리기 오류가 나도 화면 갱신은 계속된다
const G=await p.evaluate(async()=>{const d=draw;let thrown=0,frames=0;const ce=console.error;console.error=()=>{};draw=function(){if(thrown<3){thrown++;throw new Error('시험 오류')}frames++;return d()};await new Promise(r=>setTimeout(r,900));draw=d;console.error=ce;return{thrown,frames,n:loopErrN}});
assert.equal(G.thrown,3);assert.ok(G.frames>2,'오류 뒤에도 계속 그린다 '+G.frames);assert.ok(G.n>=3);
// 새로 고침 → 이어하기(진행 중이던 전투가 있으면 전투로 복귀)
await p.reload();await p.waitForTimeout(3000);
await p.tap('#titlescreen [data-t=cont]');await p.waitForTimeout(2500);
if(await p.isVisible('#chron-go')){await p.tap('#chron-go');await p.waitForTimeout(1500)}
const st2=await p.evaluate(()=>state);assert.ok(st2==='realm'||st2==='planning','이어하기 뒤 상태 '+st2);
if(st2==='realm'){assert.ok(await tapText('#rpanel button',/출진 준비/),'이어하기 뒤 출진 준비 단추');await p.waitForTimeout(700);assert.ok(await p.evaluate(()=>!!document.querySelector('#rmodal.on .chapter-prep')),'이어하기 뒤 출진 준비 창')}
else{await p.waitForTimeout(2500);assert.ok(await p.evaluate(()=>units.length>20&&hdArt.size>20),'이어하기로 전투 복귀')}
assert.deepEqual(errs,[]);
await b.close();console.log('real device flow ok',JSON.stringify(L))})().catch(e=>{console.error(e);process.exit(1)});
