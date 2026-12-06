// 시가전(성 안 거리): c10·x7만 거리 지형, 집은 통행·사격을 막고 골목은 엄폐, 적 진군로와 목표·보급소가 본진까지 이어지는지, 다른 판은 원래 지형인지
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});const bad=[];
for(const [w,h] of [[390,844],[844,390],[1280,800]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto(process.argv[2]||'http://127.0.0.1:8782',{waitUntil:'load'});await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{titleHide();const out=[];const go=(route,id)=>{setRoute(route);newRealm();showRealm();const c=sagaCh(id);R.saga.act=c.act;launchChapter(c);try{btalkStop()}catch(e){}};
 for(const [route,id] of [['qing','c10'],['xuan','x7']]){go(route,id);
  if(battleLayout()!=='street')out.push(id+' layout '+battleLayout());
  if(battleSetting()!=='city')out.push(id+' setting');
  const S=MAP_SCALE;let bld=null,alley=null;for(let y=700;y<1790&&!(bld&&alley);y+=10)for(let x=500;x<1900;x+=10){const t=terrainAt(x*S,y*S);if(!bld&&t==='cliff')bld=[x*S,y*S];if(!alley&&t==='bamboo')alley=[x*S,y*S]}
  if(!bld||!alley){out.push(id+' no building/alley');continue}
  if(walkable(bld[0],bld[1]))out.push(id+' building walkable');if(!walkable(alley[0],alley[1]))out.push(id+' alley blocked');
  if(!coverAt(alley[0],alley[1]))out.push(id+' alley no cover');
  // 집을 사이에 둔 사격 차단: 대로 x1200(논리)와 x430 사이, 같은 높이
  const yy=1100*S;if(attackSight({x:1200*S,y:yy},{x:430*S,y:yy}))out.push(id+' sight through buildings');
  if(!attackSight({x:1200*S,y:760*S},{x:1200*S,y:1700*S}))out.push(id+' avenue sight blocked');
  // 적 진군로→본진 경로
  const rt=battleRoutes();for(const k of Object.keys(rt)){const a=rt[k][0];const z=KEEP;if(!findPath(a.x,a.y,z.x,z.y-300).length)out.push(id+' route '+k+' no path')}
  for(const u of units)if(u.side===1&&u.hp>0&&!['keep','gate'].includes(u.type)&&!u.fence&&!walkable(u.x,u.y)&&!walkable(u.x+20,u.y))out.push(id+' enemy stuck '+u.type+' '+Math.round(u.x)+','+Math.round(u.y));
  for(const u of units)if(u.objective&&u.hp>0){let n=0,t=0;for(let dx=-60;dx<=60;dx+=20)for(let dy=-60;dy<=60;dy+=20){t++;if(['cliff','water'].includes(terrainAt(u.x+dx,u.y+dy)))n++}if(n/t>.05)out.push(id+' objective buried '+u.label)}
  for(const q of supplySites){if(!findPath(q.x,q.y,KEEP.x,KEEP.y-300).length)out.push(id+' site '+q.id+' no path')}
  // 실제 3턴 진행
  for(let i=0;i<3;i++){apReadyClose();resumeCombat(true);for(let t=0;t<AP_TURN*1.05;t+=1/30)advancePhase(1/30);}
  if(state==='over'||state==='ending')out.push(id+' ended early '+state);
 }
 // 다른 청룡성 판은 원래 지형
 go('qing','c1');if(battleLayout()==='street')out.push('c1 street');for(const id of ['c5','c13']){go('qing',id);if(battleLayout()==='street')out.push(id+' street')}
 return out});
 bad.push(...r.map(x=>w+'x'+h+' '+x),...errs);await p.close()}
await b.close();if(bad.length){console.log('FAIL',bad.slice(0,30));process.exit(1)}console.log('PASS street-battle')})();
