const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:600}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto((process.argv[2]||'http://127.0.0.1:8782')+'/?x='+Date.now());await p.waitForFunction(()=>typeof launchChapter==='function');await p.waitForTimeout(400);
const r=await p.evaluate(async()=>{titleHide();startNewRealm('qing',true);rBusy=false;closeModal();document.querySelector('#prologue')?.classList.add('hidden');launchChapter(sagaCh('c7'));await new Promise(r=>setTimeout(r,2500));vnStop&&vnStop();
 const out={};// find ally squad g>=1 and a cover spot
 const g=apAlive().find(g=>g>0&&groups[g].type!=='horse'&&groups[g].type!=='eng');let spot=null;for(let y=600;y<WH-300&&!spot;y+=120)for(let x=300;x<WW-300;x+=120)if(coverNear(x,y)&&walkable(x,y)){spot={x,y};break}
 for(const u of apUnits(g)){u.x=spot.x+(Math.random()-.5)*60;u.y=spot.y+(Math.random()-.5)*60}
 out.keys=ringKeys(g);out.has=out.keys.includes('ambush');
 // damage mult check
 const a=apUnits(g)[0],t=units.find(u=>u.side===1&&u.hp>0&&!u.structure&&u.type!=='gate'&&u.type!=='boss'&&!u.commander);
 const d0=attackDamage(a,t);a.sprungT=time;const d1=attackDamage(a,t);a.sprungT=null;out.mul=d1/d0;
 // fire vs hidden
 for(const u of apUnits(g)){u.ambush=true;u.stealth=true}fires.push({x:spot.x,y:spot.y,r:210,life:15,max:15,gen:9,wind:0,tick:0,spread:9});const h0=apUnits(g).reduce((s,u)=>s+u.hp,0);stratTick(.01);const h1=apUnits(g).reduce((s,u)=>s+u.hp,0);out.burn=h0-h1;out.revealed=apUnits(g).every(u=>!u.ambush);
 out.fireKeys=ringKeys(apAlive().find(g=>heroStrats(groupLeaderId(g)).includes('fire'))??0);
 // enemy fire
 for(const u of apUnits(g)){u.ambush=true}fires=[];ap.round=3;foeFireAt=-99;const F=foeFireUser();const e=units.find(u=>u.side===1&&u.hp>0&&!u.structure&&u.type!=='gate');if(e){e.x=spot.x;e.y=spot.y-500}foeFireRound();out.foeFire=!!F&&fires.length;out.faction=battleCfg.faction;
 return out});console.log(JSON.stringify(r));if(er.length||!r.has||Math.abs(r.mul-2.5)>.01||!(r.burn>0)||!r.revealed||!r.fireKeys.includes('strat-fire')||!r.foeFire){console.error('FAIL',er);process.exit(1)}console.log('PASS ambush button, x2.5 spring, fire burns hidden, enemy fire');await b.close()})()
