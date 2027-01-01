const LINKS=`<p class="links"><a class="btn msg" href="mailto:anushakarve@gmail.com">Message me</a><a class="btn cv" href="Anusha-Karve-Resume.pdf" download>Download CV</a><span class="soc"><a href="https://www.linkedin.com/in/anusha-k-057a28329/" target="_blank" rel="noopener">LinkedIn</a><a href="https://github.com/akarve1507" target="_blank" rel="noopener">GitHub</a></span></p>`,nb=t=>`<span class="nb">${t}</span>`;
// same facts, written for the space each theme has
const HOME_SILK=`<div class="foot"><p class="lead">Data analyst and data scientist</p><p class="deg">M.S. Computational Science (Data Science), San Diego State University</p>${LINKS}</div><div class="side"><p class="open">Open to ${nb('full-time')} roles from ${nb('May 2027')}</p><p class="skill">Python, SQL, Tableau, ${nb('Power BI')}</p></div>`;
const HOME_INK=`<p class="lead">Data analyst and data scientist</p><p class="deg">M.S. Computational Science (Data Science)<br>San Diego State University, GPA 3.9/4.0</p><p class="skill">Python, SQL, BigQuery, dbt, Tableau, ${nb('Power BI')}</p><p class="open">Open to ${nb('full-time')} roles from ${nb('May 2027')}</p>${LINKS}`;
const HOME_DATA=`<dl>${[['role','Role','Data analyst and data scientist'],['open','Available',`May 2027, ${nb('full-time')}`],['deg','Degree','M.S. Computational Science (Data Science), San Diego State University'],['gpa','GPA','3.9 out of 4.0'],['now','Now','Graduate Research Assistant and Teaching Associate'],['skill','Tools',`Python, SQL, BigQuery, dbt, Tableau, ${nb('Power BI')}`]].map(([c,a,b])=>`<div class="${c}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${LINKS}`;
// the painted stroke: 86 bristles and the portrait, all driven by one clock so they arrive in a single sweep
const brush=(()=>{const h=n=>{const s=Math.sin(n*127.1)*43758.5;return s-Math.floor(s)},nz=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return h(i)*(1-u)+h(i+1)*u},n=44,nx=.42,ny=.907,B=[],F=[];
  const add=(L,p,w)=>{let l=0,a=p[0],b=p[1];for(let k=1;k<=40;k++){const t=k/40,u=1-t,q=v=>u*u*u*p[v]+3*u*u*t*p[v+2]+3*u*t*t*p[v+4]+t*t*t*p[v+6],x=q(0),y=q(1);l+=Math.hypot(x-a,y-b);a=x;b=y}const P=new Path2D;P.moveTo(p[0],p[1]);P.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]);L.push([P,l,w])};
  for(let i=-n;i<=n;i++){const a=Math.abs(i)/n,r=nz(i*.3+40),q=nz(i*.8+90),fine=h(i+50),w=i*1.92,X=nx*w,Y=ny*w;if(a>.86&&fine>.6)continue;const e0=r*20+fine*5-a*a*14,e1=q*44+fine*12-a*a*26;
    add(B,[29-e0+X,158+e0*.35+Y,78+X,146+Y,128+X,128+Y,196+e1+X,84-e1*.5+Y],1.75+fine*1.2)}
  for(let i=-58;i<=58;i++){const w=i*2.6,X=nx*w,Y=ny*w,g=nz(i*.5+11)*10;add(F,[-22-g+X,176+Y,70+X,148+Y,136+X,126+Y,262+X,52+Y],4.6)}
  return{B,F}})();
function sweep(cv,im,k){const w=Math.round(cv.clientWidth*Math.min(devicePixelRatio||1,2));if(!w)return;const H=Math.round(w*250/280);if(cv.width!==w){cv.width=w;cv.height=H}const o=sweep.o||(sweep.o=document.createElement('canvas'));if(o.width!==w){o.width=w;o.height=H}const z=w/280,css=getComputedStyle(document.body);
  const lay=(c,L,p,col)=>{c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,w,H);c.setTransform(z,0,0,z,30*z,30*z);c.strokeStyle=col;c.lineCap='round';if(p>0)for(const[P,l,t]of L){c.lineWidth=t;c.setLineDash(p<1?[l*p,l*2]:[]);c.stroke(P)}};
  const g=cv.getContext('2d'),q=o.getContext('2d'),G=g.createLinearGradient(-30,-30,250,250);G.addColorStop(0,css.getPropertyValue('--p1').trim());G.addColorStop(1,css.getPropertyValue('--p2').trim());
  lay(g,brush.B,k,G);lay(q,brush.F,k,'#000');q.globalCompositeOperation='source-in';q.drawImage(im,8,12,208,208);g.setTransform(1,0,0,1,0,0);g.drawImage(o,0,0)}
const HOMES=[
{name:'Opening',html:()=>`<div class="h-open"><div class="pic" aria-hidden="true"><div class="who"><img src="${PHOTO}" alt=""></div></div><h1>Anusha Karve</h1>${HOME_DATA}</div>`,
 run(sec){ // data points fly in, draw her face, then give way to the photo
  const t=sec.querySelector('.h-open'),im=t.querySelector('img'),cv=document.createElement('canvas');if(CALM)return()=>{};
  let ok=1;t.classList.add('wait');cv.className='dots';const body=document.body.classList;body.add('drawing');const done=()=>{t.classList.remove('wait');body.remove('drawing');cv.remove()},safe=setTimeout(done,6000);
  im.decode().then(()=>{if(!ok)return;const r=t.querySelector('.who').getBoundingClientRect(),W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,1.5),st=Math.max(2.1,r.width/165),n=Math.floor(r.width/st),q=document.createElement('canvas');q.width=q.height=n;const x=q.getContext('2d');x.drawImage(im,0,0,n,n);const D=x.getImageData(0,0,n,n).data;
   cv.width=W*d;cv.height=H*d;sec.append(cv);const g=cv.getContext('2d');g.scale(d,d);
   const K=20,bin=Array.from({length:K},()=>[]),mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),tone=v=>v<.35?mix([96,62,190],[222,70,160],v/.35):v<.7?mix([222,70,160],[255,158,118],(v-.35)/.35):mix([255,158,118],[255,238,205],(v-.7)/.3);
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;if(D[k+3]<110)continue;const v=Math.pow((D[k]*.35+D[k+1]*.5+D[k+2]*.15)/255,.8),X=r.left+(i+.5)*st,Y=r.top+(j+.5)*st;if(Y>H+4)continue;const a=Math.random()*6.283,R=W*(.25+.6*Math.random());
    bin[Math.min(K-1,v*K|0)].push([X,Y,X+Math.cos(a)*R,Y+Math.sin(a)*R*.6,Math.random()*.34,(.42+.46*v)*st,a])}
   const col=bin.map((_,i)=>`rgb(${tone((i+.5)/K).map(Math.round)})`),t0=performance.now();let shown=0;
   (function f(now){if(!ok)return;const T=(now-t0)/1000;if(T>2.4){clearTimeout(safe);cv.remove();return}if(T>1.6&&!shown){shown=1;body.remove('drawing');t.classList.remove('wait')}
    const out=Math.max(0,(T-1.65)/.75);g.clearRect(0,0,W,H);g.globalAlpha=Math.min(1,T*4)*(1-out)*(1-out);
    for(let b=0;b<K;b++){g.fillStyle=col[b];for(const p of bin[b]){let k=Math.min(1,Math.max(0,(T-p[4])/.82));k=1-Math.pow(1-k,3.4);const s=p[5]*(1+(1-k)*.4),w=(1-k)*26,o=out*out*70;g.fillRect(p[2]+(p[0]-p[2])*k+Math.sin(p[6]+k*5)*w+Math.cos(p[6])*o-s/2,p[3]+(p[1]-p[3])*k+Math.cos(p[6]+k*5)*w+Math.sin(p[6])*o-s/2,s,s)}}
    requestAnimationFrame(f)})(t0)}).catch(done);
  return()=>{ok=0;clearTimeout(safe);body.remove('drawing');cv.remove()}}},
{name:'Cover',html:()=>`<div class="h-cover"><h1 aria-label="Anusha Karve"><span class="n1" aria-hidden="true"><i>Anusha</i></span><img src="${PHOTO}" alt="Anusha Karve, data analyst and data scientist in San Diego"><span class="n2" aria-hidden="true"><i>Karve</i></span></h1>${HOME_SILK}</div>`},
{name:'Painted',html:()=>`<div class="h-paint"><div class="pic"><div class="art" role="img" aria-label="Portrait of Anusha Karve"><canvas></canvas></div></div><div class="txt"><h1>Anusha Karve</h1>${HOME_INK}</div></div>`,
 run(sec){const cv=sec.querySelector('.art canvas'),im=new Image;let ok=1,T=CALM?1:0,last=0;im.src='me.webp';const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,again=()=>{if(ok&&T>=1)sweep(cv,im,1)},ro=new ResizeObserver(again);
  im.decode().then(()=>{if(!ok)return;ro.observe(cv);if(CALM)return again();requestAnimationFrame(function f(t){if(!ok)return;T=Math.min(1,T+(last?Math.min(34,t-last):0)/1150);last=t;sweep(cv,im,ease(T));if(T<1)requestAnimationFrame(f)})});
  return()=>{ok=0;ro.disconnect()}}}];
const homeId=document.documentElement.dataset.home-1; // each theme names its own entrance
let stopHome=null;
function playHome(){stopHome&&stopHome();SEC[0].innerHTML=HOMES[homeId].html();stopHome=HOMES[homeId].run?HOMES[homeId].run(SEC[0]):null}
onGo.push((a,b)=>{if(a===0&&(b!==0||!SEC[0].innerHTML))playHome();else if(a&&!b&&stopHome){stopHome();stopHome=null}});

