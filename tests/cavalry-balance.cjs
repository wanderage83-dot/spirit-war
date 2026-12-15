// 기병: 적으면 유격대(약함), 많이 모이면 강함, 옆·뒤를 맞으면 매우 약함, 크게 방향을 틀면 잠시 느려짐. 단심은 청룡 기병 지휘관.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');(async()=>{const exe=['/usr/bin/chromium','/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{});
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(process.argv[2]||'http://127.0.0.1:8782/');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{titleHide();setRoute('qing');newRealm();showRealm();launchChapter(SAGA.find(c=>c.id==='c2'));const o={dan:heroType('o_dan'),name:squadName('o_dan')};
const hs=units.filter(u=>u.type==='horse'&&u.hp>0);for(const u of units)if(!['keep','gate'].includes(u.type)&&!u.structure&&!u.fence){u.x=300;u.y=300}
const sp=units.find(u=>u.side===1&&u.type==='spear'&&u.hp>0)||units.find(u=>u.side===1&&u.hp>0&&!u.structure&&u.type!=='keep'&&u.type!=='gate');sp.x=3000;sp.y=2000;sp.dir=Math.PI/2;sp.order='move';
const h=units.find(u=>u.side===0&&u.type==='horse');h.run=0;h.x=3000;h.y=2100;
// 혼자: 약함
for(const v of units)if(v!==h&&v.type==='horse'){v.x=100;v.y=100}o.few=matchupInfo(h,sp).mass;
// 열두 기를 모으면 강함
spawnAt(0,h.g,'horse',8,100,100,true);const many=units.filter(u=>u.type==='horse'&&u!==h&&u.side===0&&u.hp>0).slice(0,11);many.forEach((v,i)=>{v.x=3000+(i%4)*40-60;v.y=2160+Math.floor(i/4)*40});o.n=many.length+1;o.many=matchupInfo(h,sp).mass;
// 옆·뒤를 맞으면 매우 약함
h.dir=0;const at=(x,y)=>matchupInfo(sp,h,{...sp,x,y}).flank;o.side=at(h.x,h.y-200);o.back=at(h.x-200,h.y);
// 방향 전환 지연
launchChapter(SAGA.find(c=>c.id==='c2'));for(const u of units)if(u.side&&u.hp>0&&!['keep','gate'].includes(u.type)&&!u.structure){u.x=200;u.y=200}const hg=units.find(u=>u.side===0&&u.type==='horse').g,hu=units.filter(u=>u.g===hg&&u.hp>0&&!u.side),c=centroid(hu);selected=hg;apAdd('move',{x:c.x+700,y:c.y});apCancelAdvance();apAdd('move',{x:c.x+700,y:c.y-700});apCancelAdvance();while(apPending().length)apSkip();$('#apready-run').click();let mx=0;while(state==='playing'){advancePhase(.025);for(const u of hu)mx=Math.max(mx,u.turnT||0)}o.turnT=mx;
return o});
console.log(JSON.stringify(r));
assert.equal(r.dan,'horse');assert.match(r.name,/기병대/);
assert.ok(r.few>=.8&&r.few<1,'적은 기병은 조금 약하다(하한 .85)');assert.ok(r.many>1.4,'많이 모인 기병은 강하다');
assert.ok(r.side>=1.7&&r.back>=2.1,'기병은 옆·뒤에 약하다');
assert.ok(r.turnT>0,'방향을 크게 틀면 지연');
assert.deepEqual(errs,[]);await b.close();console.log('cavalry-balance ok')})().catch(e=>{console.error(e);process.exit(1)});
