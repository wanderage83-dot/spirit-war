// 신병 행군: 소집된 신병(joining)은 합류 턴에도 곧장 본대로 걷고(옛 규칙: 합류 턴 내내 본진에 서 있음), 길목에 적이 있으면 AP와 상관없이 자동으로 싸운다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const assert=require('assert'),{chromium}=require('playwright'),URL=process.argv[2]||'http://127.0.0.1:8783/';(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:800}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.goto(URL);await p.waitForTimeout(1500);
const T=async enemy=>p.evaluate(async(enemy)=>{setRoute('qing');newRealm();showRealm();const c=SAGA.find(c=>c.id==='c2');R.saga.act=c.act;launchChapter(c);hideBattleVoice&&hideBattleVoice();await new Promise(r=>setTimeout(r,300));
 const g=groups.map((_,i)=>i).find(g=>g>0&&apUnits(g).some(isBattleLeader)),us=apUnits(g),L=us.find(isBattleLeader);
 let o=null;for(let d=1500;d>800&&!o;d-=50){const q=nearestCell(KEEP.x,KEEP.y-d);if(Math.hypot(q.x-KEEP.x,q.y-KEEP.y)>700)o=q}const c0=centroid(us);for(const v of us){const q=nearestCell(o.x+(v.x-c0.x),o.y+(v.y-c0.y));v.x=v.rx=q.x;v.y=v.ry=q.y;v.path=null;v.order='hold';v.squadSlot=null}
 for(const v of units)if(v.side&&v.hp>0&&Math.hypot(v.x-o.x,v.y-o.y)<1300){v.hp=0}
 let foe=[];if(enemy){const m={x:KEEP.x+(o.x-KEEP.x)*.4,y:KEEP.y+(o.y-KEEP.y)*.4},q=nearestCell(m.x,m.y);foe=spawnAt(1,9,'spear',6,q.x,q.y,true);for(const v of foe){v.order='hold';v.post={x:v.x,y:v.y};v.speed=0;v.damage=1}}
 const run=(n=12/.025)=>{for(let i=0;i<n*3&&state==='playing';i++)advancePhase(.025)};
 const go=()=>{apCancelAdvance();let gd=0;while(apPending().length&&gd++<20)apSkip();document.querySelector('#apready-run').click()};
 go();run(1/.025);const r0=recipes.find(r=>r.g===g);queue.push({...r0,n:recruitSize(r0),left:0});updateEconomy(.05);const nu=apUnits(g).filter(v=>v.joining);let hits=0;const pa=window.performAttack;window.performAttack=function(u,t,l){if(nu.includes(u))hits++;return pa.apply(this,arguments)};const d0=nu.map(v=>Math.hypot(v.x-L.x,v.y-L.y));const h0=foe.reduce((a,v)=>a+v.hp,0);
 run(9/.025);const d1=nu.map(v=>Math.hypot(v.x-L.x,v.y-L.y));const out={n:nu.length,state,d0:Math.round(d0.reduce((a,b)=>a+b,0)/nu.length),d1:Math.round(d1.reduce((a,b)=>a+b,0)/nu.length),foeDmg:Math.round(h0-foe.reduce((a,v)=>a+Math.max(0,v.hp),0)),orders:[...new Set(nu.map(v=>v.order))].join(','),hits,t:Math.round(ap.elapsed)};
 for(let k=0;k<3&&state==='planning';k++){go();run()}out.d3=Math.round(nu.filter(v=>v.hp>0).reduce((a,v)=>a+Math.hypot(v.x-L.x,v.y-L.y),0)/Math.max(1,nu.filter(v=>v.hp>0).length));out.alive=nu.filter(v=>v.hp>0).length;out.joined=nu.filter(v=>v.hp>0&&!v.joining).length;out.foeLeft=foe.filter(v=>v.hp>0).length;return out},enemy);
const a=await T(false);console.log('march',a);assert(a.n>0&&a.d1<a.d0*.6,'신병이 합류 턴에 본대로 걸어감');
await p.reload();await p.waitForTimeout(1500);const e=await T(true);console.log('blocked',e);assert(e.hits>0,'길목 적과 자동 교전');assert(e.joined>0,'교전 뒤 합류');
assert.deepEqual(errors,[]);await b.close();console.log('recruit-march ok')})().catch(e=>{console.error(e);process.exit(1)});
