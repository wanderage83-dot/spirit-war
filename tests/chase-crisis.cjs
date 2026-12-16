// 추격·위기 사건(CHASE): 정해진 턴에 추격대·포위·악당이 나타나 군주를 노리고, 전장 대화가 붙고, 악당은 물러난다.
const {chromium}=require('playwright');const URL=process.argv[2]||'http://127.0.0.1:8782/';
const fail=m=>{console.log('FAIL',m);process.exitCode=1};
(async()=>{const b=await chromium.launch();
for(const vp of[{width:390,height:844},{width:844,height:390}]){
const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForFunction(()=>typeof launchChapter==='function');
await p.evaluate(()=>{titleHide();startNewRealm('qing',true)});await p.waitForTimeout(500);
const ids=await p.evaluate(()=>Object.keys(CHASE));
for(const id of ids){const r=await p.evaluate(id=>{const xuan=id[0]==='x';setRoute(xuan?'xuan':'qing');
 // 이 판에 필요한 장수를 편성
 const c=SAGA.find(c=>c.id===id);launchChapter(c);try{closeModal()}catch(e){}
 const e=CHASE[id][0];shotEnd&&shotEnd(true);btalkStop();ap.round=e.t;state='planning';
 const n0=units.filter(u=>u.chase).length;alertAt=-99;chaseRound();shotEnd();const us=units.filter(u=>u.chase&&u.hp>0),h=chaseLord();
 const K=baseMain(),kd=K?Math.min(...us.map(u=>Math.hypot(u.x-K.x,u.y-K.y))):1e9;const foc=us.filter(u=>u.focus===h).length,bt=!!document.querySelector('#btalk:not([hidden])')||(typeof btalkOn==='function'&&btalkOn());
 const near=e.k==='cut'?Math.min(...us.map(u=>Math.hypot(u.x-h.x,u.y-h.y))):0;
 let v=null;if(e.k==='villain'){const L=units.find(u=>u.commander===e.cmd&&u.side);v={has:!!L,ok:btalkOk(e.cmd),same:chaseS.v&&chaseS.v.u===L};btalkStop();L.hp=L.max*.38;chaseS.t=0;chaseTick(.5);v.hp=L.hp/L.max;v.off=chaseS.v.off;v.fled=L.hp===0&&L.fled&&chaseS.v.off===1;v.talk=btalkOn()}
 btalkStop();shotEnd&&shotEnd(true);state='playing';for(let i=0;i<60;i++)update(.05);
 return{kd:Math.round(kd),n0,n:us.length,foc,bt,near,v,again:(chaseRound(),units.filter(u=>u.chase).length)}},id);
 if(r.n0||!r.n||r.foc<r.n*.9||!r.bt)fail(id+' '+JSON.stringify(r));if(r.kd<850)fail(id+' 본진 안에서 나타남 '+r.kd);if(r.near>900)fail(id+' 포위가 멀다 '+r.near);
 if(r.v&&!(r.v.has&&r.v.ok&&r.v.fled&&r.v.talk))fail(id+' 악당 '+JSON.stringify(r.v));
 console.log(vp.width,id,JSON.stringify(r))}
if(errs.length)fail(errs.join(' | '));await p.close()}
await b.close();if(!process.exitCode)console.log('PASS chase-crisis')})();
