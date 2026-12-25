// 2026-12-25 플레이 테스트 보고 수정 회귀 검사
// 1 지면 캐시: 카메라가 움직이는 동안은 직접 그리고, 멈추면 캐시를 쓰며 1초마다 다시 굽는다
// 3 전장 글씨 우선순위·자리당 상한·상태 안내는 부대 카드로·카메라 전장 전체 보기·화면 밖 글씨 밀어 넣기
// 4 소리·그래픽 창의 그래픽 버튼이 높음/보통/낮음으로 남는다
// 5 관리자 메뉴는 로컬 주소에서만(배포본은 빌드에서 끔)
// 6 실행 결과 보고서에 같은 부대 이름이 두 번 나오지 않는다
const {chromium}=require('playwright');const assert=require('assert');
const url=process.argv[2]||'http://127.0.0.1:8782/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:945}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto(url);await p.waitForTimeout(1200);
// 4 그래픽 버튼
await p.evaluate(()=>{titleHide();SOUND.panel&&SOUND.panel()});await p.evaluate(()=>{const b=document.querySelector('.snd-title,.snd-entry');if(!$('#sndpanel')||$('#sndpanel').hidden)(b||{click(){}}).click()});
await p.evaluate(()=>{if(SOUND.panelSync)SOUND.panelSync()});
const gq=await p.evaluate(()=>[...document.querySelectorAll('#sndpanel [data-gq]')].map(b=>({t:b.textContent,on:b.classList.contains('on')})));
assert.deepEqual(gq.map(g=>g.t),['높음','보통','낮음'],'graphics labels '+JSON.stringify(gq));assert.equal(gq.filter(g=>g.on).length,1,'one graphics on');
await p.evaluate(()=>document.querySelector('#sndpanel [data-gq="low"]').click());await p.evaluate(()=>SOUND.panelSync&&SOUND.panelSync());
assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#sndpanel [data-gq]')].map(b=>b.textContent)),['높음','보통','낮음']);
assert.equal(await p.evaluate(()=>GFX_Q),'low');await p.evaluate(()=>gfxSet('mid'));
// 3 카메라 선택 버튼
assert.equal(await p.evaluate(()=>document.querySelectorAll('#sndpanel [data-cam]').length),2,'camera buttons');
// 5 관리자 메뉴
assert.equal(await p.evaluate(()=>ADMIN_TOOLS.enabled),true,'admin on localhost');
const hostRe=await p.evaluate(()=>{const s=[...document.scripts].map(x=>x.textContent).join('');const m=s.match(/ADMIN_TOOLS=\{enabled:(\/[^\n]*?\/)\.test/);return m&&m[1]});
assert(hostRe,'admin host check');const re=eval(hostRe);assert(!re.test('spirit-war.vercel.app')&&re.test('localhost')&&re.test('127.0.0.1'),'admin only local');
// 전투
await p.evaluate(()=>{setRoute('qing');launchChapter(SAGA.find(c=>c.id==='c2'))});await p.waitForTimeout(1500);
// 1 지면 캐시
await p.waitForTimeout(400);const g0=await p.evaluate(()=>({n:GL.n,d:GL.direct}));
await p.keyboard.down('ArrowRight');await p.waitForTimeout(600);await p.keyboard.up('ArrowRight');const g1=await p.evaluate(()=>({n:GL.n,d:GL.direct}));
assert(g1.d>g0.d+1&&g1.n<=g0.n+1,'moving camera draws ground directly '+JSON.stringify([g0,g1]));
await p.waitForTimeout(500);assert(await p.evaluate(()=>GL.key===GL.lk),'cache used when still');
await p.waitForTimeout(1300);assert(await p.evaluate(n=>GL.n>n,g1.n),'cache refreshed periodically');
// 3 상태 안내 → 부대 카드
const cue=await p.evaluate(()=>{const u=units.find(v=>v.side===0&&v.hp>0&&v.g===1);const n=fx.length;combatCue(u,'AP 소진 · 다음 턴 계속','#fff');ui();return{added:fx.length-n,card:$('#cards').textContent.includes('AP 소진 · 다음 턴 계속')}});
assert.equal(cue.added,0,'no field text for status');assert(cue.card,'status shown in squad card');
// 3 글씨 상한·우선순위
const lay=await p.evaluate(()=>{const keep=fx;fx=[];const x=3000,y=3000;for(let i=0;i<5;i++)fx.push({kind:'impact',label:'시험 '+i,x,y,life:1,max:1});fx.push({kind:'impact',label:'동요 · 사기 −22',x,y,life:1,max:1});fx.push({kind:'dmg',x,y,val:9,life:.8,max:.8});fxTextLayout();const shown=fx.filter(f=>!f.tH),r={n:shown.length,dmg:shown.some(f=>f.kind==='dmg'),mor:shown.some(f=>/사기/.test(f.label||'')),oys:new Set(shown.filter(f=>f.kind==='impact').map(f=>f.oy)).size};fx=keep;return r});
assert(lay.n<=3&&lay.dmg&&lay.mor&&lay.oys===lay.n-1,'text cap/priority/offsets '+JSON.stringify(lay));
// 3 화면 밖 글씨를 화면 안으로
const cl=await p.evaluate(()=>{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.font='bold 20px system-ui';const w=ctx.measureText('정문 · 열림 100%').width,[x]=vClamp(5,300,w,20),[x2]=vClamp(canvas.width-3,300,w,20);ctx.restore();return{l:x-w/2,r:x2+w/2,W:canvas.width}});
assert(cl.l>=0&&cl.r<=cl.W,'labels clamped '+JSON.stringify(cl));
// 3 전장 전체 보기: 실행 중 자동 확대·큰 장면 카메라 이동 없음
await p.evaluate(()=>{apCancelAdvance();closeRing(true);for(const g of apPending())apMark(g);apReadyClose&&apReadyClose();resumeCombat(true)});
await p.evaluate(()=>camSet(false));const z0=await p.evaluate(()=>zoom);
await p.evaluate(()=>{cine.user=-1e9;cine.last=-1e9;cine.cool=0;const u=units.find(v=>v.side===1&&v.hp>0);cineEvent(u.x,u.y,3,'시험');dramaShot(u.x,u.y,'시험','',{pri:4})});
for(let i=0;i<20;i++)await p.evaluate(()=>{shotTick&&shotTick(.1);cineTick&&cineTick(.1)});
assert(Math.abs(await p.evaluate(()=>zoom)-z0)<1e-6,'whole-field view keeps zoom');await p.evaluate(()=>{shotEnd&&shotEnd(true);camSet(true)});
// 6 보고서 중복
await p.evaluate(()=>{let n=0;while(state==='playing'&&n++<3000)advancePhase(1/30)});await p.waitForFunction(()=>state==='planning');
await p.evaluate(()=>{ap.last.push('벽뢰 기병대 · 공격 7회 실행')});
const pages=await p.evaluate(()=>{apReport(0);return +$('#hmodal .mbtns span').textContent.split('/')[1]});const names=[];for(let pg=0;pg<pages;pg++){const t=await p.evaluate(pg=>{apReport(pg);return [...document.querySelectorAll('#hmodal .rlog li b')].map(b=>b.textContent)},pg);names.push(...t)}
await p.evaluate(()=>closeHelp());
assert.equal(new Set(names).size,names.length,'report names unique '+JSON.stringify(names));
assert.deepEqual(errs,[],'page errors');
console.log('PASS playtest fixes: ground cache direct-while-moving/cache-when-still/refresh, status→card, text cap+priority+offset, label clamp, whole-field camera, graphics labels, admin local-only, report dedupe');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
