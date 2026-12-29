// 배경음악·효과음(audio/): 파일 96개(OGG+M4A) 존재·OGG 해독, 화면별 음악(타이틀·천하·대화·출진 준비·작전·전투·위기·전투 후), 사건별 효과음, 소리 설정 저장·복원, 설정 창 무스크롤, 파일이 없어도 게임은 오류 없이 동작.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),URL=process.argv[2]||'http://127.0.0.1:8782/';
const BGM=['title','town','exploration','planning','battle','tension','aftermath','region-woods','region-fort','region-dry','region-cold','region-ruins','normal','war','urgent','sad','grand','conspiracy','peace','fierce','clash'];
let p=await b.newPage({viewport:{width:1280,height:800}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL);await p.waitForTimeout(1200);
// 파일
const files=await p.evaluate(async BGM=>{const out=[];for(const k of[...BGM.map(n=>'bgm/'+n),...SOUND.SFX.map(n=>'sfx/'+n)])for(const e of['ogg','m4a']){const r=await fetch('audio/'+k+'.'+e);out.push([k+'.'+e,r.status,(await r.arrayBuffer()).byteLength])}return out},BGM);
assert.equal(files.length,96);for(const[f,s,n]of files){assert.equal(s,200,f);assert.ok(n>1000,f+' 크기')}
// 첫 터치 전에는 소리 없음, 터치 뒤 타이틀 음악
assert.equal(await p.evaluate(()=>SOUND.ctx),null,'터치 전 AudioContext 없음');assert.ok(await p.evaluate(()=>!!document.querySelector('#titlescreen .snd-title')),'타이틀 소리 버튼');
await p.mouse.click(4,400);await p.waitForTimeout(1500);
let r=await p.evaluate(()=>({st:SOUND.ctx.state,cur:SOUND.cur?.name,sfx:SOUND.SFX.filter(n=>SOUND.buf.has('sfx/'+n)).length,failed:[...SOUND.failed]}));
assert.equal(r.st,'running');assert.equal(r.cur,'title');assert.equal(r.sfx,27,'효과음 27개 해독');assert.deepEqual(r.failed,[]);
const dec=await p.evaluate(async BGM=>{const o={};for(const n of BGM){const b=await SOUND.get('bgm',n);o[n]=b?+b.duration.toFixed(2):0}return o},BGM);for(const n of BGM)assert.ok(Math.abs(dec[n]-await p.evaluate(n=>SOUND.BGM_DUR[n],n))<.1,n+' 길이 '+dec[n]);
assert.deepEqual(await p.evaluate(()=>['beodeul','cheong','moraegwan','bingseol','gwiwang'].map(id=>SOUND.battleTrack(regionMap(id)))), ['region-woods','region-fort','region-dry','region-cold','region-ruins']);
// 화면별 음악
const flow=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t)),now=async()=>{await wait(350);for(let i=0;i<50&&SOUND.cur?.name!==SOUND.want;i++)await wait(100);return SOUND.cur?.name},o={},log=()=>SOUND.log.splice(0);
 titleHide();setRoute('qing');newRealm();showRealm();await wait(500);o.realm=await now();
 openChapter('c1');o.prep=await now();closeModal();
 vnPlay([[null,'시험 서술'],['o_hero','시험 대사'],['o_muk','둘째 대사']],{});o.vn=await now();log();vnNext();vnNext();await wait(50);o.vnSfx=log();vnStop(true);
 const c15=SAGA_Q.find(c=>c.id==='c15');vnPlay(c15.post,{});o.vnSad=await now();vnStop(true);
 const c10=SAGA_Q.find(c=>c.id==='c10');vnPlay(c10.pre,{});o.vnConsp=await now();vnStop(true);
 vnPlay([[null,'시험'],['o_hero','둘'],['o_bi','이야기']],{title:'둘만의 이야기 · 시험'});o.vnPeace=await now();vnStop(true);
 const c=SAGA.find(c=>c.id==='c2');R.saga.act=c.act;log();launchChapter(c);hideBattleVoice();await wait(3200);o.plan=await now();o.startSfx=log();
 choose(1);await wait(60);closeRing();const g=apUnits(1),cx=g.reduce((s,u)=>s+u.x,0)/g.length,cy=g.reduce((s,u)=>s+u.y,0)/g.length;log();apAdd('move',{x:cx,y:cy-200});await wait(30);o.moveSfx=log();
 apUndo();await wait(30);o.undoSfx=log();
 selected=-1;apSkip();if(!apReady)apReadyOpen();log();document.querySelector('#apready-run').click();o.state=state;o.runSfx=log();o.battle=await now();
 const u=units.find(u=>u.side===0&&u.hp>0&&onScreen(u.x,u.y));log();pfx('crit',u.x,u.y);pfx('parry',u.x,u.y);pfx('heal',u.x,u.y);pfx('crit',-99999,-99999);o.fxSfx=log();
 log();document.querySelector('#ring')?.classList.add('hidden');openRing(1);o.ringSfx=log();
 baseAlarm.t=time;baseAlarm.at=baseMain();baseAlarmTick();o.tense=await now();o.alertSfx=log().includes('alert');baseAlarm.t=-1e9;baseAlarmTick();SOUND.tense=0;
 battleCfg.campaign.saga='c9';o.grand=await now();battleCfg.campaign.saga='c2';battleCfg.crazy=true;o.fierce=await now();battleCfg.crazy=false;
 const L0=units.find(u=>u.side===0&&u.type==='hero'&&u.hp>0),h0=L0.hp;L0.hp=L0.max*.3;o.low=await now();L0.hp=h0;
 log();end(true);for(let i=0;i<60&&state!=='over';i++)await wait(100);o.over=state;o.after=await now();o.winSfx=log();
 showRealm();o.back=await now();
 launchChapter(c);hideBattleVoice();await wait(800);end(false);for(let i=0;i<60&&state!=='over';i++)await wait(100);o.lose=await now();showRealm();return o});
assert.equal(flow.realm,'exploration');assert.equal(flow.prep,'planning','출진 준비');assert.equal(flow.vn,'normal','대화');assert.equal(flow.vnSad,'sad','슬픈 장면');assert.equal(flow.vnConsp,'conspiracy','음모 장면');assert.equal(flow.vnPeace,'peace','둘만의 이야기');assert.equal(flow.grand,'clash','대규모 판 전투');assert.equal(flow.fierce,'urgent','총공격 판 전투');assert.ok(flow.vnSfx.includes('page-turn'),'대사 넘김 '+flow.vnSfx);
assert.equal(flow.plan,'region-fort','작전');assert.ok(flow.startSfx.includes('turn-start'),'전투 시작 '+flow.startSfx);
assert.ok(flow.moveSfx.includes('order-issued')&&flow.moveSfx.includes('step-gravel'),'이동 명령 '+flow.moveSfx);assert.ok(flow.undoSfx.includes('cancel'),'취소 '+flow.undoSfx);
assert.equal(flow.state,'playing');assert.ok(flow.runSfx.includes('turn-start'),'실행 '+flow.runSfx);assert.equal(flow.battle,'war');
assert.deepEqual(flow.fxSfx.filter(x=>['impact-heavy','shield-block','heal'].includes(x)).sort(),['heal','impact-heavy','shield-block'],'타격·방패·회복 '+flow.fxSfx);
assert.notEqual(flow.tense,'urgent','본진 피습은 곡 그대로');assert.notEqual(flow.low,'urgent','군주 체력은 곡 그대로');assert.equal(flow.lose,'sad','패배');assert.ok(flow.alertSfx,'경고음');assert.equal(flow.over,'over');assert.equal(flow.after,'aftermath');assert.ok(flow.winSfx.includes('reward'),'승리 '+flow.winSfx);assert.ok(flow.winSfx.includes('cheer'),'승리 환호 '+flow.winSfx);assert.equal(flow.back,'exploration');
// 버튼 클릭음·비활성
r=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t));SOUND.log.length=0;const b=document.createElement('button');b.textContent='시험';document.body.append(b);b.click();await wait(20);const c=document.createElement('button');c.textContent='닫기';document.body.append(c);c.click();await wait(20);const d=document.createElement('button');d.setAttribute('aria-disabled','true');document.body.append(d);d.click();await wait(30);[b,c,d].forEach(x=>x.remove());return SOUND.log.slice()});
assert.deepEqual(r,['ui-click','cancel','denied']);
// 설정 저장·복원, 설정 창 무스크롤
await p.evaluate(()=>{SOUND.panel();document.querySelector('#sndpanel .tg[data-k="bgm"]').click();const i=document.querySelector('#sndpanel input[data-v="sv"]');i.value=30;i.oninput()});
const cr=await p.evaluate(()=>document.querySelector('#sndpanel .credit')?.textContent||'');assert.ok(/Gregor Quendel/.test(cr)&&/CC BY 4\.0/.test(cr),'효과음 출처 '+cr);
r=await p.evaluate(()=>({set:JSON.parse(localStorage.getItem('spiritwar-sound')),gb:SOUND.gb.gain.value,gs:+SOUND.gs.gain.value.toFixed(2)}));assert.equal(r.set.bgm,false);assert.equal(r.gb,0);assert.equal(r.gs,.3);
await p.reload();await p.waitForTimeout(1000);await p.mouse.click(4,400);await p.waitForTimeout(800);r=await p.evaluate(()=>({bgm:SOUND.set.bgm,sv:SOUND.set.sv,gb:SOUND.gb.gain.value}));assert.deepEqual(r,{bgm:false,sv:.3,gb:0});
await p.evaluate(()=>localStorage.removeItem('spiritwar-sound'));assert.deepEqual(errs,[]);await p.close();
for(const vp of[{width:320,height:568},{width:390,height:844},{width:844,height:390}]){const q=await b.newPage({viewport:vp}),e2=[];q.on('pageerror',e=>e2.push(String(e)));await q.goto(URL);await q.waitForTimeout(1000);
 const m=await q.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t));const tb=document.querySelector('#titlescreen .snd-title').getBoundingClientRect();titleHide();setRoute('qing');newRealm();showRealm();const c=SAGA.find(c=>c.id==='c2');R.saga.act=c.act;launchChapter(c);hideBattleVoice();await wait(400);document.querySelector('#battletooltoggle').click();await wait(80);const h=document.querySelector('header'),sb=document.querySelector('#sndbtn').getBoundingClientRect();document.querySelector('#sndbtn').click();await wait(50);const sp=document.querySelector('#sndpanel .sp').getBoundingClientRect();const o={tb:[tb.left,tb.top,tb.right,tb.bottom],hdr:[h.scrollWidth,h.clientWidth],sb:[sb.width,sb.height,sb.right],sp:[sp.top,sp.bottom,sp.left,sp.right],open:!document.querySelector('#sndpanel').classList.contains('hidden'),doc:[document.documentElement.scrollHeight,innerHeight]};document.querySelector('#sndpanel .close').click();o.closed=document.querySelector('#sndpanel').classList.contains('hidden');return o});
 assert.ok(m.tb[0]>=0&&m.tb[2]<=vp.width&&m.tb[1]>=0,'타이틀 소리 버튼 화면 안 '+JSON.stringify(m.tb));assert.ok(m.hdr[0]<=m.hdr[1]+1,'헤더 넘침 '+m.hdr);assert.ok(m.sb[0]>0&&m.sb[2]<=vp.width,'소리 버튼 '+m.sb);
 assert.ok(m.open&&m.sp[0]>=0&&m.sp[1]<=vp.height&&m.sp[2]>=0&&m.sp[3]<=vp.width,'설정 창 무스크롤 '+JSON.stringify(m.sp)+' '+JSON.stringify(vp));assert.ok(m.closed);assert.deepEqual(e2,[]);await q.close()}
// 소리 파일이 없어도 게임은 오류 없이 진행
p=await b.newPage({viewport:{width:1280,height:800}});errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.route('**/audio/**',r=>r.abort());await p.goto(URL);await p.waitForTimeout(1000);await p.mouse.click(4,400);await p.waitForTimeout(800);
r=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t));titleHide();setRoute('qing');newRealm();showRealm();const c=SAGA.find(c=>c.id==='c2');R.saga.act=c.act;launchChapter(c);hideBattleVoice();await wait(400);return{state,failed:SOUND.failed.size}});
assert.equal(r.state,'planning');assert.ok(r.failed>=24,'실패 기록 '+r.failed);assert.deepEqual(errs,[]);
console.log('audio ok',JSON.stringify(dec));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
