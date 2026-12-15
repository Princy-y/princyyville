import {useEffect,useRef} from 'react'
import {useMedia,useReducedMotion} from './preferences'

export function CursorParticles(){
 return <>{Array.from({length:8},(_,i)=><span key={i} className="dust">✦</span>)}
 <svg className="bloom" viewBox="-20 -20 40 40">
 {Array.from({length:6},(_,i)=><ellipse key={i} transform={'rotate('+60*i+')'} cy="-10" rx="4" ry="8" fill="#cfadee" stroke="#9662b7"/>)}
 <circle r="5" fill="#ffdf98"/></svg></>
}

export function CustomCursor(){
 const layer=useRef<HTMLDivElement>(null)
 const reduced=useReducedMotion()
 const fine=useMedia('(pointer:fine) and (hover:hover) and (not (any-pointer:coarse))')
 const enabled=fine&&!reduced
 useEffect(()=>{
   const el=layer.current
   if(!enabled||!el)return
   const html=document.documentElement
   const halo=el.querySelector<HTMLElement>('.halo')!
   const pool=el.querySelectorAll<HTMLElement>('.dust')
   const flower=el.querySelector<SVGElement>('.bloom')!
   let x=0,y=0,px=0,py=0,frame=0,slot=0,last=0,visible=false
   const place=(node:HTMLElement|SVGElement,a:number,b:number)=>{
     node.style.transform='translate3d('+a+'px,'+b+'px,0)'
   }
   const tick=()=>{
     px+=(x-px)*.26
     py+=(y-py)*.26
     place(halo,px,py)
     frame=Math.hypot(x-px,y-py)>.3?requestAnimationFrame(tick):0
   }
   function hide(){
     visible=false
     cancelAnimationFrame(frame)
     frame=0
     el!.hidden=true
     html.classList.remove('gripping')
   }
   function move(e:PointerEvent){
     if(e.pointerType!=='mouse')return hide()
     const target=e.target as Element
     const selecting=target.closest('input,textarea,[contenteditable=true],p,h2,h3,code,small,figcaption')&&!target.closest('a,button,summary')
     if(selecting||e.buttons||window.getSelection()?.type==='Range')return hide()
     el!.hidden=false
     x=e.clientX;y=e.clientY
     if(!visible){px=x;py=y;place(halo,x,y);visible=true}
     if(!frame)frame=requestAnimationFrame(tick)
     if(e.timeStamp-last<62||Math.hypot(x-px,y-py)<10)return
     last=e.timeStamp
     const dot=pool[slot++%pool.length]
     place(dot,px,py)
     dot.animate([{opacity:.9,scale:'.95'},{opacity:0,scale:'.25',translate:(slot%2?7:-7)+'px 11px'}],{duration:380,easing:'ease-out'})
   }
   function bloom(e:MouseEvent){
     if(!e.detail||window.getSelection()?.type==='Range'||(e.target as Element).closest('input,textarea,[contenteditable=true],p,h2,h3,code,small,figcaption'))return
     el!.hidden=false
     place(flower,e.clientX,e.clientY)
     flower.getAnimations().forEach(a=>a.cancel())
     flower.animate([{scale:'.2',opacity:0},{scale:'.85',opacity:.95,offset:.35},{scale:'1.35',opacity:0}],{duration:450,easing:'ease-out'})
   }
   const grip=()=>html.classList.add('gripping')
   const release=()=>html.classList.remove('gripping')
   const events=new AbortController()
   const opts={signal:events.signal,passive:true}
   html.classList.add('sprigCursor')
   document.addEventListener('pointermove',move,opts)
   document.addEventListener('click',bloom,opts)
   document.addEventListener('dragstart',grip,opts)
   document.addEventListener('dragend',release,opts)
   document.addEventListener('pointerleave',hide,opts)
   window.addEventListener('blur',hide,opts)
   window.addEventListener('scroll',hide,opts)
   return ()=>{events.abort();hide();html.classList.remove('sprigCursor')}
 },[enabled])
 return enabled?<div className="cursorFX" ref={layer} hidden aria-hidden="true"><span className="halo"/><CursorParticles/></div>:null
}
