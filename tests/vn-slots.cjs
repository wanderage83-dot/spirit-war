// 대화 무대: 무대에 남는 인물은 줄이 바뀌어도 제자리(3인→2인으로 줄 때만 예외), 새 그림은 불러지기 전 숨김
const{chromium}=require('playwright'),assert=require('node:assert/strict');(async()=>{const b=await chromium.launch(),URL=process.argv[2]||'http://127.0.0.1:8782/',p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL);await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{VN_INTRO=false;const bad=[],sc=[];let moves=0;
for(const S of[SAGA_Q,SAGA_X])for(const c of S)for(const k of['pov','pre','post'])if(Array.isArray(c[k])&&c[k].length)sc.push([c.id+'.'+k,c[k]]);
for(const id in DUOS)DUOS[id].forEach((d,n)=>sc.push([id+'.duo'+n,d.lines]));
for(const[name,lines]of sc){vnPlay(lines,{});let prev=null;for(let i=0;i<lines.length;i++){VN.i=i;vnShow();if($('#vn').classList.contains('novel'))continue;const sl=[...document.querySelectorAll('#vn .vn-stage .vn-p')].map(im=>im.hidden?'-':im.dataset.actor);if(prev)sl.forEach((x,s)=>{const q=prev.indexOf(x);if(x!=='-'&&q>=0&&q!==s){moves++;if(!(prev.length===3&&sl.length===2&&q===2))bad.push([name,prev.join('|'),sl.join('|')])}});prev=sl}}
vnStop();
// 아직 안 불러진 그림은 숨겨 두었다가 불러지면 보인다
vnPlay([['o_hero','가'],['o_un','나']],{});const im=document.querySelector('#vn .vn-r');const hid=im.classList.contains('vn-load')||im.complete;vnStop();
return{n:sc.length,moves,bad,hid}});
await p.waitForTimeout(800);const shown=await p.evaluate(()=>!document.querySelector('#vn .vn-p.vn-load'));
console.log(JSON.stringify({n:r.n,moves:r.moves,bad:r.bad.slice(0,5)}));assert(r.n>100);assert.deepEqual(r.bad,[]);assert(r.hid);assert(shown);assert.deepEqual(errs,[]);console.log('PASS stage actors keep their slot; new art hidden until loaded');await b.close()})();
