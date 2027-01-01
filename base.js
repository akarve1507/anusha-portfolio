// CALM: the still version. Used when the visitor turned motion off, saves data or is on a very slow connection, when the
// device cannot draw the silk, and later (in paint) when it turns out too slow. ?static and ?moving force it either way.
const NET=navigator.connection||{},ASK=location.search,TTFB=(performance.getEntriesByType('navigation')[0]||{}),WAITED=TTFB.responseStart-TTFB.requestStart||0;
const GL=(()=>{try{const g=document.createElement('canvas').getContext('webgl');if(!g)return false;const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();return true}catch{return false}})()&&!/flat/.test(ASK);
const LIGHT=NET.saveData||/2g|3g/.test(NET.effectiveType)||WAITED>1500||/static/.test(ASK); // a smaller photo
let CALM=!/moving/.test(ASK)&&(matchMedia('(prefers-reduced-motion:reduce)').matches||NET.saveData||/2g/.test(NET.effectiveType)||WAITED>3000||/static/.test(ASK))||!GL;
if(!GL)document.body.classList.add('flat');const PHOTO=LIGHT?'anusha-karve-small.webp':'anusha-karve.webp';
const PAGES=['Home','Experience','Projects: dengue risk',document.getElementById('silk')?'Leadership and research':'Projects: SponsorScope','Projects: HeatRoute SD','Education','Contact'],LAST=PAGES.length-1,MENU=[['Home',0],['Education',5],['Experience',1],['Projects',2],['Contact',6]],ONE=!!document.getElementById('silk'),ORDER=ONE?[0,5,1,2,6]:[0,5,1,2,3,4,6]; // Silk shows the three projects on one page; // three projects share the Projects button
const LOGO=mark();
let page=0;const onGo=[];
document.body.insertAdjacentHTML('afterbegin','<header>'+`<button data-go="0">${LOGO}<span>Anusha Karve</span></button><button class="mb" aria-expanded="false" aria-controls="tabs"><span>Menu</span><i aria-hidden="true"></i></button><nav id="tabs" aria-label="Pages">`+MENU.map(([p,i])=>`<button data-go="${i}">${p}</button>`).join('')+'</nav></header>');
const host=document.querySelector('main');
PAGES.forEach((p,i)=>host.insertAdjacentHTML('beforeend',`<section class="s" data-i="${i}" aria-label="${p}"></section>`));
const SEC=[...host.querySelectorAll('.s')],NAV=[...document.querySelectorAll('#tabs button')];
function go(i){if(ONE&&i===4)i=2;const was=page;page=Math.max(0,Math.min(LAST,i));SEC[page].scrollTop=0;SEC.forEach((s,k)=>{s.classList.toggle('on',k===page);s.inert=k!==page});const at=ONE&&page===3?5:page>2&&page<5?2:page;NAV.forEach(b=>+b.dataset.go===at?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));document.body.dataset.page=page;onGo.forEach(f=>f(page,was))}
const busy=()=>!!document.querySelector('dialog[open]'); // the message form is open
const turn=d=>open||busy()||page===2&&typeof STEP==='function'&&STEP(d)||(ONE&&page===3?go(d>0?1:5):go(ORDER[Math.max(0,Math.min(ORDER.length-1,ORDER.indexOf(page)+d))])); // next or previous screen
// phones: one row with a menu button; the menu is the page's own silk with the five names on it
let open=false,away=0;const MB=document.querySelector('.mb');
const menu=(on,left)=>{if(on===open)return;open=on;const B=document.body.classList;B.toggle('menu',on);MB.setAttribute('aria-expanded',on);MB.firstChild.textContent=on?'Close':'Menu';SEC[page].inert=on;
  if(on){const n=NAV.find(b=>b.hasAttribute('aria-current'))||NAV[0];setTimeout(()=>{if(open)n.focus({preventScroll:true})},60)}
  else if(left){B.add('left');clearTimeout(away);away=setTimeout(()=>B.remove('left'),1200)}}; // the page she came from is already out of sight, so it must not come back to say goodbye
MB.addEventListener('click',()=>menu(!open));matchMedia('(max-aspect-ratio:999/1000) and (max-width:619px)').addEventListener('change',()=>menu(false));
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){const i=+b.dataset.go;menu(false,i!==page);go(i)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&open){menu(false);MB.focus()}});
const OK=b=>!b.closest||!b.closest('input,textarea,select');
addEventListener('keydown',e=>{if(busy()||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!OK(e.target))return;const k=e.key,on=/^(BUTTON|A)$/.test(e.target.tagName);
  if(/^(ArrowRight|ArrowDown|PageDown)$/.test(k)||(k===' '&&!on&&!e.shiftKey))turn(1);else if(/^(ArrowLeft|ArrowUp|PageUp)$/.test(k)||(k===' '&&!on))turn(-1);else if(k==='Home')go(0);else if(k==='End')go(LAST);else return;e.preventDefault()});
// one scroll, one page: a gesture turns a single page however long it glides; the next page needs a new gesture
const inner=d=>{const s=SEC[page];return s.scrollHeight-s.clientHeight>4&&!(s.getAnimations&&s.getAnimations({subtree:true}).some(a=>a.playState==='running'))&&(d>0?s.scrollTop+s.clientHeight<s.scrollHeight-4:s.scrollTop>4)};
let wT=0,wSum=0,used=false,turned=0,trail=[];
addEventListener('wheel',e=>{if(e.ctrlKey)return;const t=performance.now(),y=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX,d=y*(e.deltaMode===1?30:e.deltaMode===2?600:1),a=Math.abs(d);
  const quiet=t-wT>200,flick=used&&t-turned>750&&trail.length>5&&a>40&&a>2.2*Math.max(...trail.slice(-4));wT=t;
  if(quiet||flick){used=false;wSum=0;trail=[]}trail.push(a);if(trail.length>8)trail.shift();
  if(used)return;if(inner(d)){used=true;turned=t;return}wSum+=d;if(Math.abs(wSum)<20)return;used=true;turned=t;turn(Math.sign(wSum))},{passive:true});
let tc=null;addEventListener('touchstart',e=>{tc=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY,inner(1),inner(-1)]:null},{passive:true});
addEventListener('touchend',e=>{if(!tc||e.touches.length)return;const x=e.changedTouches[0].clientX-tc[0],y=e.changedTouches[0].clientY-tc[1],dn=tc[2],up=tc[3];tc=null;const v=Math.abs(y)>Math.abs(x),m=v?y:x;if(Math.abs(m)<42||(v&&(m<0?dn:up)))return;turn(m<0?1:-1)},{passive:true});
addEventListener('touchcancel',()=>tc=null,{passive:true});
const START=performance.now();let FR=1;const pull=r=>CALM?1:1-(1-r)**FR;
const mouse=[.7,.5,0];addEventListener('pointermove',e=>{const x=e.clientX/innerWidth,y=1-e.clientY/innerHeight;mouse[2]=Math.min(1,mouse[2]+Math.hypot(x-mouse[0],y-mouse[1])*2.5);mouse[0]=x;mouse[1]=y},{passive:true});setInterval(()=>mouse[2]*=.93,30);
// full-screen shader helper
 // how far the camera has travelled along the cloth
let SLOWEST=0;
function paint(canvas,frag,set,scale=1,alpha=false){if(!GL)return;
  const gl=canvas.getContext('webgl',{alpha,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)return;
  const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[gl.FRAGMENT_SHADER,'precision highp float;uniform vec2 R;uniform float T;'+frag]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}
  gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
  const u=n=>gl.getUniformLocation(p,n);let last=0;
  const f=now=>{if(!canvas.isConnected){const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();return}requestAnimationFrame(f);if(document.hidden||(CALM&&now-last<200))return;if(!CALM&&last&&!/moving/.test(ASK)){SLOWEST=now-last>60?SLOWEST+1:Math.max(0,SLOWEST-2);if(SLOWEST>45)CALM=true}FR=Math.min(8,(now-last)/16.7);last=now;const w=Math.round(canvas.clientWidth*scale),h=Math.round(canvas.clientHeight*scale);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
    gl.uniform2f(u('R'),w,h);gl.uniform1f(u('T'),CALM?20:(now-START)/1000);set(gl,u);gl.drawArrays(gl.TRIANGLES,0,3)};requestAnimationFrame(f)}

// the logo plays again when the pointer reaches it
let rest=0;document.querySelector('header button').addEventListener('pointerenter',()=>{if(CALM||performance.now()<rest)return;rest=performance.now()+3600;replay(document.querySelector('header button').querySelector('.logo'))});
