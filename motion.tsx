import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useAnimate} from 'framer-motion/mini'
import {Cat} from './art'
import {useMedia,useReducedMotion} from './preferences'

gsap.registerPlugin(ScrollTrigger)

// Attach effects to existing artwork so flex, grid and SVG geometry stay intact.
function useSequence(setup:()=>void){
 const reduced=useReducedMotion()
 useLayoutEffect(()=>{
   if(reduced)return
   const ctx=gsap.context(setup,document.querySelector('main')!)
   return ()=>ctx.revert()
 },[reduced,setup])
}

function reveals(){
 const group=(trigger:Element,selector?:string,from:gsap.TweenVars={y:16},delay=0)=>{
   const nodes=selector?trigger.querySelectorAll(selector):trigger
   if(!nodes || (nodes instanceof NodeList&&!nodes.length))return
   gsap.from(nodes,{...from,opacity:0,delay,duration:.55,ease:'power2.out',stagger:.09,
     clearProps:'opacity,transform',scrollTrigger:{trigger,start:'top 85%',once:true}})
 }
 const book=document.querySelector('.book')!
 group(book,undefined,{y:24,rotationY:-7,transformPerspective:1100})
 group(book,'.portrait>span',{y:8},.35)
 for(const s of ['.hobbies','#projects>h2','#lab','.toolbench','#journey>h2','.cafe','#garden h2','.pageNote','.letter']){
   document.querySelectorAll(s).forEach(node=>group(node))
 }
 document.querySelectorAll('article').forEach((node,i)=>{
   group(node,'figure',{x:i%2?26:-26})
   group(node,'.description',{x:i%2?-18:18},.08)
 })
 const skills=document.querySelector('#skills .split>div:last-child')!
 group(skills,'.drawer')
 const growth=gsap.timeline({scrollTrigger:{trigger:'.plants',start:'top 85%',once:true}})
 growth.from('.plants .stalk',{scaleY:.08,transformOrigin:'50% 100%',duration:.65,stagger:.1,ease:'power2.out'})
   .from('.plants .buds',{scale:0,opacity:0,transformOrigin:'50% 95%',duration:.45,stagger:.1,ease:'back.out(1.4)'},.46)
 gsap.fromTo('.post .envelope',{x:12,y:9},{x:-4,y:-3,duration:.8,ease:'power2.out',
   scrollTrigger:{trigger:'.post',start:'top 85%',once:true}})
 for(const key of ['.sketch .pencilLine','.display .veins','.note path']){
   const path=document.querySelector<SVGPathElement>(key)!
   const length=path.getTotalLength()
   gsap.fromTo(path,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,
    duration:1,delay:.25,ease:'power2.out',scrollTrigger:{trigger:path.closest('svg'),start:'top 90%',once:true}})
 }
 group(document.querySelector('#lab')!,'figcaption',{y:8},.45)
}
export function ScrollReveal(){
 useSequence(reveals)
 return null
}

function borders(){
 document.querySelectorAll<HTMLElement>('.seam').forEach(seam=>{
   const peek=seam.querySelector('.peek .kitten')
   if(peek)gsap.fromTo(peek,{yPercent:69},{yPercent:0,duration:.55,ease:'back.out(1.3)',
     scrollTrigger:{trigger:seam,start:'top 94%',toggleActions:'play none none reverse'}})
   const hem=seam.querySelector('.hem')!
   const line=hem.querySelector<SVGPathElement>('path:last-child')!
   const length=line.getTotalLength()
   const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
     trigger:seam,start:'clamp(top 103%)',end:'clamp(top 47%)',scrub:true
   }})
   tl.fromTo(seam.querySelector('.edge'),{scaleY:.72,transformOrigin:'50% 100%'},{scaleY:1.12,duration:1},0)
     .fromTo(hem,{y:9,x:-9},{y:-7,x:5,duration:1},0)
     .fromTo(line,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,duration:.58},.12)
 })
}
function layers(){
 borders()
 const hero=document.querySelector('.hero')!
 const tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}})
 tl.to(hero,{'--sky-shift':'20px','--hill-shift':'38px','--herb-shift':'56px',ease:'none'})
}
export function ParallaxLayer(){
 useSequence(layers)
 return null
}

function trail(){
 const stops=Array.from(document.querySelectorAll<HTMLElement>('.route li'))
 stops.forEach((stop,i)=>{
   const marker=stop.querySelector('.waypoint')!
   gsap.from(stop.querySelectorAll('.waypoint,div'),{opacity:0,y:14,duration:.5,stagger:.08,
    ease:'power2.out',clearProps:'opacity,transform',scrollTrigger:{trigger:stop,start:'center 83%',once:true}})
   if(i===stops.length-1)return
   const path=stop.querySelectorAll<SVGPathElement>('.trail mask path')
   gsap.fromTo(path,{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDashoffset:0,ease:'none',
    scrollTrigger:{trigger:marker,start:'center 83%',endTrigger:stops[i+1],end:'center 83%',scrub:true}})
 })
}
export function AnimatedTimeline(){
 useSequence(trail)
 return null
}

export function LavenderScrollProgress(){
 const root=useRef<SVGSVGElement>(null)
 const wide=useMedia('(min-width: 1120px)')
 const reduced=useReducedMotion()
 useEffect(()=>{
   const svg=root.current
   if(!svg)return
   const stem=svg.querySelector('path')!
   const steps=svg.querySelectorAll('g')
   let frame=0
   function update(){
     frame=0
     const total=document.documentElement.scrollHeight-innerHeight
     const p=total>0?Math.max(0,total-scrollY<=1?1:scrollY/total):1
     stem.style.strokeDashoffset=String(1-p)
     steps.forEach((part,i)=>{
       const amount=Math.max(0,Math.min(1,(p-[.14,.31,.49,.62,.73,.83,.92][i])*13))
       part.style.opacity=String(amount)
       part.style.scale=String(amount)
     })
   }
   function queue(){if(!frame)frame=requestAnimationFrame(update)}
   const ro=new ResizeObserver(queue)
   ro.observe(document.body)
   ro.observe(document.documentElement)
   window.addEventListener('scroll',queue,{passive:true})
   window.addEventListener('resize',queue)
   update()
   return ()=>{ro.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)}
 },[wide,reduced])
 if(!wide||reduced)return null
 return <svg ref={root} className="growth" viewBox="0 0 44 164" aria-hidden="true">
   <rect x="1" y="1" width="42" height="162" rx="21" fill="#fffaf0" stroke="#aa91c1"/>
   <polyline points="23,158 20,103 23,12" stroke="#d7d5bb" strokeWidth="2" strokeDasharray="2 4" fill="none"/>
   <ellipse cx="23" cy="152" rx="6" ry="4" fill="#87b17d"/>
   <path d="M23 154Q16 103 23 12" pathLength="1" strokeDasharray="1" stroke="#527e65" strokeWidth="3" fill="none"/>
   <g><path d="M21 136Q3 129 3 108Q15 110 21 136Z"/></g>
   <g><path d="M20 112Q21 89 40 83Q37 102 20 112Z"/></g>
   <g><path d="M20 84Q6 73 7 57Q20 64 20 84Z"/></g>
   {[59,43,27].map(y=><g key={y} fill="#c4a2e6" stroke="#70528b"><path d={'M22 '+y+'q-19 -8 -13 -18q6 -3 13 8q10 -12 14 -7q3 9 -14 17Z'}/></g>)}
   <g fill="#d9b7f5" stroke="#70528b"><ellipse cx="23" cy="12" rx="5" ry="10"/></g>
 </svg>
}

export function MomoInteractions({talk}:{talk:()=>void}){
 const [mood,setMood]=useState(0)
 const [heart,animate]=useAnimate()
 const reduced=useReducedMotion()
 function greet(){
   talk()
   setMood(n=>(n+1)%3)
   if(!reduced)animate(heart.current,{opacity:[0,1,1,0],transform:['translateY(0) scale(.4)','translateY(-40px) scale(1.1)']},{duration:.8})
 }
 return <button className="momo" aria-label="Talk to Momo" onClick={greet} onKeyDown={e=>{
     if(e.key==='Tab'&&!e.shiftKey){
       const first=document.querySelector<HTMLAnchorElement>('.routes a')
       if(first){e.preventDefault();first.focus({preventScroll:true})}
     }
   }}>
   <Cat expression={["open","wink","happy"][mood]}/>
   <span aria-hidden="true" style={{opacity:0}} ref={heart}>♥</span>
 </button>
}

export function currentLocation(){
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)return 'contact'
 const line=Math.max(innerHeight*.34,document.querySelector('header')!.getBoundingClientRect().bottom+16)
 const nodes=document.querySelectorAll<HTMLElement>('main>section,#lab')
 return Array.from(nodes).reverse().find(node=>node.getBoundingClientRect().top<=line)?.id||'home'
}

export function usePageMotion(){
 const [active,setActive]=useState('')
 useLayoutEffect(()=>{
   const header=document.querySelector('header')!
   const row=header.querySelector('.row')!
   // A synchronous refresh briefly resets scroll position. Wait for native
   // fragment navigation to settle after a menu or case study changes height.
   let pending=0
   const deferRefresh=()=>{
     clearTimeout(pending)
     pending=window.setTimeout(()=>{
       pending=0
       if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ScrollTrigger.refresh()
     },180)
   }
   const scrolling=()=>{if(pending)deferRefresh()}
   window.addEventListener('scroll',scrolling,{passive:true})
   const refresh=()=>{
     if(!row.querySelector('.expanded'))document.documentElement.style.setProperty('--offset',row.clientHeight+10+'px')
     deferRefresh()
   }
   const size=new ResizeObserver(refresh)
   size.observe(document.querySelector('main')!)
   size.observe(header)
   const chapters=Array.from(document.querySelectorAll<HTMLElement>('main>section'))
   const ambient=new IntersectionObserver(entries=>entries.forEach(entry=>{
     entry.target.classList.toggle('resting',!entry.isIntersecting)
   }))
   chapters.forEach(el=>ambient.observe(el))
   const section=()=>setActive(currentLocation())
   let nav:IntersectionObserver
   function watch(){
     nav?.disconnect()
     nav=new IntersectionObserver(section,{rootMargin:'-'+innerHeight*.34+'px 0px -'+innerHeight*.65+'px 0px'})
     chapters.forEach(el=>nav.observe(el))
     nav.observe(document.getElementById('lab')!)
     section()
   }
   watch()
   const bottom=new IntersectionObserver(section,{threshold:[0,1]})
   bottom.observe(document.querySelector('#contact')!)
   window.addEventListener('resize',watch)
   window.addEventListener('scrollend',section)
   return ()=>{
     clearTimeout(pending);window.removeEventListener('scroll',scrolling);size.disconnect();ambient.disconnect();nav.disconnect();bottom.disconnect()
     window.removeEventListener('resize',watch);window.removeEventListener('scrollend',section)
     document.documentElement.style.removeProperty('--offset')
   }
 },[])
 return active
}

// Each stop is an existing illustration. Keep travel inside its local artwork
// instead of sending a floating character across text or controls.
function journeyStops(){
 const stops=[
   ['.hero','.momo','code'],['#about','.draw','draw'],
   ['#projects','.projectMomo','code'],['#lab','.lab','lab'],
   ['#skills','.helper','tools'],['#journey','.friend','cafe'],
   ['#garden','.garden','garden'],['#contact','.mail','mail']
 ]
 const main=document.querySelector('main')!
 stops.forEach(([section,pose,action],i)=>{
   const trigger=main.querySelector(section)!
   const actor=trigger.querySelector(pose)!
   const arrive=()=>{main.dataset.momo=action}
   ScrollTrigger.create({trigger,start:'clamp(top 58%)',onEnter:arrive,onLeaveBack:()=>{main.dataset.momo=stops[Math.max(0,i-1)][2]}})
   gsap.fromTo(actor,{'--travel-x':(i%2?16:-16)+'px','--travel-y':'10px','--tilt':(i%2?7:-7)+'deg'},
     {'--travel-x':'0px','--travel-y':'0px','--tilt':'0deg',ease:'power2.out',
      scrollTrigger:{trigger:i?actor.parentElement:trigger,start:'clamp(top 98%)',end:'clamp(center 53%)',scrub:true}})
 })
 return ()=>{delete main.dataset.momo}
}
function useButterflies(){
 const enabled=useMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
 useEffect(()=>{
   if(!enabled)return
   const bugs=Array.from(document.querySelectorAll<SVGGElement>('.flight'))
   let frame=0,x=0,y=0
   function move(e:PointerEvent){
     if(e.pointerType!=='mouse')return
     x=e.clientX;y=e.clientY
     if(frame)return
     frame=requestAnimationFrame(()=>{
       frame=0
       for(const bug of bugs){
         if(bug.closest('.resting'))continue
         const rect=bug.parentElement!.getBoundingClientRect()
         const dx=rect.left+rect.width/2-x,dy=rect.top+rect.height/2-y
         const distance=Math.hypot(dx,dy)
         const push=Math.max(0,1-distance/95)*24
         bug.style.translate=push?dx/Math.max(1,distance)*push+'px '+(dy/Math.max(1,distance)*push-9)+'px':''
       }
     })
   }
   window.addEventListener('pointermove',move,{passive:true})
   return ()=>{window.removeEventListener('pointermove',move);cancelAnimationFrame(frame);bugs.forEach(b=>b.style.translate='')}
 },[enabled])
}

export function MomoJourney(){
 useButterflies()
 useSequence(journeyStops)
 return null
}
