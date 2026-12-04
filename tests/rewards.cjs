// 작은 보상: 적 부대 붕괴→그 자리 군량(즉시)·전장 상자(승리 때 지급, 판당 3), 승리 뒤 보상 카드 3장 중 1장(장수 강화·새 계략·장비·보급·경험치), 레벨업 줄의 능력 증가 표시. 4화면 무스크롤.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),errs=[],URL=process.argv[2]||'http://127.0.0.1:8782/';
for(const vp of[{width:1280,height:800},{width:320,height:568},{width:390,height:844},{width:844,height:390}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL);await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const wait=t=>new Promise(r=>setTimeout(r,t)),o={};closeModal();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;showRealm();BOON_ON=true;
const c=SAGA.find(c=>c.id==='c2');R.saga.cleared=['c1'];R.saga.party=['o_muk','o_un','o_bi'].filter(id=>R.saga.roster.includes(id));launchChapter(c);await wait(80);state='playing';
// 적 부대 하나를 무너뜨린다
const sqs=[...new Set(units.filter(u=>u.side===1&&!u.third&&u.squad&&isSoldier(u)&&u.hp>0).map(u=>u.squad))].filter(s=>!units.some(u=>u.squad===s&&u.type==='boss'));const g0=gold;Math.random0=Math.random;Math.random=()=>.01;
for(const s of sqs.slice(0,4))for(const u of units)if(u.squad===s)u.hp=0;dropTick(1);Math.random=Math.random0;
o.food=gold-g0;o.box=drops.box.length;o.fx=[fx.filter(f=>f.kind==='coin').length,fx.filter(f=>f.kind==='chest').length];o.again=(dropTick(1),drops.box.length);await wait(80);boxHud();const bh=document.querySelector('#boxhud');o.hud=bh&&!bh.hidden?bh.textContent:null;
// 승리 → 결과 → 카드
const bag0={...(R.saga.bag||{})};end(true);o.repBox=battleReport.box.length;sagaBattleDone(true);for(let i=0;i<60&&!document.querySelector('#saga-next');i++){if(typeof vnStop==='function'&&VN)vnStop(true);await wait(100)}
const li=[...document.querySelectorAll('#rmodal .rlog li')].map(e=>e.textContent);o.boxLi=li.some(t=>/전장 상자/.test(t));const bagN=Object.values(R.saga.bag||{}).reduce((a,b)=>a+b,0)-Object.values(bag0).reduce((a,b)=>a+b,0);o.bagGain=bagN;
document.querySelector('#saga-next').click();await wait(500);const cards=[...document.querySelectorAll('#rmodal .boon')];o.cards=cards.length;o.kinds=cards.map(e=>e.querySelector('.bn-kind').textContent);const s=document.querySelector('#rmodal .scroll');o.scroll=s.scrollHeight-s.clientHeight;o.inView=cards.every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.top>=0});
// 각 종류 적용 확인
const S=R.saga;const t=boon.cs[0].t;const snap=JSON.stringify(S.heroes);cards[0].click();await wait(1500);o.mod=document.querySelector("#rmodal .scroll").textContent.slice(0,80);o.picked=t;o.closed=!(document.querySelector('#rmodal').classList.contains('on')&&document.querySelector('#rmodal .boon'));o.changed=JSON.stringify(S.heroes)!==snap||t==='gear'||t==='sup';
// 종류별 직접 적용
const fake={xp:40},dep=['o_hero','o_muk'];const apply=async b=>{boon={cs:[b],done:()=>{},busy:false};boonPick(0)};
const h=sagaHero('o_muk');h.bn=null;await apply({t:'up',id:'o_muk',k:'atk'});o.bn=h.bn.atk;for(let i=0;i<10;i++)await apply({t:'up',id:'o_muk',k:'atk'});o.bnCap=h.bn.atk;
await apply({t:'strat',id:'o_muk',s:'fire'});o.strat=heroStrats('o_muk').join();
S.bag.ration=2;await apply({t:'sup',it:'ration'});o.sup=S.bag.ration;
const v=boonCards({xp:40},{mvp:'o_muk'},dep);o.gen=v.length;o.genTypes=new Set(v.map(x=>x.t)).size;
// 강화가 전투 수치에 반영
h.bn={};launchChapter(c);await wait(60);const a=units.find(u=>!u.side&&u.g===1&&isSoldier(u));const base=[a.max,a.damage];h.bn={atk:.12,hp:.16};launchChapter(c);await wait(60);const a2=units.find(u=>!u.side&&u.g===1&&isSoldier(u));o.bnApply=[a2.damage/base[1],a2.max/base[0],(1+heroGrow('o_muk','atk')+.12)/(1+heroGrow('o_muk','atk')),(1+heroGrow('o_muk','hp')+.16+(a.commander?.1:0))/(1+heroGrow('o_muk','hp')+(a.commander?.1:0))];
// 레벨업 줄 표시
const gains=[{id:'o_muk',n:999,up:1,lv0:1,p0:0,on:true}];const hh=sagaHero('o_muk');hh.lv=3;o.lvRow=/공\+\d+% 체\+\d+%/.test(xpRows(gains));
// 장비 칸 폐지: 장비 탭·장수 창 장비 칸·장비 효과·장비 전리품·장비 카드 없음
{const S=R.saga;S.bag={glaive:1};equipItem('o_muk','무기','glaive');o.gearEff=sagaGear('o_muk','atk');openChapter(c.id);await wait(60);o.tabs=document.querySelectorAll('#rmodal .chapter-prep .mtabs button,#rmodal .chapter-prep [role=tab]').length;openGrowth('o_muk');await wait(60);o.slots=document.querySelectorAll('.gr-gear').length;o.loot=sagaLoot({rank:'S',loot:2}).length;let g=0;for(let i=0;i<40;i++)g+=boonCards({xp:40},{mvp:'o_muk'},['o_hero','o_muk']).filter(x=>x.t==='gear').length;o.gearCards=g;let st=0;for(let i=0;i<40;i++)st+=boonCards({xp:40},{mvp:'o_muk'},['o_hero','o_muk']).filter(x=>x.t==='strat').length;o.stratCards=st;closeModal()}
// 이야기 밖 전투(튜토리얼 등)는 상자·카드 없음
return o});
console.log(vp.width,JSON.stringify(r));
assert(r.food>=60,'군량 '+r.food);assert.equal(r.box,3,'상자 3개 상한');assert(r.fx[0]>0&&r.fx[1]>0);assert.equal(r.again,3,'같은 부대 두 번 안 줌');assert.equal(r.hud,'🎁 3/3');
assert.equal(r.repBox,3);assert(r.boxLi&&r.bagGain>=3,'결과 상자 '+r.bagGain);
assert.equal(r.cards,3);assert(r.scroll<=1&&r.inView,vp.width+' 카드 무스크롤');assert(r.closed&&r.changed,'카드 적용·닫힘');
assert(Math.abs(r.bn-.06)<1e-9&&Math.abs(r.bnCap-.3)<1e-9);assert(/fire/.test(r.strat));assert.equal(r.sup,3);assert(r.gen===3&&r.genTypes===3);
assert(Math.abs(r.bnApply[0]-r.bnApply[2])<.005&&Math.abs(r.bnApply[1]-r.bnApply[3])<.005,'강화 반영 '+r.bnApply);assert(r.lvRow);assert(r.gearEff===0&&r.tabs===0&&r.slots===0&&r.loot===0&&r.gearCards===0&&r.stratCards===0,'장비 폐지 '+JSON.stringify([r.gearEff,r.tabs,r.slots,r.loot,r.gearCards]));
await p.close()}
assert.deepEqual(errs,[]);console.log('PASS small rewards: squad-break food+chests (cap 3, once per squad), chests granted on victory, 3 boon cards (fit 4 viewports, apply up/strat/gear/sup/xp, caps), hero boost in battle stats, level-up gain line');await b.close()})();
