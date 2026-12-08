// 시점 높이(기울기): 투영/역투영 왕복, ▲▼ 단추·[ ] 키·끌기, 큰 장면의 정면 접근(낮은 각)·원경 빠지기(pull), 첫 장면이 낮은 정면에서 시작, 끝나면 원래 각도로. 평면 전장·동작 줄이기에서는 바뀌지 않는다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),assert=require('node:assert/strict');(async()=>{const b=await chromium.launch(),errors=[];const URL=(process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/');
const out={};for(const [w,h] of [[390,844],[1280,800],[844,390],[320,568]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push(m.text())});await p.goto(URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof launchChapter==='function');
const r=await p.evaluate(()=>{const o={};setRoute('qing');newRealm();showRealm();titleHide();launchChapter(SAGA[2]);hideBattleVoice();sweep=null;o.def=Math.abs(battlePitch-.5)<1e-9&&pitchZ===1;
 // 왕복: 고른 땅 점이 같은 화면 점에 다시 그려진다(절벽 뒤 가린 점은 앞 점을 고른다)
 let worst=0;for(const pa of [PITCH_MIN,.3,PITCH_DEF,.8,PITCH_MAX])for(const a of [0,.7,2.4]){setBattleAngle(a);setBattlePitch(pa);for(let k=0;k<20;k++){const x=300+Math.random()*(WW-600),y=300+Math.random()*(WH-600),s=project(x,y),q=unproject(s.x,s.y),t=project(q.x,q.y),f=unproject(s.x,s.y,true),g=project(f.x,f.y,0);worst=Math.max(worst,Math.hypot(t.x-s.x,t.y-s.y),Math.hypot(g.x-s.x,g.y-s.y))}}o.round=+worst.toFixed(3);setBattleAngle(0);setBattlePitch(PITCH_DEF);
 // 높이 배율: 낮은 각일수록 땅이 눌리고 높이는 커진다
 setBattlePitch(PITCH_MIN);const lowSq=project(1000,1100,0).y-project(1000,1000,0).y,lowZ=project(1000,1000,0).y-project(1000,1000,100).y;setBattlePitch(PITCH_MAX);const hiSq=project(1000,1100,0).y-project(1000,1000,0).y,hiZ=project(1000,1000,0).y-project(1000,1000,100).y;o.sq=lowSq<hiSq;o.z=lowZ>hiZ;setBattlePitch(PITCH_DEF);
 // 단추·키: 화면 가운데 지점 유지
 draw();const c0=unproject(camX+VW/2,camY+VH/2),btn=$('#battle-orbit [data-orbit="up"]');o.btn=!!btn&&!$('#battle-orbit').hidden&&(innerWidth<=520?btn.offsetParent===null:btn.offsetParent!==null);if(btn.offsetParent)btn.click();else tiltStep(1);for(let i=0;i<20;i++)tiltTick(1/40);o.up=+(pitchAngle-PITCH_DEF).toFixed(3);const c1=unproject(camX+VW/2,camY+VH/2);o.keep=Math.round(Math.hypot(c1.x-c0.x,c1.y-c0.y));
 dispatchEvent(new KeyboardEvent('keydown',{key:'['}));dispatchEvent(new KeyboardEvent('keydown',{key:'['}));for(let i=0;i<20;i++)tiltTick(1/40);o.down=+(pitchAngle-PITCH_DEF).toFixed(3);
 for(let i=0;i<12;i++)tiltStep(-1);for(let i=0;i<40;i++)tiltTick(1/40);o.min=Math.abs(pitchAngle-PITCH_MIN)<1e-9;
 $('#battle-orbit [data-orbit="reset"]').click();for(let i=0;i<20;i++){tiltTick(1/40);orbitTick(1/40)}o.reset=Math.abs(pitchAngle-PITCH_DEF)<1e-9;
 // 머리 위 그림(upright): 몸 크기 그대로
 const m=pa=>{setBattlePitch(pa);ctx.save();ctx.setTransform(1,0,0,1,0,0);groundTransform(ctx,1);uprightAnchor(1000,1000);const t=ctx.getTransform();ctx.restore();return[Math.hypot(t.a,t.b),Math.hypot(t.c,t.d)]};const A=m(PITCH_MIN),B=m(PITCH_MAX);o.billboard=Math.abs(A[0]-1)<1e-6&&Math.abs(A[1]-1)<1e-6&&Math.abs(B[1]-1)<1e-6;setBattlePitch(PITCH_DEF);
 // 큰 장면: 인물 정면 접근은 낮은 각, pull은 다가간 뒤 높이 빠진다, 끝나면 원래 각도
 const L=units.find(u=>!u.side&&u.type==='hero');setBattlePitch(.6);const z0=zoom;dramaShot(L.x,L.y,'t','',{pri:3,face:L});for(let i=0;i<28;i++)shotTick(1/40);o.faceLow=+pitchAngle.toFixed(3);for(let i=0;i<400&&shot;i++)shotTick(1/40);o.faceBack=Math.abs(pitchAngle-.6)<1e-9&&Math.abs(zoom-z0)<1e-9;
 dramaShot(L.x,L.y,'p','',{pri:4,pull:1});let lo=9,hi=0,zmax=0,zend=0;for(let i=0;i<400&&shot;i++){shotTick(1/40);if(shot&&shot.t<shot.IN+.01){lo=Math.min(lo,pitchAngle);zmax=Math.max(zmax,zoom)}if(shot&&shot.t>shot.IN+shot.HOLD-.05&&shot.t<shot.IN+shot.HOLD){hi=Math.max(hi,pitchAngle);zend=zoom}}o.pullLow=+lo.toFixed(3);o.pullHigh=+hi.toFixed(3);o.pullOut=zend<zmax*.6;o.pullBack=Math.abs(pitchAngle-.6)<1e-9;
 // 중간에 끊어도 원래 각도
 dramaShot(L.x,L.y,'h','',{pri:3,pull:1});for(let i=0;i<30;i++)shotTick(1/40);shotEnd(true);o.hardBack=Math.abs(pitchAngle-.6)<1e-9;setBattlePitch(PITCH_DEF);
 // 첫 장면: 낮은 정면에서 시작해 원래 각도로
 CINE_OPEN=true;sweepSeen.clear();openSweep();o.sweepLow=!!sweep&&Math.abs(pitchAngle-SHOT_LOW)<.02;for(let i=0;i<300&&sweep;i++)sweepTick(1/40);o.sweepEnd=Math.abs(pitchAngle-PITCH_DEF)<1e-9;
 // 새 판·천하도로 가면 기본
 setBattlePitch(.9);showRealm();o.realm=Math.abs(battlePitch-.5)<1e-9;launchChapter(SAGA[2]);hideBattleVoice();sweep=null;o.relaunch=Math.abs(battlePitch-.5)<1e-9;
 // 평면 전장은 단추가 듣지 않는다
 RELIEF_3D=false;launchChapter(SAGA[3]);hideBattleVoice();tiltStep(1);for(let i=0;i<20;i++)tiltTick(1/40);o.flat=pitchAngle===PITCH_DEF;RELIEF_3D=true;launchChapter(SAGA[2]);hideBattleVoice();sweep=null;
 const hb=$('#phasehud')?.getBoundingClientRect(),ob=$('#battle-orbit').getBoundingClientRect();o.fits=ob.right<=innerWidth+1&&ob.left>=-1&&document.documentElement.scrollWidth<=innerWidth+1;return o});
out[w+'x'+h]=r;
// 그림: 세 각도 찍어 보기(실제 그리기 오류 없음)
for(const [n,pa] of [['low',.27],['def',Math.PI/6],['high',1.05]]){await p.evaluate(pa=>{setBattlePitch(pa);const L=units.find(u=>!u.side&&u.type==='hero');centerOn(L.x,L.y);draw()},pa);if(w===1280)await p.screenshot({path:'/tmp/claude-0/s/756533555651/scratchpad/pitch-'+n+'.png'})}
await p.close()}
console.log(JSON.stringify(out));for(const [k,r] of Object.entries(out)){assert.ok(r.def,k+' default');assert.ok(r.round<1,k+' roundtrip '+r.round);assert.ok(r.sq&&r.z,k+' squash');assert.ok(r.btn&&r.up>.1&&r.keep<4,k+' up '+r.up+' keep '+r.keep);assert.ok(r.down<-.1,k+' down');assert.ok(r.min&&r.reset,k+' min/reset');assert.ok(r.billboard,k+' billboard');assert.ok(r.faceLow<.3,k+' face low '+r.faceLow);assert.ok(r.faceBack,k+' face back');assert.ok(r.pullLow<.3&&r.pullHigh>.9&&r.pullOut&&r.pullBack,k+' pull '+JSON.stringify(r));assert.ok(r.hardBack,k+' hard');assert.ok(r.sweepLow&&r.sweepEnd,k+' sweep');assert.ok(r.realm&&r.relaunch,k+' reset');assert.ok(r.flat,k+' flat');assert.ok(r.fits,k+' fits')}
assert.deepEqual(errors,[]);await b.close();console.log('camera-pitch ok')})().catch(e=>{console.error(e);process.exit(1)});
