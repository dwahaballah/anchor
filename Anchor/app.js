const $=s=>document.querySelector(s),hero=$('#hero'),modal=$('dialog'),header=$('header')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function scrollHeader(){header.classList.toggle('dark',scrollY>50)}
scrollHeader();addEventListener('scroll',scrollHeader)
function toggleMenu(on){header.classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'Close ×':'Menu ☰'}
$('#menu').onclick=()=>toggleMenu(!header.classList.contains('open'))
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function videoState(){
 $('#pause').textContent=hero.paused?'▶︎':'Ⅱ'
 $('#pause').setAttribute('aria-label',hero.paused?'Play background video':'Pause background video')
}
hero.onplay=hero.onpause=videoState
videoState()

$('#pause').onclick=()=>hero.paused?hero.play():hero.pause()
let resume=false
function show(title,body){
 resume=!hero.paused;hero.pause()
 $('#detail').innerHTML=title?'<div class="copy"><small>Design preview</small><h2>'+title+'</h2>'+body+'</div>':body
 modal.showModal();modal.scrollTop=0;if(!reduced)gsap.fromTo(modal,{y:35,opacity:0},{y:0,opacity:1,duration:.45})
}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{$('#detail').replaceChildren();if(resume)hero.play()}
$('#play').onclick=()=>show('','<video autoplay controls playsinline src="assets/hero.mp4"></video>')
$('#values').onclick=()=>show('About Anchor','<h3>Our mission</h3><p>Bring design teams and site crews together to build spaces that work for the people who use them.</p><h3>Our vision</h3><p>Build lasting relationships with clients who return to us for their next project.</p><h3>Our standards</h3><p>Safe sites, clear schedules and quality checks at each handover.</p>')
$('#jobs').onclick=()=>show('Careers','<p>Open roles, requirements and application details will appear here once confirmed.</p>')
$('#message').onclick=()=>show('Project enquiry','<p>Preview only. Messages are not sent or saved.</p><label>Name<input autocomplete="off"></label><label>Email<input type="email" autocomplete="off"></label><label>Project details<textarea rows="4"></textarea></label><button class="line" disabled>Send message (preview only)</button>')
const services=[['General construction',2219024,'Site preparation, foundations and structural work through to the building envelope.'],['Interior fit-out',1571460,'Partitions, flooring, joinery and finishes for residential and commercial interiors.'],['Project coordination',416405,'Planning site activities, coordinating trades and checking work before handover.']]
function service(n){
 $('#options').innerHTML=services.map(([name,id,text],i)=>'<button aria-expanded="'+(n===i)+'">'+name+(i===n?' −':' +')+'</button>'+(n===i?'<p>'+text+'</p>':'')).join('')
 const img=$('#serviceImage');img.src='assets/'+services[n][1]+'.jpg';img.alt=services[n][0];document.querySelectorAll('#options button').forEach((b,j)=>{b.dataset.num='0'+(j+1);b.innerHTML=services[j][0]+'<span>'+(j===n?'−':'+')+'</span>'})
 $('#options').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{service(i);if(!reduced){gsap.fromTo(img,{clipPath:"inset(0 100% 0 0)",scale:1.09},{clipPath:"inset(0 0% 0 0)",scale:1,duration:.75,ease:"power3.out"});gsap.from("#options p",{opacity:0,y:8})};$('#options').querySelectorAll('button')[i].focus({preventScroll:true})})
}
service(0)
const projects=[['Garden villa','Villas',1600585,'Stone cladding, terrace paving and interior finishing for a private home overlooking a garden.',1571460],['The dining room','Restaurants',1517248,'Custom seating, timber ceilings and lighting for a restaurant dining space.',941861],['Glass towers','Commercial',1486406,'Glazing, exterior panels and entrance detailing for a commercial building.',1518005]]
const articles=[['Before the concrete pour',2219024,'Check the drawings against the formwork, verify the reinforcement and agree on access for the crew. A short walk-through helps the team spot missing openings before the concrete arrives.'],['Reading a finish sample',1571460,'View the sample beside the materials it will touch. Compare it in daylight and under the planned lighting before signing off the finish.'],['Planning a handover',416405,'Walk through the space room by room. Record outstanding items with a location, a photograph and a responsible trade, then schedule a final inspection.']]
function source(id){return 'assets/'+id+'.jpg'}
function imageTag(id){return '<img src="'+source(id)+'" alt="">'}
function card(parent,title,id,label,action){
 const b=document.createElement('button');b.innerHTML='<figure>'+imageTag(id)+'</figure><span>'+label+'</span><b>'+title+' ↗︎</b>';b.onclick=action;$(parent).append(b)
}
function filter(type){
 $('#gallery').replaceChildren()
 $('#filters').querySelectorAll('button').forEach(b=>{b.classList.toggle('active',b.textContent===type);b.setAttribute('aria-pressed',b.textContent===type)})
 projects.forEach(([title,category,id,desc,extra])=>{if(type==='All'||type===category)card('#gallery',title,id,category,()=>show(title,'<p>'+category+' · Illustrative project</p><p>'+desc+'</p>'+imageTag(id)+imageTag(extra)))})
}
for(const type of ['All',...new Set(projects.map(p=>p[1]))]){
 const b=document.createElement('button');b.textContent=type;b.onclick=()=>{filter(type);if(!reduced)gsap.from("#gallery button",{opacity:0,y:20,stagger:.09,duration:.5})};$('#filters').append(b)
}
filter('All')
articles.forEach(([title,id,text])=>card('#articles',title,id,'Site notes',()=>show(title,imageTag(id)+'<p>'+text+'</p>')))

const chapters=[['Residential','Residential construction','living.'],['Hospitality','Restaurant fit-out','gathering.'],['Commercial','Commercial construction','work.']]
let current=-1
const steps=chapters.map(([title],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>0'+(i+1)+'</b>'+title+'<i></i>'
 b.onclick=()=>{hero.currentTime=i*7+.04;sync()}
 $('.steps').append(b)
 return b
})
function sync(){
 const i=Math.min(2,Math.floor(hero.currentTime/7))
 if(current!==i){
  $('#chapter').textContent=chapters[i][1];$('#word').textContent=chapters[i][2]
  if(current!==-1&&!reduced){
    gsap.fromTo('#word,#chapter',{y:18,opacity:0,clipPath:'inset(0 0 100% 0)'},{y:0,opacity:1,clipPath:'inset(0 0 0% 0)',duration:.75,overwrite:true,ease:'power3.out'})
    gsap.fromTo(hero,{opacity:.52},{opacity:1,duration:.75,overwrite:'auto'})
  }
  current=i
  steps.forEach((b,k)=>b.setAttribute('aria-current',k===i))
 }
 steps.forEach((b,j)=>b.lastChild.style.transform='scaleX('+Math.max(0,Math.min(1,hero.currentTime/7-j))+')')
}
sync()
hero.addEventListener('seeked',sync)
gsap.ticker.add(()=>{if(!hero.paused)sync()})
let active=0
function feature(index,direction=1){
 active=(index+projects.length)%projects.length
 const [title,category,id,desc]=projects[active]
 const old=$('#scenes').lastElementChild
 const frame=new Image();frame.src=source(id);frame.alt=title;frame.draggable=false
 $('#scenes').append(frame)
 $('#name').textContent=title;$('#scope').textContent=desc;$('#kind').textContent='Featured project  /  '+category
 $('#position').textContent='0'+(active+1)+'   /   0'+projects.length
 $('#view').onclick=()=>$('#gallery').children.length===3?$('#gallery').children[active].click():show(title,'<p>'+category+' · Illustrative project</p><p>'+desc+'</p>'+imageTag(id)+imageTag(projects[active][4]))
 if(!old||reduced){old?.remove();return}
 gsap.fromTo(frame,{clipPath:direction===1?'inset(0 0 0 100%)':'inset(0 100% 0 0)',scale:1.12},{clipPath:'inset(0 0% 0 0%)',scale:1,duration:1.05,ease:'power3.inOut',onComplete:()=>old.remove()})
 gsap.fromTo('.story>*',{opacity:0,y:26},{opacity:1,y:0,stagger:.065,duration:.65,overwrite:true,ease:'power2.out'})
}
feature(0)
$('#next').onclick=()=>feature(active+1)
$('#prev').onclick=()=>feature(active-1,-1)
function swipe(el,handler){
 let start
 el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
 el.addEventListener('touchend',e=>{if(!start)return;const p=e.changedTouches[0],dx=p.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(p.clientY-start.clientY)*1.5)handler(dx<0?1:-1)},{passive:true})
}
swipe($('#projects'),d=>feature(active+d,d))
swipe($('#home'),d=>steps[(current+d+3)%3].click())
document.addEventListener('keydown',e=>{
 if(modal.open||!['ArrowRight','ArrowLeft'].includes(e.key))return
 const d=e.key==='ArrowRight'?1:-1
 if(scrollY<innerHeight/2)steps[(current+d+3)%3].click()
 else if(Math.abs($('#projects').getBoundingClientRect().top)<innerHeight*.55)feature(active+d,d)
})
function markers(){
 const y=scrollY+innerHeight*.35
 $('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
 document.querySelectorAll('nav a').forEach(link=>{
  const item=$(link.hash)
  link.classList.toggle('current',y>=item.offsetTop&&y<(link.hash==='#projects'?$('#news').offsetTop:item.offsetTop+item.offsetHeight))
 })
}
markers();addEventListener('scroll',markers,{passive:true})
if(!reduced){
 gsap.registerPlugin(ScrollTrigger)
 const curtain=$('#curtain')
 if(scrollY<30&&!location.hash){
  curtain.hidden=false
  gsap.timeline({defaults:{ease:'power3.out'}})
   .from('#curtain .logo',{opacity:0,scale:.83,duration:.55})
   .from('#curtain i',{scaleX:0,duration:.68},0)
   .to(curtain,{yPercent:-100,duration:.85,ease:'power3.inOut',onComplete:()=>curtain.hidden=true},.68)
   .call(()=>hero.play().catch(videoState),[],1)
   .from('header',{opacity:0,y:-35,duration:.8},1.1)
   .from('.intro>*',{opacity:0,y:45,stagger:.1,duration:.8},1.12)
   .from('.deck,.scroll',{opacity:0,y:16,duration:.75},1.45)
 }else hero.play().catch(videoState)
 gsap.to(hero,{yPercent:18,scale:1.08,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}})
 gsap.utils.toArray('.architect,.mask').forEach(el=>{
  gsap.from(el,{clipPath:'inset(0 0 100% 0)',duration:1.15,ease:'power3.inOut',scrollTrigger:{trigger:el,start:'top 90%'}})
 })
 gsap.fromTo('.architect img',{scale:1.21,yPercent:-7},{scale:1.21,yPercent:7,ease:'none',scrollTrigger:{trigger:'.architect',scrub:true,start:'top bottom',end:'bottom top'}})
 for(const sel of ['#about>div>*','.process li','#services>div>*','.story>*','#portfolio>small,#portfolio>h2','#news>small,#news>h2','#articles button','#contact>h2,#contact>.line']){
  gsap.from(sel,{opacity:0,y:34,stagger:.1,duration:.8,ease:'power3.out',scrollTrigger:{trigger:$(sel),start:'top 94%'},clearProps:'opacity,transform'})
 }
 gsap.from('#scenes',{scale:1.16,ease:'none',scrollTrigger:{trigger:'#projects',start:'top bottom',end:'center center',scrub:true}})
 document.fonts.ready.then(()=>ScrollTrigger.refresh())
}
