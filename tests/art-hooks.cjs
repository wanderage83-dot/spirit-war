// 그린 아이콘(요청 15)·손그림 효과(요청 16) 연결과 지형 경계(SOFT_EDGE) 검사. 가짜 그림을 route로 끼워 넣는다.
const assert=require('assert'),{chromium}=require('playwright');const URL=process.argv[2]||'http://127.0.0.1:8782/';
(async()=>{const b=await chromium.launch();const errors=[];
// 1) 그림이 없으면 지금 그대로
let p=await b.newPage();p.on('pageerror',e=>errors.push(e.message));await p.route('**/icons/manifest.json',r=>r.fulfill({contentType:'application/json',body:'[]'}));await p.route('**/fx/paint/manifest.json',r=>r.fulfill({contentType:'application/json',body:'{}'}));await p.goto(URL);await p.waitForTimeout(1500);
let r=await p.evaluate(()=>({n:document.querySelectorAll('sw-i').length,ico:Object.keys(ICO_BY).length,paint:Object.keys(PFX_PAINT).length}));assert.deepEqual(r,{n:0,ico:0,paint:0},JSON.stringify(r));await p.close();
// 2) 가짜 아이콘·효과
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAGUlEQVR4nGP4z8DwnxLMMGrAqAGjBgwXAwAwxP4QHCfkAAAAAElFTkSuQmCC','base64');
p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errors.push(e.message));
await p.route('**/icons/manifest.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify(['food','mission','attack','crown'])}));
await p.route('**/icons/*.webp',r=>r.fulfill({contentType:'image/png',body:png}));
await p.route('**/fx/paint/manifest.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({hit:{w:8,h:8,n:1,c:1,px:4,py:6,fps:24}})}));
await p.route('**/fx/paint/*.webp',r=>r.fulfill({contentType:'image/png',body:png}));
await p.goto(URL);await p.waitForTimeout(1800);
r=await p.evaluate(async()=>{startNewRealm('qing',true);await new Promise(r=>setTimeout(r,300));launchChapter(SAGA.find(c=>c.id==='c1'));await new Promise(r=>setTimeout(r,1500));const d=document.createElement('div');d.id='icotest';d.textContent='🌾 군량 ⚔ 공격 🔥 불';document.body.appendChild(d);await new Promise(r=>setTimeout(r,80));const imgs=[...d.querySelectorAll('sw-i')].map(i=>i.textContent),txt=(()=>{const c=d.cloneNode(true);c.querySelectorAll('sw-i').forEach(x=>x.remove());return c.textContent})();d.textContent='📜 다시';await new Promise(r=>setTimeout(r,80));const again=d.querySelectorAll('sw-i').length;
 // 전장 목표 표식: 그린 아이콘이면 drawImage
 let di=0;const o=ctx.drawImage;ctx.drawImage=function(im,...a){if(im===ICO_IMG.crown)di++;return o.call(this,im,...a)};const ok=drawIco('👑',0,0,40);ctx.drawImage=o;
 return {imgs,txt,again,ok,di,paint:!!PFX.hit.paint,img:pfxImg.hit===undefined?0:pfxImg.hit.src.includes('fx/paint/')}});
assert.deepEqual(r.imgs,['🌾','⚔'],JSON.stringify(r));assert.ok(r.txt.includes('🔥 불'),'그림 없는 이모지는 그대로');assert.equal(r.again,1,'글자를 바꿔도 다시 바뀜');assert.ok(r.ok&&r.di===1,'전장 아이콘');assert.ok(r.paint&&r.img,'손그림 효과 시트');
// 3) 지형 경계: 숲·들판 부드러운 칠, 켜고 끈 판정 동일
r=await p.evaluate(async()=>{const calls={soft:0,dec:0};const sf=softFill,gd=groundDecals;softFill=function(...a){calls.soft++;return sf.apply(this,a)};groundDecals=function(...a){calls.dec++;return gd.apply(this,a)};SOFT_EDGE=true;background();const g1=blockGrid.slice(0,400).join(',');SOFT_EDGE=false;background();const g2=blockGrid.slice(0,400).join(',');SOFT_EDGE=true;softFill=sf;groundDecals=gd;return{calls,same:g1===g2}});
assert.ok(r.calls.soft>=1&&r.calls.dec===1&&r.same,JSON.stringify(r));
// 4) 기존 메뉴 규칙(#letterbox i 검은 띠, .trainrow span 블록)이 아이콘에 걸리지 않음
r=await p.evaluate(async()=>{const lb=document.getElementById('letterbox')||document.body;const d=document.createElement('div');d.className='lb-cap';d.textContent='⚔ 적장 등장';lb.appendChild(d);lb.classList.add('on');await new Promise(r=>setTimeout(r,80));const e=d.querySelector('sw-e'),i=d.querySelector('sw-i'),cs=getComputedStyle(e),ci=getComputedStyle(i);const o={pos:cs.position,bg:cs.backgroundColor,iw:Math.round(i.getBoundingClientRect().width),idisp:ci.display};lb.classList.remove('on');d.remove();return o});
assert.ok(r.pos!=='absolute'&&/rgba\(0, 0, 0, 0\)|transparent/.test(r.bg)&&r.iw<40&&r.idisp==='inline-block',JSON.stringify(r));
assert.deepEqual(errors,[]);console.log('PASS art hooks: 메뉴 규칙 안 걸림, 아이콘 교체·되돌림, 전장 아이콘, 손그림 효과, 부드러운 지형 경계');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
