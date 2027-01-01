// 동작 그림(요청 13) 연결: 병사 공격 3장·장수 걷기 4장·장수 공격 3장. 가짜 캔버스 프레임을 넣어 고르는 순서와 실제 그리기를 확인한다. 목록이 비어 있으면 지금 그대로.
const{chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const exe=['/opt/pw-browsers/chromium'].find(p=>fs.existsSync(p)),b=await chromium.launch(exe?{executablePath:exe}:{}),url=process.argv[2]||'http://127.0.0.1:8782';
const p=await b.newPage({viewport:{width:1280,height:720}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(url);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{localStorage.clear();titleHide();CHRON=false;setRoute('qing');newRealm();storyState().intro=true;launchChapter(sagaCh('c2'));
 const o={empty:ACT.soldier.size+ACT.walk.size+ACT.atk.size};
 const fake=(c,w=60,h=120)=>{const v=document.createElement('canvas');v.width=w;v.height=h;const x=v.getContext('2d');x.fillStyle=c;x.fillRect(10,10,w-20,h-12);v.foot=.5;v.tag=c;return v};
 const mk=(n,tag)=>{const t={};for(const k of['fr','fl','br','bl']){const s=[];for(let i=0;i<n;i++)s.push(fake('#'+tag+i+'0'));t[k]={im:s,m:[.5,.95,.05]}}return t};
 ACT.soldier.set('shield',mk(3,'a'));
 const u=units.find(v=>v.side===0&&v.type==='shield'&&!v.commander);animUnit=u;u.vface=1;u.vback=false;
 o.idle=atkFrameOf('shield',0);
 const seq=[];for(const a of[.67,.45,.2,.01]){u.attackAnim=a;const f=atkFrameOf('shield',0);seq.push(f&&(f.im.tag||'x'))}o.seq=seq;
 // 실제 그리기에서 그 프레임이 쓰이는지
 u.attackAnim=.3;let used=0;const di=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im){if(im&&im.tag&&im.tag.startsWith('#a'))used++;return di.apply(this,arguments)};animUnit=null;draw();CanvasRenderingContext2D.prototype.drawImage=di;o.drawn=used;
 u.attackAnim=0;
 // 장수
 const h=units.find(v=>v.side===0&&v.commander&&illustArt.has(artName(leaderSrc(v)||'')));o.hasLeader=!!h;
 if(h){const n=artName(leaderSrc(h));ACT.walk.set(n,mk(4,'b'));ACT.atk.set(n,mk(3,'c'));animUnit=h;h.vface=1;h.vback=false;h.attackAnim=0;h.vmT=0;o.lStill=illustOf(leaderSrc(h)).fr?1:0;
  h.vmT=.3;const ws=[];for(const st of[0,.5,1,1.5])ws.push((h.stp=st,illustOf(leaderSrc(h)).im.tag));o.walk=ws;o.hasWalk=hasWalk(h);
  h.attackAnim=.1;o.atk=illustOf(leaderSrc(h)).im.tag;let lu=0;const d2=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im){if(im&&im.tag==='#c20')lu++;return d2.apply(this,arguments)};draw();CanvasRenderingContext2D.prototype.drawImage=d2;o.lDrawn=lu;h.attackAnim=0;h.vmT=0;animUnit=null}
 return o});
console.log(JSON.stringify(r));assert.deepEqual(errs,[]);
assert.equal(r.empty,0,'처음엔 동작 그림 없음');assert.equal(r.idle,null,'공격 아닐 땐 없음');
assert.deepEqual(r.seq,['#a00','#a10','#a20','#a20'],'공격 세 장 순서');assert.ok(r.drawn>0,'전장에 공격 프레임을 그림');
assert.ok(r.hasLeader);assert.equal(r.lStill,0);assert.deepEqual(r.walk,['#b00','#b10','#b20','#b30'],'장수 걷기 네 장');assert.ok(r.hasWalk);assert.equal(r.atk,'#c20','장수 공격이 걷기보다 먼저');assert.ok(r.lDrawn>0,'장수 공격 프레임을 그림');
await b.close();console.log('action-frames OK')})().catch(e=>{console.error(e);process.exit(1)});
