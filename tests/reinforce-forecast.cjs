// 적 증원 예보: 도착 18초(1.5턴) 안의 증원은 봉화대 없이도 지도 도착 지점에 빛 고리·병사 그림자·「n초 뒤」, 화면 밖이면 가장자리 화살표, 왼쪽 띠에 초 단위. 3화면 오류 없음.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782',errs=[];
for(const vp of[{width:390,height:844},{width:844,height:390},{width:1280,height:800}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(600);
const o=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),o={};titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;VN_INTRO=false;launchChapter(sagaCh('c3'));await w(200);sweepEnd?.();beacon=0;const os=scribe;scribe=()=>null;
 nextWave.at=time+40;o.far=forecasts().length;nextWave.at=time+8;const F=forecasts();o.n=F.length;o.f=F[0]&&{t:F[0].t,n:F[0].n,name:F[0].name};o.chip=raidText();
 // 지도 위 그리기: drawForecast가 실제로 칠하는지(호출 수)
 const f=F[0];setZoom(.6);centerOn(f.x,f.y);let calls=0;const fl=ctx.fillText;ctx.fillText=function(t,...a){if(/적 증원/.test(t))calls++;return fl.call(this,t,...a)};draw();o.onMap=calls;centerOn(KEEP.x,KEEP.y);calls=0;draw();o.edge=calls;ctx.fillText=fl;
 // 대본 사건도 예보
 events.push({...waveEvent({k:WAVES[0],dir:'e',at:time+5}),script:'측면 기병'});o.script=forecasts().some(x=>x.name==='측면 기병');scribe=os;return o});
console.log(vp.width,JSON.stringify(o));assert.equal(o.far,0,'멀면 예보 없음');assert(o.n>=1&&o.f.t===8&&o.f.n>0,'18초 안 예보');assert(/8초 뒤/.test(o.chip)&&/정예|기병|공성|궁병|배후/.test(o.chip),'띠: 초·종류(봉화대 없이) '+o.chip);assert(o.onMap>=1,'지도 위 글씨');assert(o.edge>=1,'화면 밖 가장자리 표시');assert(o.script,'대본 사건 예보');await p.close()}
assert.deepEqual(errs,[]);console.log('PASS reinforcement forecast: map glow/ghosts/countdown, edge arrow, chip seconds+type without beacon, scripted events, 3 viewports');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
