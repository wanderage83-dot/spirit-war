// 무너지는 길·짙은 안개: 정해진 판에만, 붕괴 지점은 구조물·출발 위치 밖, 정해진 턴에 길이 막히고 다른 길로는 여전히 본진까지 갈 수 있으며, 다시 하면 원래 길. 안개 판은 가까이 가야 적이 보이고 봉화대가 시야를 넓힌다.
// Requires Playwright and Chromium. Serve the repository and pass its URL.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),base=(process.argv[2]||'http://127.0.0.1:8782').replace(/\/?$/,'/');
const errors=[],p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>errors.push(String(e)));await p.goto(base,{waitUntil:'load'});await p.waitForFunction(()=>typeof launchChapter==='function');
await p.evaluate(()=>{window.requestAnimationFrame=()=>0;CINE_OPEN=false;window.L=id=>{setRoute(id[0]==='x'?'xuan':'qing');const c=SAGA.find(q=>q.id===id);newRealm();showRealm();titleHide();R.saga.act=c.act;launchChapter(c);hideBattleVoice();return c};
 window.reach=(s,e)=>{const G=60,nx=Math.ceil(WW/G),ny=Math.ceil(WH/G),ok=(i,j)=>i>=0&&j>=0&&i<nx&&j<ny&&!['water','cliff'].includes(terrainAt(i*G+30,j*G+30)),st=[Math.floor(s.x/G),Math.floor(s.y/G)],en=[Math.floor(e.x/G),Math.floor(e.y/G)],d=new Int32Array(nx*ny).fill(-1);const fit=([i,j])=>{for(let r=0;r<6;r++)for(let a=-r;a<=r;a++)for(let b2=-r;b2<=r;b2++)if(ok(i+a,j+b2))return[i+a,j+b2];return[i,j]};const S=fit(st),E=fit(en),q=[S[1]*nx+S[0]];d[q[0]]=0;for(let h=0;h<q.length;h++){const k=q[h],i=k%nx,j=(k-i)/nx;if(i===E[0]&&j===E[1])return d[k];for(const[a,b2]of[[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+a,nj=j+b2;if(ni<0||nj<0||ni>=nx||nj>=ny)continue;const nk=nj*nx+ni;if(d[nk]<0&&ok(ni,nj)){d[nk]=d[k]+1;q.push(nk)}}}return -1}});
// 어느 판에 무엇이 있나: 둑·붕괴·안개가 한 판에 겹치지 않는다
const map=await p.evaluate(()=>({falls:Object.keys(FALLS),mists:MISTS,dams:Object.keys(DAM_STAGES)}));
for(const id of map.falls){assert.ok(!map.mists.includes(id)&&!map.dams.includes(id),id+' 겹침')}for(const id of map.mists)assert.ok(!map.dams.includes(id),id+' 겹침');
for(const id of map.falls){const r=await p.evaluate(id=>{const c=L(id),f=fallPlan,o={id,plan:!!f,when:f&&f.when,turn:f&&f.t};
  o.structNear=units.filter(u=>u.hp>0&&(u.type==='gate'||u.type==='keep'||u.type==='cart')&&Math.hypot(u.x-f.x,u.y-f.y)<f.R+120).map(u=>u.label||u.type);
  o.siteNear=[...(typeof supplySites==='function'?supplySites():[]),BEACON,SPIRIT].filter(s=>s&&Math.hypot(s.x-f.x,s.y-f.y)<f.R+120).length;
  o.allyIn=units.filter(u=>!u.side&&u.hp>0&&Math.hypot(u.x-f.x,u.y-f.y)<f.R+40).length;
  const from=battleRoutes().C[0],k=baseMain();o.d0=reach(from,{x:k.x,y:k.y-300});o.cliff0=terrainAt(f.x,f.y);o.brief=missionHTML().includes(f.name);
  time=f.when-AP_TURN+.1;fallTick();o.warned=f.warned&&!fallZ;
  const v=units.find(u=>!u.side&&isSoldier(u)&&u.hp>0);v.x=f.x+20;v.y=f.y;const hp0=v.hp;
  time=f.when+.01;fallTick();o.done=f.done&&!!fallZ;o.cliff=terrainAt(f.x,f.y);o.walk=walkable(f.x,f.y);o.moved=Math.hypot(v.x-f.x,v.y-f.y)>f.R*.5||v.hp<=0;o.hurt=v.hp<hp0;o.walkV=v.hp<=0||walkable(v.x,v.y);
  o.d1=reach(from,{x:k.x,y:k.y-300});o.label=missionHTML().includes('무너짐');try{draw()}catch(e){o.drawErr=String(e)}
  L(id);o.again=fallZ===null&&terrainAt(f.x,f.y)!=='cliff'&&walkable(f.x,f.y)&&!fallPlan.done;return o},id);
  console.log(JSON.stringify(r));
  assert.ok(r.plan&&r.turn===3,id+' 계획');assert.deepEqual(r.structNear,[],id+' 구조물과 겹침');assert.equal(r.siteNear,0,id+' 보급소·봉화·영맥과 겹침');assert.equal(r.allyIn,0,id+' 아군 출발 위치');
  assert.ok(r.cliff0!=='cliff'&&r.d0>0,id+' 처음엔 길');assert.ok(r.brief,id+' 임무 창');assert.ok(r.warned,id+' 한 턴 전 경고');assert.ok(r.done&&r.cliff==='cliff'&&!r.walk,id+' 붕괴');
  assert.ok(r.moved&&r.hurt&&r.walkV,id+' 휘말린 병사 피해·밀려남');assert.ok(r.d1>0,id+' 다른 길로 본진까지 갈 수 있음 '+r.d1);assert.ok(r.label,id+' 임무 창 무너짐');assert.ok(!r.drawErr,r.drawErr);assert.ok(r.again,id+' 다시 하면 원래 길')}
// 붕괴 없는 판
assert.equal(await p.evaluate(()=>{L('c5');return fallPlan===null&&!mistOn}),true,'c5 기믹 없음');
// 안개
for(const id of map.mists){const r=await p.evaluate(id=>{const c=L(id),o={id,mist:mistOn,fog:weather==='fog'};visAt=0;computeVision();o.ghosts=[...ghosts.values()].filter(g=>!g.hint).length;
  const a=units.find(u=>!u.side&&isSoldier(u)&&u.hp>0),e=units.find(u=>u.side&&isSoldier(u)&&u.hp>0&&!u.sleep&&u.type!=='boss');for(const u of units)if(u!==a&&u!==e&&u.hp>0&&!u.structure&&u.type!=='keep'&&u.type!=='gate'){u.x=-9999;u.y=-9999}
  const put=(d)=>{beacon=0;a.x=e.x+0;a.y=e.y+d;a.dir=-Math.PI/2;e.revT=0;visAt=0;computeVision()};
  const tryAt=d=>{let best=null;for(const dx of [0])for(const yy of [1]){a.x=e.x;a.y=e.y+d;if(!walkable(a.x,a.y)||coverAt(e.x,e.y))continue}};
  e.x=WW/2;e.y=WH/2;let n=0;while((coverAt(e.x,e.y)||!walkable(e.x,e.y))&&n++<200){e.x+=97;if(e.x>WW-300){e.x=300;e.y+=131}}
  put(400);o.near=e.seen;put(640);o.far=e.seen;beacon=1;visAt=0;computeVision();o.beacon=e.seen;beacon=0;e.revT=time+2;visAt=0;computeVision();o.shot=e.seen;e.revT=0;
  mistT=null;try{draw();o.drew=!!mistT}catch(x){o.err=String(x)}o.text=missionHTML().includes('짙은 안개');return o},id);
  console.log(JSON.stringify(r));assert.ok(r.mist&&r.fog,id+' 안개');assert.equal(r.ghosts,0,id+' 처음엔 흔적 없음');assert.ok(r.near&&!r.far,id+' 가까이 가야 보임');assert.ok(r.beacon,id+' 봉화대 시야');assert.ok(r.shot,id+' 공격하면 드러남');assert.ok(r.drew&&!r.err,id+' 그리기 '+r.err);assert.ok(r.text,id+' 임무 창')}
// 안개 없는 판은 멀리 있는 적도 보인다
assert.equal(await p.evaluate(()=>{L('c5');const a=units.find(u=>!u.side&&isSoldier(u)),e=units.find(u=>u.side&&isSoldier(u)&&!u.sleep&&u.type!=='boss');a.x=e.x;a.y=e.y+900;visAt=0;computeVision();return e.seen||coverAt(e.x,e.y)}),true,'평소엔 보임');
assert.deepEqual(errors,[]);console.log('fall-mist ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
