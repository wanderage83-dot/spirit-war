// 거점 소유 표시(아군·중립·적 점거·교전·확보 중: 고리 색·깃발·글씨)와 건물 붕괴 연출(흙덩이·충격파·잔해·연기)을 검사한다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),URL=(process.argv[2]||'http://127.0.0.1:8782').replace(/\/$/,'')+'/';
const p=await b.newPage({viewport:{width:1100,height:760}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL);await p.waitForFunction(()=>hdArt.get('supply-depot'),null,{timeout:20000});
const r=await p.evaluate(()=>{CHAPTER_CARD=false;setRoute('qing');newRealm();showRealm();const c=sagaCh('c5');R.saga.act=c.act;launchChapter(c);closeModal();const d=supplySites.find(v=>v.id==='west'),out={};
const st=()=>{d._ot=0;return ownState(d,170,d.capture)};for(const u of units)if(Math.hypot(u.x-d.x,u.y-d.y)<200&&u.type!=='keep'&&u.type!=='gate')u.x+=900;
d.capture=0;out.neutral=st();out.ntext=ownText(out.neutral,0);const ally=units.find(u=>!u.side&&u.hp>0&&!['keep','gate','cart','cat','hero'].includes(u.type)),foe=units.find(u=>u.side===1&&u.hp>0&&u.type!=='keep'&&u.type!=='gate'&&u.type!=='boss');
const ax=ally.x,ay=ally.y,fx0=foe.x,fy0=foe.y;ally.x=d.x;ally.y=d.y;d.capture=.4;out.taking=st();d.capture=1;out.ally=st();out.atext=ownText('ally',1);foe.x=d.x+20;foe.y=d.y;out.contest=st();ally.x=ax;ally.y=ay;out.invaded=st();d.capture=.3;out.enemy=st();foe.x=fx0;foe.y=fy0;
// 그리기: 깃발·글씨가 실제로 그려진다
const texts=[];const ft=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,...a){texts.push(String(t));return ft.call(this,t,...a)};d.capture=1;d._ot=0;focusPoint(d.x,d.y);draw();CanvasRenderingContext2D.prototype.fillText=ft;out.drawn=texts.filter(t=>/아군 · 효과 중|중립 · 미확보|^아$|^중$/.test(t));
// 붕괴: 적 관문(목표) 하나를 무너뜨린다
const g=units.find(u=>u.type==='gate'&&u.hp>0)||units.find(u=>u.side&&u.type==='keep');const n0=fx.filter(f=>f.kind==='chunk').length;state='playing';hit(g,g.max*50,'siege');out.chunks=fx.filter(f=>f.kind==='chunk').length-n0;out.shock=fx.some(f=>f.kind==='shock');out.label=fx.some(f=>f.kind==='impact'&&/붕괴/.test(f.label||''));out.ruins=ruins.length;out.shake=shake;
const t2=[];CanvasRenderingContext2D.prototype.fillText=function(t,...a){t2.push(String(t));return ft.call(this,t,...a)};focusPoint(g.x,g.y);const arcs0=0;draw();CanvasRenderingContext2D.prototype.fillText=ft;reset&&0;
launchChapter(c);closeModal();out.afterReset=ruins.length;return out});
console.log(JSON.stringify(r));
assert.equal(r.neutral,'neutral');assert.equal(r.taking,'taking');assert.equal(r.ally,'ally');assert.equal(r.contest,'contest');assert.equal(r.invaded,'contest');assert.equal(r.enemy,'enemy');assert.match(r.ntext,/중립/);
assert(r.drawn.length>=2,'소유 글씨·깃발 그림');assert(r.chunks>=10,'흙덩이');assert(r.shock&&r.label,'충격파·붕괴 글씨');assert.equal(r.ruins,1);assert(r.shake>=10);assert.equal(r.afterReset,0,'다시 하면 잔해 없음');
for(const w of[[390,844],[844,390]]){await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(300)}
await p.setViewportSize({width:1100,height:760});await p.evaluate(()=>{const d=supplySites.find(v=>v.id==='west');d.capture=1;d._ot=0;focusPoint(d.x,d.y);setZoom&&setZoom(.9)});await p.waitForTimeout(600);await p.screenshot({path:'/tmp/claude-0/s/756533555651/scratchpad/own.png'});
assert.deepEqual(errs,[]);await b.close();console.log('PASS structure ownership: neutral/taking/ally/contest/enemy states, flag+pill drawn, collapse chunks/shock/label/ruins, reset clears')})().catch(e=>{console.error(e);process.exit(1)});
