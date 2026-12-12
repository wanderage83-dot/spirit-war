// 3D 모델 그리기(M3D): 33개 glb가 모두 불러지고, 게임 투영으로 구운 그림이 비어 있지 않으며, 각도·기울기가 바뀌면 새로 굽는다.
// 성벽·모서리탑·정문·관문·목책·망루·본진·시설·보급소·자연물이 모델로 그려지고, ?m3d=0이면 옛 그림.
// Requires Playwright and Chromium(swiftshader WebGL). Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch({...(exe?{executablePath:exe}:{}),args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),url=process.argv[2]||'http://127.0.0.1:8782';
const setup=`localStorage.clear();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;VN_INTRO=false;CHAPTER_CARD=false;`;
const page=async q=>{const p=await b.newPage({viewport:{width:1280,height:800}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url+q);await p.waitForTimeout(1200);return{p,errs}};
const {p,errs}=await page('?m3d=1');
await p.evaluate(`${setup}launchChapter(sagaCh('c3'));state='paused';Promise.resolve(M3D.ld).then(()=>{for(const k of M3D_KEYS)m3dModel(k)})`);
for(let i=0;i<60;i++){const n=await p.evaluate(()=>Object.values(M3D.mod).filter(m=>m.ok||m.bad).length);if(n>=33)break;await p.waitForTimeout(500)}
const r=await p.evaluate(()=>{const o={ok:M3D_KEYS.filter(k=>M3D.mod[k]?.ok).length,bad:M3D_KEYS.filter(k=>M3D.mod[k]?.bad)};
 const px=(e)=>{const d=e.cv.getContext('2d').getImageData(0,0,e.W,e.H).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>20)n++;return n/(e.W*e.H)};
 o.fill={};for(const k of M3D_KEYS){M3D.budget=1;M3D.bt=0;ctx.save();const ok=m3dDraw(k,WW/2,WH/2,{fit:[120,120],inst:o['i'+k]={}});ctx.restore();const e=M3D.last.get(o['i'+k]);o.fill[k]=ok&&e?Math.round(px(e)*100):-1;delete o['i'+k]}
 const n0=M3D.cache.size;setBattleAngle(Math.PI/3);M3D.budget=1;M3D.bt=0;m3dDraw('wall',WW/2,WH/2,{w:180,d:60,h:92});o.rot=M3D.cache.size>n0;
 setBattlePitch(PITCH_MAX);M3D.budget=1;M3D.bt=0;m3dDraw('wall',WW/2,WH/2,{w:180,d:60,h:92});o.tilt=M3D.cache.size>n0+1;setBattlePitch(PITCH_DEF);setBattleAngle(0);
 const cnt={};const real=m3dDraw;m3dDraw=function(k){const v=real.apply(this,arguments);if(v)cnt[k]=(cnt[k]||0)+1;return v};
 const os=onScreen;onScreen=()=>true;for(let i=0;i<8;i++){m3dFrame(canvas.width/VW,0,0);M3D.budget=60;M3D.bt=-1e9;const objs=[];for(const u of units)if(u.structure==='wall'&&u.hp>0&&!u.door)queueReliefWall(objs,u);for(const ob of objs){ctx.save();ob.render();ctx.restore()}for(const u of units.filter(u=>u.door||u.fence)){ctx.save();u.door?drawBaseDoor(u):drawFence(u);ctx.restore()}ctx.save();drawKeep();for(const d of supplySites)drawDepotSite(d);ctx.restore();for(const it of battleNature().slice(0,20))drawBattleNature(it);for(const f of units.filter(u=>u.structure==='facility'||u.structure==='tower')){f.hp=f.max||100;if(f.structure==='facility')f.branch??=0;f.buildLeft=0;ctx.save();drawFortPart(f);ctx.restore()}}onScreen=os;
 m3dDraw=real;o.cnt=cnt;return o});
console.log(JSON.stringify(r));
// 미리 굽기: 같은 화면을 몇 프레임 그린 뒤 45°·한 단계(2.8°) 돌리면 그 프레임에 새로 구울 것이 없다
const pre=await p.evaluate(()=>{setBattleAngle(0);setBattlePitch(PITCH_DEF);const k=baseMain();centerOn(k.x,k.y-300);for(let i=0;i<40;i++)draw();let n=0,prev;const b=m3dBake;m3dBake=function(m,q,pq,kb,S){const base=Object.keys(M3D.mod).find(k=>M3D.mod[k]===m)+'|'+pq+'|'+kb+'|'+S.map(v=>v.toFixed(4)).join(',');if(prev.has(base))n++;return b.apply(this,arguments)};const res={};
 for(const [nm,a] of [['step',Math.PI*2/128],['snap',Math.PI/4]]){prev=new Set(M3D.want.keys());n=0;const keep=m3dPre;m3dPre=()=>{};setBattleAngle(a);draw();m3dPre=keep;res[nm]=n;setBattleAngle(0);for(let i=0;i<10;i++)draw()}
 m3dBake=b;res.want=M3D.want.size;return res});
console.log('pre',JSON.stringify(pre));assert.ok(pre.want>0,'그린 모델 기록');assert.equal(pre.step,0,'한 단계 돌린 각도를 미리 굽지 않음');assert.equal(pre.snap,0,'45° 각도를 미리 굽지 않음');
assert.equal(r.ok,33,'모델 로드 '+r.bad);
for(const [k,v] of Object.entries(r.fill))assert.ok(v>=3,k+' 구운 그림이 비었음 '+v);
assert.ok(r.rot,'각도가 바뀌면 새로 굽지 않음');assert.ok(r.tilt,'기울기가 바뀌면 새로 굽지 않음');
for(const k of ['wall','wall-tower','main-gate','keep','pass-gate','palisade','depot'])assert.ok(r.cnt[k]>0,k+' 전장에서 모델로 안 그림');
assert.ok(['fac-spear','fac-shield','fac-bow','fac-horse','tower'].some(k=>r.cnt[k]>0),'시설·망루 모델');
assert.ok(Object.keys(r.cnt).some(k=>!['wall','wall-tower','main-gate','keep','pass-gate','palisade','depot','tower'].includes(k)&&!k.startsWith('fac-')),'자연물 모델');
assert.deepEqual(errs,[],'페이지 오류');await p.close();
const z=await page('?m3d=0');const f=await z.p.evaluate(`${setup}launchChapter(sagaCh('c3'));state='paused';let n=0;const w=wallPrism;wallPrism=function(){n++;return w.apply(this,arguments)};draw();wallPrism=w;({on:M3D_ON,T:!!M3D.T,n})`);
console.log(JSON.stringify(f));assert.equal(f.on,false);assert.ok(f.n>0,'꺼지면 옛 성벽 그림');assert.deepEqual(z.errs,[]);
await b.close();console.log('m3d-models OK')})().catch(e=>{console.error(e);process.exit(1)});
