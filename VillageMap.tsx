import {useLayoutEffect,useState,type CSSProperties} from 'react'
import {flushSync} from 'react-dom'
import {PaperDialog} from './album'
import {Cat,Cottage,Lavender,Prop,Tree} from './art'
import {Glasshouse} from './story'

const stops=[
 ['home','Home',12,51,23,11],['about','About me',26,21,74,17],
 ['projects','Projects',49,30,73,38],['lab','AI lab',74,20,23,35],
 ['skills','Skills',88,50,26,60],['journey','Journey',72,77,77,61],
 ['garden','Greenhouse',46,75,73,86],['contact','Contact',21,80,22,84]
] as const
function Pathway({small=false}){
 const d=small?'M23 14 C46 6 49 24 74 19 S97 46 73 41 S39 48 23 38 S8 69 26 63 S57 68 77 64 S92 98 73 89 S40 96 22 87':'M12 56 C5 30 20 38 26 27 S36 44 49 36 S61 15 74 26 S98 28 88 56 S80 64 72 83 S54 67 46 81 S34 74 21 86'
 return <svg className={small?'routeMap narrow':'routeMap wide'} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <path fill="#d6dfb5" stroke="#9ba780" strokeWidth=".3" d="M4 49Q2 25 19 18T43 16T65 10Q90 1 94 35Q101 59 87 78T51 90Q21 104 10 83Q0 71 4 49Z"/>
 <path fill="#b6d1a1" d="M5 44Q21 45 30 33T54 34Q73 41 92 27Q94 54 82 61T41 63Q19 70 5 59Z"/>
 <path fill="#a4d4d9" stroke="#79a9b9" strokeWidth=".35" d="M55 9 C48 27 67 32 54 46 Q39 53 50 68T40 94L34 94Q54 83 44 69T51 43C64 34 44 21 54 9Z"/>
 <path d={d} fill="none" stroke="#cfac7d" strokeWidth="4.1" strokeLinecap="round"/>
 <path d={d} fill="none" stroke="#fff0ca" strokeWidth="3.4" strokeLinecap="round"/>
 <path d={d} fill="none" stroke="#bc936e" strokeWidth=".32" strokeDasharray=".9 1.2"/>
 </svg>
}
function Landmark({id,i}:{id:string,i:number}){
 if(id==='garden')return <div className="mapGlass"><Glasshouse/></div>
 if(id==='contact')return <Prop kind="mail"/>
 if(id==='home')return <Cat/>
 return <Cottage n={i}/>
}
export function VillageMap({current,close}:{current:string,close:()=>void}){
 useLayoutEffect(()=>{document.querySelector<HTMLAnchorElement>('.atlas [aria-current]')?.focus({preventScroll:true})},[])
 const [wish,setWish]=useState(false)
 const here=stops.find(([id])=>id===current)?.[0]??'home'
 return <PaperDialog title="Village map" close={close}>
 <div className="parchment" onKeyDown={event=>{
   const direction=['ArrowRight','ArrowDown'].includes(event.key)?1:['ArrowUp','ArrowLeft'].includes(event.key)?-1:0
   if(!direction)return
   const links=Array.from(event.currentTarget.querySelectorAll('a'))
   const index=links.indexOf(document.activeElement as HTMLAnchorElement)
   event.preventDefault()
   links[(index+direction+links.length)%links.length].focus()
 }}>
 <div className="mapTitle"><Lavender/><h2>Village map</h2><Lavender/></div>
 <div className="atlas">
 <Pathway/><Pathway small/>
 {[[6,24],[38,48],[62,42],[92,78],[33,68],[82,34],[11,77]].map(([x,y],i)=>
  <div key={x} className="copse" style={{left:x+'%',top:y+'%'}}>{i%3?<Tree/>:<Lavender/>}</div>)}
 {stops.map(([id,label,x,y,sx,sy],i)=>{
   const link=<a key={id} className="landmark" aria-current={id===here?'location':undefined}
     style={{'--x':x+'%','--y':y+'%','--sx':sx+'%','--sy':sy+'%'} as CSSProperties}
     href={'#'+id} onClick={e=>{
       if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
       flushSync(close)
       const target=document.getElementById(id)
       if(target){target.tabIndex=-1;target.focus({preventScroll:true})}
     }}>
     <Landmark id={id} i={i}/><span>{id===here&&<b aria-hidden="true">✿ </b>}{label}</span>
   </a>
   return link
 })}
 <button className="wishWell" aria-label="Make a wish" onClick={()=>setWish(!wish)}>
 <svg className="art" viewBox="0 0 100 85" aria-hidden="true">
 <path fill="#d3c4ea" d="M43 34h14l5 35H38Z"/>
 <path fill="#abdada" d="M8 57h84q-7 23-42 23T8 57ZM26 25h48q-3 16-24 16T26 25Z"/>
 <path d="M49 24Q40 0 30 12M51 24Q58 0 69 12M29 28Q14 27 18 47M71 28Q86 27 82 47"/>
 </svg></button>
 </div>
 <div className="legend" aria-live="polite">{wish?'One wish tucked away in the fountain!':'✿  You are here · '+stops.find(([id])=>id===here)?.[1]}</div>
 </div></PaperDialog>
}
