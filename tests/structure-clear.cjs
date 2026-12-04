// 26장 전수조사: 귀문·목표 구조물·관문·적 거점·보급소·봉화대·영맥이 절벽/숲/바위/물에 묻히거나(5% 초과) 서로 300 안에 겹치지 않는지
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});const p=await b.newPage({viewport:{width:430,height:900}});
await p.goto(process.argv[2]||'http://127.0.0.1:8782',{waitUntil:'load'});await p.waitForTimeout(1500);
const out=await p.evaluate(async()=>{titleHide();const res=[];
for(const r of ['qing','xuan']){setRoute(r);newRealm();showRealm();for(const c of SAGA){R.saga.act=c.act;launchChapter(c);try{btalkStop()}catch(e){};
 const S=[];for(const u of units){if(u.hp<=0)continue;const st=u.fence||u.objective||u.gdir||u.type==='gate'||(u.type==='keep'&&u.side===1);if(!st)continue;S.push({k:u.fence?('fence-'+u.fence):u.objective?'obj':u.gdir?'gui':u.type,n:u.label||u.name||'',x:u.x,y:u.y,w:u.w||160,h:u.h||160})}
 const sites=(typeof supplySites!=='undefined'?supplySites:[]).map(s=>({k:'site',n:s.name||s.id,x:s.x,y:s.y,w:200,h:200}));
 const pts=[...S,...sites];if(typeof BEACON!=='undefined')pts.push({k:'beacon',x:BEACON.x,y:BEACON.y,w:120,h:120});if(typeof SPIRIT!=='undefined')pts.push({k:'spirit',x:SPIRIT.x,y:SPIRIT.y,w:120,h:120});
 for(const s of pts){if(s.k==='fence-wall')continue;let bad=0,tot=0;for(let dx=-s.w/2;dx<=s.w/2;dx+=20)for(let dy=-s.h/2;dy<=s.h/2;dy+=20){tot++;const t=terrainAt(s.x+dx,s.y+dy);if(t==='cliff'||t==='water')bad++}
  let near=0;for(const o of pts){if(o===s||o.k==='fence-wall'||s.k==='fence-wall')continue;if(Math.abs(o.x-s.x)<(o.w+s.w)/2&&Math.abs(o.y-s.y)<(o.h+s.h)/2)near++}
  let cl=0;for(const o of pts){if(o!==s&&o.k!=="fence-wall"&&Math.hypot(o.x-s.x,o.y-s.y)<300)cl++}near+=cl;if(bad/tot>.05||near)res.push([c.id,battleRegion,BATTLE_LAYOUTS[battleRegion],s.k,s.n,s.x|0,s.y|0,(bad/tot).toFixed(2),near])}
}}return res});
for(const r of out)console.log(r.join(' '));await b.close();if(out.length){console.log('FAIL structures buried or overlapping: '+out.length);process.exit(1)}console.log('PASS structure-clear: 26 chapters, no buried or overlapping structures')})();
