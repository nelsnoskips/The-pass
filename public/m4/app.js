
"use strict"
const $=s=>document.querySelector(s)
const sticky=()=>$('header').classList.toggle('scrolled',scrollY>8)
sticky();addEventListener('scroll',sticky)
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
// Booking. Runs before the animations so nothing below can block it.
// Save the request, then show the live calendar.
;(()=>{
// The Cal.com event visitors book. This is the existing 15-minute event.
// Swap in the systems audit event ("team/event-name") once it exists.
const CAL_LINK='the-pass-team-ht7tto/book'
const dialog=$('dialog'),form=$('form')
const live=/^(www\.)?madisonfour\.com$/.test(location.hostname)
if(live){
 window.dataLayer=window.dataLayer||[]
 window.gtag=function(){dataLayer.push(arguments)}
 gtag('js',new Date());gtag('config','G-FCXWZB4R7M')
 const tag=document.createElement('script');tag.async=true
 tag.src='https://www.googletagmanager.com/gtag/js?id=G-FCXWZB4R7M';document.head.append(tag)
}
const track=(name,method)=>{if(live)gtag('event',name,{method})}
function show(id){
 for(const step of ['ask','pick','done'])$('#'+step).hidden=step!==id
 dialog.classList.toggle('wide',id==='pick')
 dialog.setAttribute('aria-labelledby',{ask:'bookTitle',pick:'pickTitle',done:'doneTitle'}[id])
 dialog.scrollTop=0
 if(id!=='ask')$('#'+id+' h3').focus()
}
document.querySelectorAll('.book').forEach(a=>a.onclick=e=>{
 e.preventDefault();menu(false);show('ask');dialog.showModal();form.elements.email.focus()
})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}

// Cal.com's loader: queues calls until embed.js arrives.
function loadCal(){
 if(window.Cal)return
 const queue=(api,args)=>api.q.push(args)
 const Cal=window.Cal=function(){
  const args=arguments
  if(!Cal.loaded){
   Cal.ns={};Cal.q=Cal.q||[]
   document.head.appendChild(document.createElement('script')).src='https://app.cal.com/embed/embed.js'
   Cal.loaded=true
  }
  if(args[0]==='init'){
   const api=function(){queue(api,arguments)},ns=args[1]
   api.q=api.q||[]
   if(typeof ns==='string'){Cal.ns[ns]=Cal.ns[ns]||api;queue(Cal.ns[ns],args);queue(Cal,['initNamespace',ns])}
   else queue(Cal,args)
   return
  }
  queue(Cal,args)
 }
 Cal('init','audit',{origin:'https://app.cal.com'})
 Cal.ns.audit('ui',{theme:'light',cssVarsPerTheme:{light:{'cal-brand':'#3d5afe'},dark:{'cal-brand':'#3d5afe'}},hideEventTypeDetails:true})
 Cal.ns.audit('on',{action:'bookingSuccessful',callback:()=>{track('generate_lead','systems_audit_booking');show('done')}})
}
function calendar(email,workflow){
 const notes='Systems audit request\n\nWhat took too long or nearly slipped through?\n'+workflow
 $('#calLink').href='https://cal.com/'+CAL_LINK+'?'+new URLSearchParams({email,notes})
 $('#cal').replaceChildren()
 loadCal()
 Cal.ns.audit('inline',{elementOrSelector:'#cal',calLink:CAL_LINK,config:{layout:'month_view',theme:'light',email,notes}})
}
form.onsubmit=async e=>{
 e.preventDefault()
 const data=new FormData(form),button=form.querySelector('.btn')
 button.disabled=true
 let saved=false
 try{
  const res=await fetch('/__forms.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(data).toString()})
  saved=res.ok
 }catch{}
 button.disabled=false
 if(saved)track('audit_request','systems_audit_form')
 // Never promise a reply to a note that wasn't saved: the booking carries it instead.
 $('#pickNote').textContent=saved
  ?'We have your note and will reply within one business day. Pick a time now to skip the wait.'
  :'Pick a time to send your request. Your note goes with the booking.'
 show('pick')
 calendar(data.get('email'),data.get('workflow'))
}
if(location.hash==='#book'){show('ask');dialog.showModal()}
})()

for(let i=0;i<46;i++){
 const t=i/45
 $('#wave').insertAdjacentHTML('beforeend','<path d="M-10 '+(94+238*t)+' C 170 '+(40+408*t)+' 213 '+(462-382*t)+' 466 '+(336-74*t)+' S 900 440 1090 '+(230+60*t)+' S 1300 '+(4+384*t)+' 1470 '+(160+132*t)+'"/>')
}
const data=[
['#0866ff',`<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#meta"/></svg>`,'Sales and ad spend in your inbox'],
['#e6a016',`<svg class="i" aria-hidden="true"><use href="#star"/></svg>`,'Two customer replies need approval'],
['#84ad38',`<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#shopify"/></svg>`,'Weekend sales summarized'],
['#111',`<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#notion"/></svg>`,'Top ad marked for the next test'],
['#d97757',`<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#claude"/></svg>`,'Refund requests ready for review'],
['#611f69',`<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#slack"/></svg>`,'New lead routed to sales']]
const clamp=x=>Math.max(0,Math.min(1,x))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=false,index=0
function render(first){
 $('#events').innerHTML=Array.from({length:4},(_,n)=>{
 let [color,icon,msg]=data[(n-index%6+6)%6],date=new Date(2026,0,1,7,2+(index-n)*4)
 return '<div class="event" style="animation-delay:'+(first?n*.14:0)+'s;'+(!first&&n?'animation:none':'')+'"><span class="app" style="color:'+color+'">'+icon+'</span><span>'+msg+'</span><time>'+date.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'</time><i class="dot"></i></div>'
 }).join('')
}
render(true)
setInterval(()=>{if(!paused&&!reduced.matches&&!document.hidden){index++;render(false)}},6500)
$('#pause').onclick=()=>{paused=!paused;$('.feed').classList.toggle('paused',paused);$('#pause').innerHTML=paused?`<svg class="i" aria-hidden="true"><use href="#play"/></svg>`:`<svg class="i" aria-hidden="true"><use href="#pause"/></svg>`;$('#pause').setAttribute('aria-label',paused?'Resume feed':'Pause feed')}
// Hero animation: unchanged from the original build.
;(()=>{
const machine=$('#machine'),screen=$('.theatre'),film=$('#engine'),ctx=film.getContext('2d'),spark=$('#spark')
const tags=[...document.querySelectorAll('#legend span')],wins=[...document.querySelectorAll('.results span')]
const titles=[
 ['Before you <em>log in.</em>','Orders came in overnight. Customers wrote in. Campaigns kept running.'],
 ['The pieces <em>connect.</em>','Your agents bring sales, ad spend and customer questions together.'],
 ['Work moves <em>forward.</em>','Sales gets the new leads. Support gets replies ready to review.'],
 ['Start the day <em>ahead.</em>','Walk into your first meeting ready to make decisions. Everyone already has the numbers.']
]
const flat=matchMedia('(max-height:540px)')
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const tau=2*Math.PI
let w,h,dpr,prev=-1,raf=0,visible=false,chapter=-1
const symbol=new Path2D('M0 30 10 2h7L7 30zm10 0L20 2h7L17 30zm10 0L30 2h7L27 30zm10 0 7-20 3 20z')
function resize(){
 w=film.clientWidth;h=film.clientHeight;dpr=Math.min(devicePixelRatio,2)
 film.width=w*dpr;film.height=h*dpr;prev=-1;draw()
}
function draw(){
 raf=0
 const still=reduced.matches||flat.matches
 const small=w<=740
 const top=machine.getBoundingClientRect().top
 const scroll=(parseFloat(getComputedStyle(screen).top)-top)/(machine.offsetHeight-h||1)
 const p=still?1:clamp((scroll+.115)/1.115)
 if(p===prev)return
 prev=p
 const f=(a,b)=>ease((p-a)/(b-a))
 const hit=f(0,.145),open=f(.21,.43),close=f(.52,.72),gap=open-close,live=f(.71,.89)
 const scene=p<.26?0:p<.57?1:p<.77?2:3
 if(scene!==chapter){
  chapter=scene
  $('#counter').textContent=['6:00 AM','6:15 AM','6:30 AM','7:00 AM'][scene]
  $('.subtitle h2').innerHTML=titles[scene][0]
  $('.subtitle p').textContent=titles[scene][1]
 }
 $('.subtitle').style.opacity=still?1:f(.01,.075)*(1-.45*(f(.23,.26)-f(.26,.3)+f(.54,.57)-f(.57,.61)+f(.74,.77)-f(.77,.81)))
 const cx=w*.5,cy=h*(.355+.015*live-(small?.088:.025)*(1-hit))
 const size=Math.min(w*(small?.51:.31),h*.43)*(1.16-.43*open+.22*close-.23*live)
 const theta=-.53+.23*hit+1.18*open+.95*close+1.23*live
 const pitch=.48-.18*gap+.22*close+.18*live
 const c=Math.cos(theta),s=Math.sin(theta)
 const spread=Math.min(h*.164,size*.78)*gap
 const dz=size*.078+spread
 const y0=cy+dz
 const tx=cx,ty=cy-dz
 ctx.setTransform(dpr,0,0,dpr,0,0)
 ctx.clearRect(0,0,w,h)
 function glow(x,y,r,color){
  const grad=ctx.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'rgba(61,90,254,0)')
  ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 function line(pts,col,weight=1){
  ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
  ctx.strokeStyle=col;ctx.lineWidth=weight;ctx.stroke()
 }
 function point(x,y,r,col){
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
 }
 function plane(y){
  ctx.setTransform(dpr*c,dpr*s*pitch,-dpr*s,dpr*c*pitch,dpr*cx,dpr*y)
 }
 function box(a,r,fill,stroke,width=1){
  ctx.beginPath();ctx.roundRect(-a/2,-a/2,a,a,r)
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 function metal(a,colors){
  let g=ctx.createLinearGradient(-a*.5,-a*.4,a*.5,a*.48)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
 }
 glow(cx,cy,size*1.35,'rgba(81,113,255,'+(.09+.22*live)+')')
 ctx.save();ctx.translate(cx,y0+size*.15);ctx.scale(1,.25)
 let shade=ctx.createRadialGradient(0,0,0,0,0,size*.88)
 shade.addColorStop(0,'#0e153b66');shade.addColorStop(1,'#36365000');ctx.fillStyle=shade;ctx.fillRect(-size,-size,size*2,size*2);ctx.restore()
 // Conductive paths radiate from the body as the stack closes.
 const burst=f(.13,.24)-f(.29,.42)+f(.61,.81)
 if(burst>0){
  ctx.save();ctx.translate(cx,cy);ctx.scale(1,pitch)
  for(let n=0;n<112;n++){
   let a=n*tau/112+theta*.12,r=size*(.48+burst*(.35+1.05*(.5+.5*Math.sin(n*36.73))))
   ctx.save();ctx.rotate(a)
   const tone=ctx.createLinearGradient(size*.34,0,r,0)
   tone.addColorStop(0,'#3d5afe75');tone.addColorStop(1,'#3d5afe00')
   line([[size*.33,0],[size*.69,0],[size*.77,5],[r,5]],tone,1)
   point(r*.9,5,n%4===0?2:1,'rgba(61,90,254,'+burst*.48+')')
   ctx.restore()
  }
  ctx.restore()
 }
 wins.forEach((el,i)=>{
  const side=i<3?-1:1,row=i%3
  const q=still?1:f(.73+row*.044,.845+row*.044)
  const x=cx+side*(small?w*.244:Math.min(w*.324,560))
  const y=cy+(small?[-.271,-.189,.177][row]:[-.19,0,.19][row])*h
  el.style.left=x+'px';el.style.top=(y+(1-q)*20)+'px';el.style.opacity=q
  if(!q)return
  ctx.save();ctx.globalAlpha=q;ctx.strokeStyle='#859bff';ctx.lineWidth=1.35
  ctx.beginPath();ctx.moveTo(cx,cy)
  ctx.bezierCurveTo(cx+(x-cx)*.6,cy,cx+(x-cx)*.43,y,x,y);ctx.stroke()
  ctx.restore()
 })
 // Each plate is an independently projected, beveled surface.
 for(let j=0;j<3;j++){
  const y=y0-j*dz,a=size*(1-j*.045),r=a*.155
  ctx.save()
  plane(y+size*.045)
  const edge=metal(a,j===1?['#00228e','#a2c9ff','#2445ed','#adcaff','#0823a4']:['#555861','#ebedf0','#81868c','#fff','#adb3ba','#484c55','#eff0f1'])
  for(let t=Math.ceil(size*.047);t>=1;t-=1){
   plane(y+t);box(a,r,t===1?'#fdfdff':edge)
  }
  plane(y)
  const face=metal(a,j===2?['#ffffff','#d4d7df','#fafbfe','#e2e5ec','#fff']:j===1?['#092bbb','#7298ff','#263ee9','#96bcff']:['#dddfe5','#fafcff','#b5b9c3'])
  box(a,r,face,'white',2)
  box(a*.96,r*.89,null,'#777f9166',1)
  if(j===2){
   box(a*.92,r*.8,metal(a,['#f7f8fc','#eef1f8','#fff']),'#ffffff',2)
   for(let n=0;n<4;n++){
    ctx.rotate(Math.PI/2)
    for(let k=-15;k<=15;k++)line([[k*a*.021,a*.41],[k*a*.021,a*(k%5?.43:.445)]],'#77829977',.9)
    point(a*.355,a*.355,a*.012,'#adb2c0');point(a*.355,a*.355,a*.007,'#fdfdff')
   }
   box(a*.62,a*.12,metal(a*.62,['#a3adbf','#fff','#909caf']),'white',1.5)
   box(a*.585,a*.105,metal(a*.6,['#788fff','#3d5afe','#1f36ca']),'#bfcaff',2)
   box(a*.55,a*.09,null,'#ffffff66',1)
   ctx.save();ctx.rotate(-theta*.92);ctx.scale(a*.0085,a*.0085);ctx.translate(-20,-16)
   ctx.fillStyle='white';ctx.fill(symbol);ctx.restore()
  }else{
   for(let n=0;n<4;n++){
    ctx.rotate(Math.PI*.5)
    for(let k=-10;k<=10;k++){
     let x=k*.032*a
     line([[x*.45,a*.15],[x*.45,a*.21],[x,a*.34],[x,a*.41]],j?'#d2e3ffbb':'#7a8aa5',1)
     point(x,a*.41,a*.006,j?'white':'#626b7b')
    }
   }
   box(a*.38,a*.06,j?'#aecbff':'#626775','white')
  }
  ctx.restore()
  const tag=tags[j],side=j===1?-1:1
  const alpha=f(.3,.4)-f(.51,.6)
  const x=cx+side*(small?w*.37:Math.min(w*.31,470))
  tag.style.opacity=alpha;tag.style.left=x+'px';tag.style.top=y+'px'
  if(alpha){
   ctx.save();ctx.globalAlpha=alpha
   const near=cx+side*size*.37
   line([[near,y],[x-side*(small?45:70),y]],'#3d5afe')
   point(near,y,3,'#3d5afe');ctx.restore()
  }
 }

 // A faceted light shard follows the scroll position down to the central die.
 const travel=1-clamp(p/.145)**1.7
 const hx=tx+size*.44*travel,hy=ty-size*.32*travel
 const flare=f(.123,.146)-f(.156,.26)
 if(p<.158){
  ctx.save()
  ctx.globalAlpha=1-f(.138,.158)
  ctx.translate(hx,hy)
  ctx.rotate(-Math.atan2(.32,.44))
  ctx.scale(size/400,size/400)
  glow(24,0,84,'#4978ff77')
  for(let j=0;j<26;j++){
   const off=Math.sin(j*2.4)*(.8+j*.43)
   const length=105+Math.sin(j*17)*60+j*5
   const trail=ctx.createLinearGradient(10,0,length,0)
   trail.addColorStop(0,j%2?'#355bff':'#87ddff')
   trail.addColorStop(1,'#506eff00')
   line([[10,0],[length,off*3]],trail,j===0?5:1.1)
   point(length*.63,off*1.9,j%3*.65+.4,'#5787ff88')
  }
  const tip=[0,0],upper=[47,-14],lower=[42,14],end=[83,0],ridge=[53,2]
  function facet(a,b,c,tone){
   ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.closePath()
   ctx.fillStyle=tone;ctx.fill();ctx.strokeStyle='#ffffffb0';ctx.lineWidth=.8;ctx.stroke()
  }
  facet(tip,upper,ridge,'#3657ff');facet(tip,lower,ridge,'#8bbaff')
  facet(end,upper,ridge,'#c4f1ff');facet(end,lower,ridge,'#183bda')
  line([tip,ridge,end],'#fff',1.6)
  glow(0,0,26,'#549eff')
  point(0,0,4,'white')
  ctx.restore()
 }
 spark.style.transform='translate3d('+hx+'px,'+hy+'px,0) scale('+(flare*1.5)+') translate(-50%,-50%)'
 spark.style.opacity=flare
 if(flare){
  glow(tx,ty,size*.39,'rgba(109,173,255,'+flare*.86+')')

  ctx.save()
  ctx.translate(tx,ty);ctx.scale(1,pitch)
  for(let j=0;j<2;j++){
   const wave=f(.142+j*.012,.245+j*.012)
   ctx.beginPath();ctx.arc(0,0,size*(.04+wave*.84),0,tau)
   ctx.lineWidth=2.4;ctx.strokeStyle='rgba(72,120,255,'+flare*(1-wave)+')';ctx.stroke()
  }
  ctx.restore()
  for(let k=0;k<100;k++){
   let t=tau*k*.618,r=size*(.03+.65*f(.12,.285))*(.43+.57*Math.sin(k*109)**2)
   point(tx+Math.cos(t)*r,ty+Math.sin(t)*r*.65,1+k%3*.65,'rgba(255,255,255,'+flare+')')
  }
 }
}
function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
new ResizeObserver(resize).observe(screen)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule()}).observe(machine)
addEventListener('scroll',()=>{if(visible)schedule()},{passive:true})
reduced.addEventListener('change',resize)
flat.addEventListener('change',resize)
resize()
})()



// Example 01: the visitor steps through it with tabs. It no longer pins the scroll.
;(()=>{
const story=$('#how'),canvas=$('.circuit'),wires=$('.wires')
const steps=[...document.querySelectorAll('.controls button')]
const copy=[
 'Your agent pulls ad spend from Meta and Google and sales from Shopify.',
 'For every dollar spent on ads, the store took in $4.80 across all sales.',
 'The report lands at 7:02 AM. Your team decides which campaigns deserve a closer look.'
]
let routes=[],progress=1,visible=false,frame=0,tween=0,played=reduced.matches
function layout(){
 const rect=canvas.getBoundingClientRect(),mobile=matchMedia('(max-width:740px)').matches
 const port=(el,end)=>{
  const r=el.getBoundingClientRect()
  return [r.left-rect.left+r.width*(mobile?.5:end),r.top-rect.top+r.height*(mobile?end:.5)]
 }
 const hub=$('.chip')
 wires.replaceChildren()
 routes=[...document.querySelectorAll('.source'),hub].map((el,i)=>{
  const [x,y]=port(el,1),[u,v]=port(i===3?$('.brief'):hub,0)
  const mx=(x+u)/2,my=(y+v)/2
  const d='M'+x+' '+y+' C'+(mobile?[x,my,u,my]:[mx,y,mx,v]).join(' ')+' '+u+' '+v
  const svg=(name,attrs)=>{
   const part=document.createElementNS('http://www.w3.org/2000/svg',name)
   for(const key in attrs)part.setAttribute(key,attrs[key])
   wires.append(part);return part
  }
  svg('path',{d,fill:'none',stroke:'#d7d8de','stroke-width':1.5})
  const line=svg('path',{d,fill:'none',stroke:'#3d5afe','stroke-width':1.7,pathLength:1,'stroke-dasharray':1})
  const dot=svg('circle',{r:4,fill:'#3d5afe',stroke:'#e4e8ff','stroke-width':3})
  return {line,dot,len:line.getTotalLength()}
 })
 paint(progress)
}
function paint(p){
 progress=p
 const stage=p<.32?0:p<.67?1:2
 if(+story.dataset.step!==stage+1){
  story.dataset.step=stage+1
  $('#storyCopy').textContent=copy[stage]
 }
 steps.forEach((b,i)=>{
  b.setAttribute('aria-current',i===stage?'step':'false')
  b.style.setProperty('--fill',clamp((p-[0,.32,.67][i])/[.32,.35,.33][i]))
 })
 routes.forEach(({line,dot},i)=>{
  const fill=i===3?clamp((p-.32)*3.2):clamp(.4+p*2.7-i*.12)
  line.style.strokeDashoffset=1-fill
  dot.style.display=reduced.matches||fill<1?'none':''
 })
}
function tick(now){
 frame=0
 if(!visible||reduced.matches)return
 routes.forEach(({line,dot,len},i)=>{
  if(dot.style.display==='none')return
  const pt=line.getPointAtLength(len*((now/1950+i*.28)%1))
  dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y)
 })
 frame=requestAnimationFrame(tick)
}
function run(from,to,ms){
 cancelAnimationFrame(tween)
 if(reduced.matches)return paint(to)
 const start=performance.now()
 const go=now=>{
  const t=clamp((now-start)/ms);paint(from+(to-from)*t)
  if(t<1)tween=requestAnimationFrame(go)
 }
 paint(from);tween=requestAnimationFrame(go)
}
steps.forEach((b,i)=>b.onclick=()=>{played=true;run([0,.32,.67][i],[.319,.669,1][i],900)})
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(visible&&!frame)frame=requestAnimationFrame(tick)
}).observe(canvas)
new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!played){played=true;run(0,1,6500)}},{threshold:.6}).observe(canvas)
new ResizeObserver(layout).observe(canvas)
reduced.addEventListener('change',()=>{cancelAnimationFrame(tween);paint(1)})
layout()
document.fonts.ready.then(layout)
})()
