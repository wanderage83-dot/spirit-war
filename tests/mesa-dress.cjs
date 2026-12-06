// 협곡·관문길·골짜기 절벽 꼭대기 꾸미기: 꼭대기에 바위·마른나무 장식(battleNature), 바위 무늬 덧칠·테두리, 모래관은 따뜻한 사암 절벽 면.
// 장식은 그림만이고 절벽 판정·통행은 그대로. MESA_DRESS=false면 이전 그림.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{localStorage.clear();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;VN_INTRO=false;CHAPTER_CARD=false;const o={};
 const count=()=>{const it=battleNature();return{n:it.length,top:it.filter(i=>terrainAt(i.x,i.y)==='cliff').length,lift:it.filter(i=>terrainAt(i.x,i.y)==='cliff'&&reliefHeight(i.x,i.y)>=CLIFF_Z-1).length}};
 for(const id of ['c6','c3','c15','c7']){launchChapter(sagaCh(id));o[id]=count();let pat=0,rim=0;const f1=mesaPattern,f2=mesaRim;mesaPattern=function(){pat++;return f1.apply(this,arguments)};mesaRim=function(){rim++;return f2.apply(this,arguments)};let foot=0;const f3=cliffFoot;cliffFoot=function(){foot++;return f3.apply(this,arguments)};
  setZoom(.3);for(const a of [0,Math.PI/2,Math.PI]){setBattleAngle(a);draw()}setBattleAngle(0);mesaPattern=f1;mesaRim=f2;cliffFoot=f3;o[id].foot=foot;o[id].rockPat=!!cliffRockPattern(battleSetting()==='desert');o[id].pat=pat;o[id].rim=rim;o[id].desert=battleSetting()==='desert'}
 MESA_DRESS=false;natureCache={};launchChapter(sagaCh('c6'));o.off=count();MESA_DRESS=true;natureCache={};return o});
console.log(JSON.stringify(r));assert.deepEqual(errs,[],'페이지 오류');
for(const id of ['c6','c3','c15']){assert.ok(r[id].top>=20,id+' 절벽 꼭대기 장식 '+r[id].top);assert.equal(r[id].lift,r[id].top,id+' 장식이 꼭대기 높이에 섬');assert.ok(r[id].pat>0&&r[id].rim>0,id+' 무늬·테두리');assert.ok(r[id].foot>0&&r[id].rockPat,id+' 절벽 면 질감·발치 그늘')}
assert.ok(r.c6.desert,'모래관은 사막');assert.equal(r.c7.top,0,'숲 전장은 꼭대기 장식 없음');assert.equal(r.off.top,0,'끄면 꼭대기 장식 없음');
await b.close();console.log('mesa-dress OK')})().catch(e=>{console.error(e);process.exit(1)});
