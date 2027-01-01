// 빛과 그림자 통일: 지역별 해 방향·높이·색(lightCfg), 인물·나무·건물의 땅 그림자(drawCastShadows), 해 쪽 따뜻·반대쪽 서늘한 화면 색(drawLightGrade), 3D 모델 조명(m3dSun).
// LIGHT_ON=false면 이전 그림과 같다. 그래픽 낮음·자동 가벼운 모드는 그림자를 그리지 않는다. 판정 불변.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:1280,height:720}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{localStorage.clear();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;const o={};
 const dark=()=>{LIGHT_ON=false;draw();const A=ctx.getImageData(0,0,canvas.width,canvas.height).data;LIGHT_ON=true;let pre;const f=drawCastShadows;drawCastShadows=function(){pre=ctx.getImageData(0,0,canvas.width,canvas.height).data;f();const B=ctx.getImageData(0,0,canvas.width,canvas.height).data;let n=0;for(let i=0;i<B.length;i+=16)if((pre[i]+pre[i+1]+pre[i+2])-(B[i]+B[i+1]+B[i+2])>20)n++;o._n=n};draw();drawCastShadows=f;return o._n};
 launchChapter(sagaCh('c1'));weather='clear';setZoom(1);const h=units.find(u=>u.side===0&&u.g===1);focusPoint(h.x,h.y);
 o.list=shadowList().length;o.unitSh=shadowList().filter(s=>!s.r&&units.some(u=>RX(u)===s.x&&RY(u)===s.y)).length;o.wall=shadowList().filter(s=>s.r).length;o.dark=dark();
 LIGHT_ON=false;const lo=drawCastShadows.toString().length>0;let called=0;const f=drawLightGrade;draw();LIGHT_ON=true;
 const sv=GFX_Q;GFX_Q='low';o.lowDark=dark();GFX_Q=sv;HD.lite=true;o.liteDark=dark();HD.lite=false;
 const L=lightCfg();o.qing=[L.sx,L.sy,L.el];weather='rain';o.rainSa=lightCfg().sa;weather='clear';o.clearSa=lightCfg().sa;
 setBattleAngle(Math.PI/2);o.darkRot=dark();setBattleAngle(0);
 o.themes={};for(const id of ['x1','c6','c7','c15']){setRoute(id[0]==='x'?'xuan':'qing');newRealm();storyState().intro=true;launchChapter(sagaCh(id));const c=lightCfg();o.themes[id]=regionMap().theme+':'+c.el+':'+c.tint}
 o.sunFn=typeof m3dSun==='function';return o});
console.log(JSON.stringify(r));assert.deepEqual(errs,[],'페이지 오류');
assert.ok(r.list>20&&r.unitSh>10,'그림자 대상: 인물·나무');assert.ok(r.wall>0,'성벽·건물 그림자');assert.ok(r.dark>500,'땅이 어두워짐 '+r.dark);assert.ok(r.darkRot>500,'돌려도 그림자');
assert.equal(r.lowDark,0,'그래픽 낮음은 그림자 없음');assert.equal(r.liteDark,0,'자동 가벼운 모드는 그림자 없음');
assert.ok(r.rainSa<r.clearSa,'비 오면 그림자 옅음');assert.equal(new Set(Object.values(r.themes).map(t=>t.split(':').slice(1).join(':'))).size>=3,true,'지역마다 빛이 다름 '+JSON.stringify(r.themes));assert.ok(r.sunFn);
await b.close();console.log('light-shadow OK')})().catch(e=>{console.error(e);process.exit(1)});
