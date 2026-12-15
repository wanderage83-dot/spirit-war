// 레벨 각성(Lv5·10·15: 필살기 위력·재사용·사기 소모·부대 능력)과 인연 단계(함께 이긴 짝의 점수 → 곁에서 싸우면 공격+·받는 피해−, 2·3단계 둘만의 이야기). 결과 뒤 성장 카드·장수 창 4화면 무스크롤.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),errs=[],URL=process.argv[2]||'http://127.0.0.1:8782/';
for(const vp of[{width:1280,height:800},{width:320,height:568},{width:390,height:844},{width:844,height:390}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL);await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t)),o={};closeModal();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;showRealm();GROW_EV=true;BOON_ON=false;
const S=R.saga,c=SAGA.find(c=>c.id==='c2');S.cleared=['c1'];S.party=['o_un','o_dan','o_muk'];
// 각성 단계
const h=sagaHero('o_un');h.lv=4;o.t4=awTier('o_un');h.lv=5;o.t5=awTier('o_un');h.lv=15;o.t15=awTier('o_un');
// 전투 수치: 3단계 공격·체력 +10%, 2단계 재사용 0.8·사기 소모 20, 필살기 위력
h.lv=9;launchChapter(c);await wait(60);const g=groups.findIndex(x=>x.leader==='o_un');const a=units.find(u=>!u.side&&u.g===g&&isSoldier(u));const base=[a.damage,a.max];const cd9=skillCd('o_un');const u9=awUlt('o_un');
h.lv=15;launchChapter(c);await wait(60);const a2=units.find(u=>!u.side&&u.g===g&&isSoldier(u));o.atk=a2.damage/base[0]/((1+heroGrow('o_un','atk')+.1)/(1+heroGrow('o_un','atk',9)));o.hp=a2.max/base[1];o.cd=skillCd('o_un')/cd9*(1-heroGrow('o_un','cd',9))/(1-heroGrow('o_un','cd'));o.cost=ultCost('o_un');o.ult=[u9,awUlt('o_un')];
// 인연: 점수 5 = 2단계(신뢰), 두 장수가 가까우면 공격·받는 피해
S.bond={'o_un|o_dan':5};launchChapter(c);await wait(60);state='playing';const gu=groups.findIndex(x=>x.leader==='o_un'),gd=groups.findIndex(x=>x.leader==='o_dan');const lu=bondLead(gu),ld=bondLead(gd);const us=units.filter(u=>!u.side&&u.g===gu);us.forEach(u=>{u.x=lu.x;u.y=lu.y});ld.x=lu.x+200;ld.y=lu.y;bondAt=0;bondTick(.5);o.bondAtk=bfv(lu,'atk');o.bondDef=bfv(ld,'def');o.fxBond=fx.some(f=>/인연 신뢰/.test(f.label||''));ld.x=lu.x+2000;bondAt=0;bondTick(.5);o.far=bfv(lu,'atk');
// 승리: 각성 카드 + 인연 단계 오름(5→6 아님, 점수 7 → 9 = 3단계) + 이야기
S.bond={'o_un|o_dan':7};bondUse={'o_un|o_dan':20};h.lv=9;h.xp=xpNeed(9)-1;end(true);sagaBattleDone(true);for(let i=0;i<60&&!document.querySelector('#saga-next');i++){if(VN)vnStop(true);await wait(100)}
o.lvup=/각성!/.test(document.querySelector('#rmodal').textContent);o.pts=S.bond['o_un|o_dan'];
document.querySelector('#saga-next').click();await wait(900);const cards=[...document.querySelectorAll('#rmodal .awc')];o.cards=cards.map(e=>e.querySelector('b').textContent);const sc=document.querySelector('#rmodal .scroll');o.scroll=sc.scrollHeight-sc.clientHeight;const btn=document.querySelector('#grow-next');o.inView=[...cards,btn].every(e=>{const q=e.getBoundingClientRect();return q.left>=0&&q.right<=innerWidth+1&&q.bottom<=innerHeight+1&&q.top>=0});
btn.click();await wait(500);o.vn=VN&&VN.o&&VN.o.title;o.vnLine=VN&&VN.lines&&VN.lines.length;if(VN)vnStop(true);await wait(300);
// 장수 창: 각성 칸·인연 칸, 무스크롤
openGrowth('o_un');await wait(100);o.aw=[...document.querySelectorAll('.gr-aw span')].map(e=>e.className);o.awNext=document.querySelector('.gr-aw em').textContent;o.bond=document.querySelector('.gr-bond')?.textContent;const s2=document.querySelector('#rmodal .scroll');o.gScroll=s2.scrollHeight-s2.clientHeight;
openGrowth('o_hero');await wait(60);o.lordAw=[...document.querySelectorAll('.gr-aw span')].map(e=>e.textContent).join();closeModal();
// 대사 규칙: 60자, 따옴표 없음
o.lines=Object.values(BOND_TALK).flat(2).every(l=>l[1].length<=60&&!/["'—]/.test(l[1]));o.pairs=bondPairs().map(bondKey);
return o});
console.log(vp.width,JSON.stringify(r));
assert.deepEqual([r.t4,r.t5,r.t15],[0,1,3]);assert(Math.abs(r.atk-1)<.01,'3단계 공격 '+r.atk);assert(r.hp>1.05,'체력 '+r.hp);assert(Math.abs(r.cd-.8)<.01,'재사용 '+r.cd);assert.equal(r.cost,20);assert.deepEqual(r.ult.map(x=>+x.toFixed(2)),[1.25,1.45]);
assert(Math.abs(r.bondAtk-1.08)<1e-6&&Math.abs(r.bondDef-.92)<1e-6&&r.fxBond&&r.far===1,'인연 '+[r.bondAtk,r.bondDef,r.far]);
assert(r.lvup,'결과 줄 각성');assert.equal(r.pts,9);assert(r.cards.includes('같은 곳에 한 번 더')&&r.cards.includes('인연 생사지교'),'카드 '+r.cards);assert(r.scroll<=1&&r.inView,'성장 카드 무스크롤');assert(/생사지교/.test(r.vn||'')&&r.vnLine>=4,'인연 이야기 '+r.vn);
assert.deepEqual(r.aw,['on','on','']);assert(/Lv15까지 5레벨/.test(r.awNext));assert(/단심/.test(r.bond)&&/생사지교/.test(r.bond));assert(r.gScroll<=1,'장수 창 무스크롤 '+r.gScroll);assert(/청룡의 눈/.test(r.lordAw));assert(r.lines);assert(r.pairs.includes('o_hero|o_bi')&&!r.pairs.includes('o_hero|o_seol'));
await p.close()}
assert.deepEqual(errs,[]);console.log('PASS awakening tiers (Lv5/10/15 ult power, cd, morale cost, squad stats), bond stages (near bonus, win points, stage-up card and scene), growth window, 4 viewports no scroll');await b.close()})();
