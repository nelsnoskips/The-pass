
"use strict"
const $=s=>document.querySelector(s)
const sticky=()=>$('header').classList.toggle('scrolled',scrollY>8)
sticky();addEventListener('scroll',sticky)
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
// Pick your stack: rewrites the four steps for the tools chosen.
;(()=>{
const box=$('#stack'),buttons=[...box.querySelectorAll('[data-group]')]
const and=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l.at(-1)
const on=g=>buttons.filter(b=>b.dataset.group===g&&b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.name)
const line=(k,t)=>{const el=box.querySelector('[data-line='+k+']');if(el.textContent!==t)el.textContent=t}
// These add to a group but can't stand alone in it.
const extra=['Canva','Slack','Notion']
function write(){
 const store=on('store'),ads=and(on('ads').filter(n=>n!=='Canva')),email=and(on('email')),ops=on('ops'),report=on('report')
 const amazon=store.includes('Amazon'),own=store.filter(s=>s!=='Amazon')
 const pages=and([own.length&&and(own)+' product pages',amazon&&'Amazon listings'].filter(Boolean))
 line('store','Finds '+pages+' with plenty of visits and few orders, then drafts a better version.')
 const also=and([ops.includes('Gorgias')&&'drafts Gorgias replies',ops.includes('AfterShip')&&'flags late AfterShip deliveries',ops.includes('QuickBooks')&&'sorts QuickBooks costs'].filter(Boolean))
 line('ops','Checks '+and([...store,...ops.filter(n=>n==='ShipBob')])+' stock against your live ads.'+(also?' Also '+also+'.':''))
 line('ads','Matches '+ads+' to your '+and(store)+' orders, then drafts new ads '+(on('ads').includes('Canva')?'in Canva ':'')+'from what sold.')
 // Amazon doesn't pass shopper emails or carts to sellers for marketing.
 line('email',own.length?'Drafts '+email+' messages for abandoned '+(amazon?and(own)+' ':'')+'carts and repeat orders, using the exact product.':'Drafts '+email+' messages to your own list for launches and restocks. Amazon keeps its shoppers’ emails.')
 const data=and(report.filter(n=>!extra.includes(n))),post=and(report.filter(n=>extra.includes(n)))
 line('report','Every Monday, one report brings it together with '+data+(post?' and lands in '+post:'')+'.')
}
buttons.forEach(b=>b.onclick=()=>{
 const pressed=b.getAttribute('aria-pressed')==='true'
 // Keep at least one main tool in every group but operations.
 if(pressed&&b.dataset.group!=='ops'&&!extra.includes(b.dataset.name)&&on(b.dataset.group).filter(n=>!extra.includes(n)).length===1)return
 b.setAttribute('aria-pressed',String(!pressed));write()
})
})()
// Booking. Runs before the animations so nothing below can block it.
// Save the request, then show the live calendar.
;(()=>{
// The Cal.com event visitors book. This is the existing 15-minute event.
// Swap in the systems audit event ("team/event-name") once it exists.
const CAL_LINK='madisonfour/book'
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
 ['Wake up to <em>new sales.</em>','Orders came in overnight. Customers wrote in. Campaigns kept running.'],
 ['The pieces <em>connect.</em>','Operations, marketing and sales share what they know.'],
 ['Work moves <em>forward.</em>','Sales gets the new leads. Marketing gets the stock warning before the ad runs.'],
 ['Start the day <em>ahead.</em>','Walk into your first meeting ready to make decisions. Everyone already has the numbers.']
]
const flat=matchMedia('(max-height:540px)')
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const tau=2*Math.PI
let w,h,dpr,prev=-1,raf=0,visible=false,chapter=-1
const symbol=new Path2D('M0 14h5.5v14H0zM8.5 9.333H14V28H8.5zM17 4.667h5.5V28H17zM25.5 0H31v28h-5.5z')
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
   ctx.save();ctx.rotate(-theta*.92);ctx.scale(a*.0098,a*.0098);ctx.translate(-15.5,-14)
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


// Flywheel: the hero's machine as a spinning stack. Each full turn adds a layer,
// pulls the scattered signals into clean orbits and squares the plates up.
;(()=>{
const box=$('.fly'),cv=$('.fly canvas'),g=cv.getContext('2d'),num=$('.fly .turn span')
const chips=[...document.querySelectorAll('.stations span')],items=[...document.querySelectorAll('.turns li')]
const tau=2*Math.PI,ease=x=>clamp(x)**2*(3-2*clamp(x)),LAYERS=4,CRUISE=.15
const mark=new Path2D('M0 14h5.5v14H0zM8.5 9.333H14V28H8.5zM17 4.667h5.5V28H17zM25.5 0H31v28h-5.5z')
const rand=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)}
const dots=Array.from({length:210},(_,i)=>({ring:i%3,a:Math.floor(i/3)/70*tau,off:rand(i)-.5,lift:rand(i+500)-.5,drift:rand(i+900)-.5,r:.9+rand(i+300)*1.3}))
let w,h,d,R,cx,cy,turns=0,speed=CRUISE,visible=false,raf=0,last=0,active=-1,shown=-1,grab=null
const pitch=.44,rings=[1.42,1.86,2.3]
const at=(a,r,z=0)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r*pitch-z]
const orbit=t=>-Math.PI*.75-t*tau
function size(){
 w=cv.clientWidth;h=cv.clientHeight;d=Math.min(devicePixelRatio,2);cv.width=w*d;cv.height=h*d
 R=Math.min(w*.185,h*.29,190);cx=w/2;cy=h*.55
 chips.forEach((el,i)=>{
  const [x,y]=at(orbit(i/4),R*rings[2]),left=i<2,small=w<=740
  el.style.left=x+'px';el.style.top=y+'px'
  el.style.transform=small?'translate(-50%,-50%)':'translate('+(left?'calc(-100% + 18px)':'-18px')+',-50%)'
 })
 paint()
}
function line(pts,col,width){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=col;g.lineWidth=width;g.stroke()}
function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
function glow(x,y,r,col){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(61,90,254,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
function metal(a,cols){const q=g.createLinearGradient(-a*.5,-a*.4,a*.5,a*.48);cols.forEach((c,i)=>q.addColorStop(i/(cols.length-1),c));return q}
function slab(a,r,fill,stroke,width=1){g.beginPath();g.roundRect(-a/2,-a/2,a,a,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
function plate(y,a,th,theta,kind){
 const c=Math.cos(theta),s=Math.sin(theta),r=a*.155
 const plane=v=>g.setTransform(d*c,d*s*pitch,-d*s,d*c*pitch,d*cx,d*v)
 plane(y)
 const edge=metal(a,kind==='blue'?['#00228e','#a2c9ff','#2445ed','#adcaff','#0823a4']:['#555861','#ebedf0','#81868c','#fff','#adb3ba','#484c55','#eff0f1'])
 for(let t=Math.ceil(th);t>=1;t--){plane(y+t);slab(a,r,t===1?'#fdfdff':edge)}
 plane(y)
 slab(a,r,metal(a,kind==='cap'?['#fff','#d4d7df','#fafbfe','#e2e5ec','#fff']:kind==='blue'?['#092bbb','#7298ff','#263ee9','#96bcff']:['#dddfe5','#fafcff','#b5b9c3']),'white',1.6)
 for(let n=0;n<4;n++){
  g.rotate(Math.PI/2)
  if(kind==='cap'){
   for(let k=-15;k<=15;k++)line([[k*a*.021,a*.41],[k*a*.021,a*(k%5?.43:.445)]],'#77829977',.9)
   dot(a*.355,a*.355,a*.012,'#adb2c0')
  }else for(let k=-10;k<=10;k++){const x=k*.032*a;line([[x*.45,a*.15],[x*.45,a*.21],[x,a*.34],[x,a*.41]],kind==='blue'?'#d2e3ffbb':'#7a8aa5',1)}
 }
 if(kind==='cap'){
  slab(a*.62,a*.12,metal(a*.62,['#a3adbf','#fff','#909caf']),'white',1.5)
  slab(a*.585,a*.105,metal(a*.6,['#788fff','#3d5afe','#1f36ca']),'#bfcaff',2)
  g.rotate(-theta);g.scale(a*.0098,a*.0098);g.translate(-15.5,-14);g.fillStyle='white';g.fill(mark)
 }
 g.setTransform(d,0,0,d,0,0)
}
function paint(){
 if(!w)return
 const level=ease(turns/LAYERS),loose=1-level,theta=.5-turns*tau/2,head=orbit(turns),part=((turns%1)+1)%1
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 glow(cx,cy,R*2.5,'rgba(81,113,255,'+(.07+.2*level)+')')
 rings.forEach((k,i)=>{g.beginPath();g.ellipse(cx,cy,R*k,R*k*pitch,0,0,tau);g.strokeStyle='rgba(61,90,254,'+(i===2?.16+.14*level:.03+.2*level)+')';g.lineWidth=1;g.stroke()})
 // Conductive paths reach further as the system learns.
 for(let n=0;n<88;n++){
  const a=n*tau/88+theta*.1,r=R*(1+level*(.35+.95*rand(n+60)))
  const p=at(a,R*.6),q=at(a,r),m=g.createLinearGradient(...p,...q);m.addColorStop(0,'rgba(61,90,254,'+.42*level+')');m.addColorStop(1,'rgba(61,90,254,0)')
  line([p,q],m,1)
 }
 const cloud=front=>dots.forEach(o=>{
  const a=o.a-turns*tau*.35+(o.drift*3.4+turns*o.drift*2)*loose
  if((Math.sin(a)>0)!==front)return
  const [x,y]=at(a,R*(rings[o.ring]+o.off*1.25*loose),o.lift*R*1.15*loose)
  const near=.55+.45*Math.sin(a)
  dot(x,y,o.r*(.75+near*.45),level>.02?'rgba('+Math.round(120-59*level)+','+Math.round(130-40*level)+','+Math.round(160+94*level)+','+(.35+.5*near)+')':'rgba(120,130,160,'+(.35+.5*near)+')')
 })
 const comet=front=>{
  const n=46,len=1.5
  for(let i=n;i>0;i--){
   const a=head+i/n*len;if((Math.sin(a)>0)!==front)continue
   line([at(a,R*rings[2]),at(a-len/n*1.15,R*rings[2])],'rgba(61,90,254,'+(1-i/n)**1.5+')',1+4.5*(1-i/n))
  }
  if((Math.sin(head)>0)===front){const [x,y]=at(head,R*rings[2]);glow(x,y,34,'rgba(84,158,255,.75)');dot(x,y,5,'#fff');dot(x,y,3,'#3d5afe')}
 }
 cloud(false);comet(false)
 // Each station sends what it learned into the core.
 const quarter=part*4,station=Math.floor(quarter)%4,go=quarter%1,src=at(orbit(station/4),R*rings[2]),core=[cx,cy]
 const feed=g.createLinearGradient(...src,...core);feed.addColorStop(0,'rgba(61,90,254,0)');feed.addColorStop(clamp(go),'rgba(61,90,254,'+.75*(1-go)+')');feed.addColorStop(1,'rgba(61,90,254,0)')
 const pulse=()=>{line([src,core],feed,1.6);dot(src[0]+(core[0]-src[0])*go,src[1]+(core[1]-src[1])*go,3.2*(1-go*.5),'#3d5afe')}
 if(station===0||station===3)pulse()
 // The stack.
 const a=R*1.42,th=a*.055,step=th*1.75
 const grown=Array.from({length:LAYERS},(_,j)=>ease((turns-j-.72)/.3)),tall=grown.reduce((x,y)=>x+y,0)*step
 const wob=(j,k)=>(rand(j+40)-.5)*.62*loose*k
 let y=cy+R*.12+tall*.5
 g.save();g.translate(cx,y+th*1.6);g.scale(1,.34);const sh=g.createRadialGradient(0,0,0,0,0,R*1.3);sh.addColorStop(0,'#0e153b5c');sh.addColorStop(1,'#36365000');g.fillStyle=sh;g.fillRect(-R*1.4,-R*1.4,R*2.8,R*2.8);g.restore()
 plate(y,a,th,theta+wob(9,1),'steel')
 grown.forEach((k,j)=>{
  if(k<=0)return
  y-=step*k
  g.globalAlpha=clamp(k*2.5)
  plate(y,a*(.985-j*.012),th*Math.max(k,.3),theta+wob(j,1)+(1-k)*1.1,j%2?'steel':'blue')
  g.globalAlpha=1
 })
 y-=step
 const landing=grown.find(k=>k>0&&k<1)||0
 plate(y-Math.sin(landing*Math.PI)*R*.2,a*.93,th,theta+wob(20,.6),'cap')
 if(landing)glow(cx,y,R*1.1,'rgba(120,176,255,'+.55*Math.sin(landing*Math.PI)+')')
 if(station===1||station===2)pulse()
 cloud(true);comet(true)
 if(station!==active){active=station;[chips,items].forEach(l=>l.forEach((el,i)=>el.classList.toggle('on',i===station)))}
 const count=Math.floor(turns)+1
 if(count!==shown){shown=count;num.textContent=String(count).padStart(2,'0')}
}
function tick(now){
 raf=0
 if(!visible)return
 const dt=Math.min((now-(last||now))/1000,.05);last=now
 if(!grab){speed+=(CRUISE-speed)*Math.min(dt*1.1,1);turns=Math.max(0,turns+speed*dt)}
 paint();raf=requestAnimationFrame(tick)
}
const wake=()=>{if(visible&&!reduced.matches&&!raf){last=0;raf=requestAnimationFrame(tick)}}
cv.addEventListener('pointerdown',e=>{grab={x:e.clientX,t:e.timeStamp};speed=0;cv.setPointerCapture(e.pointerId)})
cv.addEventListener('pointermove',e=>{
 if(!grab)return
 const move=(e.clientX-grab.x)/(R*4.6),dt=Math.max(e.timeStamp-grab.t,1)/1000
 turns=Math.max(0,turns+move);speed=speed*.6+clamp(move/dt,-2.2,2.2)*.4;grab={x:e.clientX,t:e.timeStamp}
 if(reduced.matches)paint()
})
const drop=()=>{grab=null};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop)
const rest=()=>{if(reduced.matches){cancelAnimationFrame(raf);raf=0;turns=LAYERS+.1;paint()}else wake()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(box)
new ResizeObserver(size).observe(box)
reduced.addEventListener('change',rest)
rest()
})()
