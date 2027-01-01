// 귀왕 망자군 병사 동작 그림(요청 14) 연결: 가짜 공격 3장·걷기 4장을 넣어 귀왕 판 적 병사가 그 프레임을 쓰는지, 없으면 지금 그림 그대로인지 확인한다.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:1280,height:720}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{localStorage.clear();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;launchChapter(sagaCh('c2'));await new Promise(r=>setTimeout(r,800));
 const o={tint:tintFaction};const fake=c=>{const v=document.createElement('canvas');v.width=60;v.height=120;v.getContext('2d').fillStyle=c;v.getContext('2d').fillRect(10,10,40,108);v.tag=c;return v};
 const mk=(n,t)=>{const s={};for(const k of['fr','fl','br','bl']){const a=[];for(let i=0;i<n;i++)a.push(fake('#'+t+i+'0'));s[k]={im:a,m:[.5,.95,.05]}}return s};
 const u=units.find(v=>v.side===1&&v.type==='spear'&&!v.commander&&v.hp>0);o.has=!!u;
 const cnt=async pre=>{let n=0;const di=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im){if(im&&im.tag&&im.tag.startsWith(pre))n++;return di.apply(this,arguments)};draw();CanvasRenderingContext2D.prototype.drawImage=di;return n};
 focusPoint(u.x,u.y);u.attackAnim=.3;o.before=await cnt('#');
 ACT.guiatk.set('spear',mk(3,'d'));ACT.guiwalk.set('spear',mk(4,'e'));ACT.man=ACT.man||{};ACT.man.guiwalk={spear:mk(4,'e')};
 o.atk=await cnt('#d');u.attackAnim=0;u.vmT=.3;o.walk=await cnt('#e');u.vback=false;u.vface=1;o.hasWalk=hasWalk(u);
 return o});
console.log(JSON.stringify(r));assert.equal(r.tint,'gui');assert.ok(r.has);assert.equal(r.before,0,'그림 없으면 지금 그대로');assert.ok(r.atk>0,'공격 프레임');assert.ok(r.walk>0,'걷기 프레임');assert.ok(r.hasWalk);assert.deepEqual(errs,[]);console.log('gui-action OK');await b.close()})();
