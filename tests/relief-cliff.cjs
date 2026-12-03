// 3D 전장 회전: 협곡·관문길·골짜기 절벽이 높이 있는 지형(cliffZ)으로 서고, 옛 고정 각도 절벽 면 그림을 쓰지 않는다.
// 관문선 목책·관문은 3D에서 기둥(prism)으로 그려 회전해도 깨지지 않는다. 8각도 그리기 오류 없음, ?relief=0은 옛 그림.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const test=async(q,fn)=>{const p=await b.newPage({viewport:{width:1280,height:800}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url+q);await p.waitForTimeout(1500);const r=await p.evaluate(fn);await p.close();assert.deepEqual(errs,[],'페이지 오류');return r};
const setup=`localStorage.clear();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;VN_INTRO=false;CHAPTER_CARD=false;`;
const r=await test('',new Function(`${setup}const o={};
 for(const id of ['c3','c4','c6','c7']){launchChapter(sagaCh(id));hideBattleVoice&&hideBattleVoice();const lay=battleLayout();let cz=0,wz=0,cl=0;
  for(let y=200;y<WH-200;y+=97)for(let x=200;x<WW-200;x+=97){const t=terrainAt(x,y);if(t==='cliff'){cl++;cz=Math.max(cz,cliffZ(x,y));if(reliefHeight(x,y)<cliffZ(x,y)-1e-6)o.bad=id}else if(walkable(x,y)&&!terrainAt(x+60,y).includes&&0)wz++}
  let strip=0,slice=0;const s1=drawHdStrip,s2=drawCliffSlice;drawHdStrip=function(){strip++;return s1.apply(this,arguments)};drawCliffSlice=function(){slice++;return s2.apply(this,arguments)};
  const ts=[];for(let k=0;k<8;k++){setBattleAngle(k*Math.PI/4);const t0=performance.now();draw();ts.push(performance.now()-t0)}
  for(const u of units.filter(u=>u.fence&&u.hp>0)){ctx.save();drawFence(u);ctx.restore()}drawHdStrip=s1;drawCliffSlice=s2;setBattleAngle(0);
  o[id]={lay,cl,cz:Math.round(cz),fence:units.filter(u=>u.fence&&u.hp>0).length,strip,slice,ms:Math.round(Math.max(...ts.slice(1)))}}
 return o`));
console.log(JSON.stringify(r));
assert.ok(!r.bad,'reliefHeight가 절벽 높이보다 낮음');
for(const id of ['c3','c4','c6']){assert.ok(r[id].cl>0&&r[id].cz>=80,id+' 절벽 높이 '+r[id].cz);assert.equal(r[id].slice,0,id+' 옛 절벽 면 그림');}
assert.equal(r.c7.cz,0,'숲 전장은 절벽 높이 없음');
assert.ok(r.c3.fence>0,'c3 관문선');assert.equal(r.c3.strip,0,'3D에서 목책·관문 고정 그림 사용');
const f=await test('?relief=0',new Function(`${setup}launchChapter(sagaCh('c3'));let strip=0;const s1=drawHdStrip;drawHdStrip=function(){strip++;return s1.apply(this,arguments)};const f=units.find(u=>u.fence&&u.hp>0);ctx.save();drawFence(f);ctx.restore();drawHdStrip=s1;return{rel:hasRelief(),strip}`));
console.log(JSON.stringify(f));assert.equal(f.rel,false);assert.ok(f.strip>0,'평면에서는 기존 목책 그림');
await b.close();console.log('relief-cliff OK')})().catch(e=>{console.error(e);process.exit(1)});
