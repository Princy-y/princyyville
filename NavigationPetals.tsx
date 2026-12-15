import {useEffect,useRef} from 'react'
import {useReducedMotion} from './preferences'

export function NavigationPetals(){
 const root=useRef<HTMLDivElement>(null)
 const reduced=useReducedMotion()
 useEffect(()=>{
   if(reduced)return
   const layer=root.current!
   function scatter(event:MouseEvent){
     if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return
     const link=(event.target as Element).closest('a[href^="#"]')
     if(!link)return
     const box=link.getBoundingClientRect()
     const x=event.detail?event.clientX:box.left+box.width/2
     const y=event.detail?event.clientY:box.top+box.height/2
     layer.style.transform='translate('+x+'px,'+y+'px)'
     Array.from(layer.children).forEach((petal,i)=>{
       petal.getAnimations().forEach(a=>a.cancel())
       petal.animate([
        {transform:'translate(0,0) scale(.4)',opacity:0},
        {transform:'translate('+(i-1)*15+'px,-11px) rotate(50deg)',opacity:.95,offset:.32},
        {transform:'translate('+(i-1)*29+'px,21px) rotate(165deg)',opacity:0}
       ],{duration:540+i*45,easing:'ease-out'})
     })
   }
   document.addEventListener('click',scatter,true)
   return ()=>{document.removeEventListener('click',scatter,true);layer.getAnimations({subtree:true}).forEach(a=>a.cancel())}
 },[reduced])
 return <div ref={root} className="navPetals" aria-hidden="true"><i/><i/><i/></div>
}
