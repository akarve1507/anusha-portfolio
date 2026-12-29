// The opening of Home in Silk: her full name alone, then the words part and she appears between them.
// The photo stays at its own size and never passes behind a moving word. Clicking the logo or Home plays it again.
let endFilm=null;
function film(){if(endFilm)endFilm();const h=SEC[0].querySelector('.h-cover'),B=document.body;if(CALM||!h){B.classList.remove('pre');return}
 h.classList.add('film');const im=h.querySelector('img'),n1=h.querySelector('.n1'),n2=h.querySelector('.n2'),rest=[...h.querySelectorAll('.foot>*,.side'),document.querySelector('header')],A=[],timers=[];let live=1;
 endFilm=()=>{live=0;A.forEach(a=>a.cancel());timers.forEach(clearTimeout);endFilm=null};const end=endFilm;
 const go=(e,k,o={})=>A.push(e.animate(k,{duration:900,fill:'backwards',easing:'cubic-bezier(.12,.85,.15,1)',...o})),later=(f,t)=>timers.push(setTimeout(()=>{if(live)f()},t));
 for(const e of[...rest,im])go(e,[{opacity:0},{opacity:0}],{duration:9000}); // held back until the opening starts
 const run=()=>{if(!live)return;A.splice(0).forEach(a=>a.cancel());B.classList.remove('pre');
  const W=innerWidth,H=innerHeight,mid=(e,dy)=>{const r=e.getBoundingClientRect();return`translate(${W/2-(r.left+r.width/2)}px,${H/2+dy*r.height-(r.top+r.height/2)}px)`},a=mid(n1,-.40),b=mid(n2,.40),D=2300,at=t=>t/D;
  [[n1,120],[n2,340]].forEach(([e,t])=>go(e.firstElementChild,[{transform:'translateY(118%)'},{transform:'none'}],{duration:850,delay:t}));
  for(const[e,k]of[[n1,a],[n2,b]])go(e,[{transform:k,offset:0},{transform:k,offset:at(1350),easing:'cubic-bezier(.75,0,.12,1)'},{transform:'none',offset:at(2200)},{transform:'none',offset:1}],{duration:D,easing:'linear'});
  go(im,[{transform:'translateY(6vh)'},{transform:'none'}],{duration:950,delay:1900});go(im,[{opacity:0},{opacity:1}],{duration:170,delay:1900,easing:'linear'}); // solid almost at once: the letters must not show through her face
  rest.forEach((e,i)=>go(e,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:650,delay:2350+(e.tagName==='HEADER'?0:i*70)}));
  later(()=>{puff=1},1500);later(()=>replay(document.querySelector('header .logo')),2050);later(end,3900)};
 Promise.race([Promise.all([im.decode().catch(()=>0),document.fonts.ready]),new Promise(f=>setTimeout(f,2500))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(run)))}
onGo.push(a=>{if(a&&endFilm)endFilm()});document.querySelectorAll('header [data-go="0"]').forEach(b=>b.addEventListener('click',()=>{if(page===0)film()},true));
