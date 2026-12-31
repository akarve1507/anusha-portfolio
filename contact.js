// "Message me" opens a short form. Formspree sends each message to Anusha's email. If it can't, the text stays and goes into an email instead
{
const TO='anushakarve@gmail.com',SEND='https://formspree.io/f/maqpezng',MOST=2000,LEAST=10;
const TOPIC=[['Job','Tell me about the role, the team and when it starts.'],['Interview','Tell me the role and a few times that work for you.'],['Projects','Which project, and what would you like to know?'],['Other','What would you like to talk about?']];
document.body.insertAdjacentHTML('beforeend',`<dialog class="write" aria-labelledby="wh"><aside><p>Let’s talk.</p><svg viewBox="0 0 200 26" aria-hidden="true"><path d="M2 17C44 25 84 5 126 13c22 4 30 12 44 6 14-7 7-18-2-13-9 5 4 18 28 8"/></svg><span>Open to full-time roles from May 2027</span><img src="${PHOTO}" alt=""></aside><div class="page"><button type="button" class="x" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg></button>
<form novalidate><h2 id="wh" tabindex="-1">Send me a message</h2>
<fieldset><legend>What is it about?</legend><div>${TOPIC.map(([t],i)=>`<label><input type="radio" name="topic" value="${t}" data-i="${i}"><span>${t}</span></label>`).join('')}</div></fieldset>
<div class="two"><p><label for="wn">Your name</label><input id="wn" name="name" autocomplete="name" maxlength="80" aria-describedby="wn-e" required><small id="wn-e"></small></p><p><label for="we">Your email</label><input id="we" name="email" type="email" autocomplete="email" maxlength="120" aria-describedby="we-e" required><small id="we-e"></small></p></div>
<p><label for="wm">Message</label><textarea id="wm" name="message" rows="4" maxlength="${MOST}" placeholder="Tell me a little about it." aria-describedby="wm-e" required></textarea><small id="wm-e"></small></p>
<input class="trap" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="end"><button class="btn">Send message</button><p role="status"></p></div><p class="safe">This goes to my email through Formspree. I use your details only to reply.</p></form>
<div class="done" hidden><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M19 33l9 9 18-20"/></svg><h2 tabindex="-1"></h2><p></p><button type="button" class="btn">Close</button></div></div></dialog>`);
const box=document.querySelector('.write'),form=box.querySelector('form'),done=box.querySelector('.done'),note=form.querySelector('.end p'),go=form.querySelector('.btn'),F=['wn','we','wm'].map(i=>document.getElementById(i));
let opened=0,sending=false;
const links=v=>(v.match(/https?:\/\/|www\./gi)||[]).length;
// what each field must hold: '' when it is fine, otherwise what to say
const RULE=[v=>v.length<2?'Please add your name.':links(v)?'Please write only your name here.':'',
 v=>!v?'Please add your email, so I can reply.':/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i.test(v)?'':'Please check this email address.',
 v=>v.length<LEAST?'Please write a few words, so I know how to help.':links(v)>3?'Please use three links or fewer.':''];
const mark=i=>{const m=RULE[i](F[i].value.trim());F[i].setAttribute('aria-invalid',!!m);document.getElementById(F[i].id+'-e').textContent=m;return m};
F.forEach((f,i)=>f.addEventListener('input',()=>{if(f.getAttribute('aria-invalid')==='true')mark(i)}));
form.addEventListener('change',e=>{if(e.target.name==='topic')F[2].placeholder=TOPIC[e.target.dataset.i][1]});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.msg');if(!b||!box.showModal)return;e.preventDefault();form.hidden=false;done.hidden=true;note.textContent='';opened=performance.now();box.showModal();box.scrollTop=0;(matchMedia('(pointer:fine)').matches?F[0]:document.getElementById('wh')).focus({preventScroll:true})});
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.x,.done .btn'))box.close()});
form.addEventListener('submit',async e=>{e.preventDefault();if(sending)return;const bad=F.map((_,i)=>mark(i)).findIndex(Boolean);if(bad>=0)return F[bad].focus();
 const[name,email,text]=F.map(f=>f.value.trim()),pick=form.querySelector('[name=topic]:checked'),data=new FormData(form);data.set('name',name);data.set('email',email);data.set('message',text);data.set('_subject',`Portfolio: ${pick?pick.value:'message'} from ${name}`);
 sending=go.disabled=true;go.textContent='Sending';note.textContent='';
 try{await new Promise(r=>setTimeout(r,Math.max(0,3000-(performance.now()-opened)))); // nobody writes a message in three seconds
  const r=await fetch(SEND,{method:'POST',body:data,headers:{Accept:'application/json'},credentials:'omit',signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined});if(!r.ok)throw 0;
  form.reset();F[2].placeholder='Tell me a little about it.';form.hidden=true;done.hidden=false;const h=done.querySelector('h2');h.textContent=`Thank you, ${name}.`;done.querySelector('p').textContent=`Your message is on its way. I’ll reply to ${email}.`;h.focus()}
 catch(_){note.textContent='It didn’t send. ';const a=document.createElement('a');a.textContent='Send it by email instead';a.href=`mailto:${TO}?subject=${encodeURIComponent('Message from '+name)}&body=${encodeURIComponent(text+'\n\n'+name+'\n'+email)}`;note.append(a)}
 finally{sending=go.disabled=false;go.textContent='Send message'}});
}
