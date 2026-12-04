// 1대1 개인 장면(DUOS): 장마다 두 인물만 말하는 사적 장면이 전투 전(pre)·전투 뒤(post)에 실제로 재생되고,
// 떠난 인물(묵철 c15·단심 c16·도겸 x8·연백 x10)은 그 뒤 장면에 나오지 않으며, c13 선택에 맞는 장면만 나온다. 관리자 장면 보기에도 나온다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(700);
const r=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),o={};localStorage.clear();titleHide();CHRON=false;CHAPTER_CARD=false;VN_INTRO=false;
 const seen=()=>document.querySelector('#vn .vn-title').textContent,fin=async()=>{const t=[];while(VN){t.push(seen());VN.i=VN.lines.length-1;vnNext();vnNext();await w(40)}return t};
 // 전체 분량·두 명
 const all=Object.values(DUOS).flat();o.scenes=all.length;o.lines=all.reduce((n,d)=>n+d.lines.length,0);o.base=[...SAGA_Q,...SAGA_X].reduce((n,c)=>n+['pre','post','pov'].reduce((m,k)=>m+(c[k]||[]).length,0),0);
 o.two=all.every(d=>new Set(d.lines.map(l=>l[0]).filter(Boolean)).size===2&&d.lines[0][0]===null);o.chapters=[...SAGA_Q,...SAGA_X].every(c=>(DUOS[c.id]||[]).length>=2);
 // c1 실제 흐름: 전투 전 대화 → (pre 장면) → 전투, 전투 뒤 대화 → post 장면 → 결과 창
 setRoute('qing');newRealm();storyState().intro=true;const c1=sagaCh('c1');startChapter0(c1);await w(100);const t1=await fin();o.c1pre=t1.filter(x=>/둘만의 이야기/.test(x)).length===DUOS.c1.filter(d=>d.when==='pre').length;o.battle=state==='planning';
 sagaBattleDone(true);await w(100);const t2=await fin();o.c1post=t2.filter(x=>/둘만의 이야기/.test(x)).length;o.c1postN=DUOS.c1.filter(d=>d.when==='post').length;o.result=!!document.querySelector('#saga-next');closeModal();
 // 떠난 인물·c13 선택
 const S=R.saga;S.cleared=SAGA_Q.slice(0,15).map(c=>c.id);S.choices.c13='biyeon';o.c15post=duoList(sagaCh('c15'),'post').some(d=>d.lines.some(l=>l[0]==='o_muk'));o.c16=duoList(sagaCh('c16'),'pre').concat(duoList(sagaCh('c16'),'post')).some(d=>d.lines.some(l=>l[0]==='o_muk'));o.cond=duoList(sagaCh('c16'),'post').every(d=>!d.cond||d.cond.c13==='biyeon');o.condN=duoList(sagaCh('c16'),'post').length;
 S.cleared=SAGA_Q.slice(0,14).map(c=>c.id);o.c15pre=duoList(sagaCh('c15'),'pre').some(d=>d.lines.some(l=>l[0]==='o_muk'));
 setRoute('xuan');newRealm();R.saga.cleared=SAGA_X.slice(0,8).map(c=>c.id);o.x9dog=duoList(sagaCh('x9'),'pre').concat(duoList(sagaCh('x9'),'post')).some(d=>d.lines.some(l=>l[0]==='o_dog'));o.x8title=duoTitle(DUOS.x8[0]);
 // 관리자 장면 목록
 o.admin=ADMIN_TOOLS.sceneList('qing',SAGA_Q.find(c=>c.id==='c2')).filter(x=>x[0].startsWith('duo:')).length===DUOS.c2.length;return o});
console.log(JSON.stringify(r));
assert(r.two&&r.chapters,'장마다 2장면 이상·두 명·서술로 시작');assert(r.lines>=r.base*.5,'기존 대사의 50% 이상 '+r.lines+'/'+r.base);
assert(r.c1pre&&r.battle&&r.c1post===r.c1postN&&r.result,'c1 실제 흐름');
assert(!r.c15post&&!r.c16&&r.c15pre&&r.cond&&r.condN>=2&&!r.x9dog,'떠난 인물·선택');assert(/둘만의 이야기/.test(r.x8title));assert(r.admin);
assert.deepEqual(errs,[]);console.log('PASS duo-scenes');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
