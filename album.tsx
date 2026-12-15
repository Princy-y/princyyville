import {createContext,useContext,useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import {X} from 'lucide-react'
import {Butterfly} from './meadow'
import {Lavender} from './art'

export function PaperDialog({title,close,children}:{title:string,close:()=>void,children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null)
 useLayoutEffect(()=>{
   const node=ref.current!
   const trigger=document.activeElement
   const html=document.documentElement
   html.style.setProperty('--gutter',window.innerWidth-html.clientWidth+'px')
   node.showModal()
   return ()=>{
     node.close()
     html.style.removeProperty('--gutter')
     if(trigger instanceof HTMLElement)trigger.focus({preventScroll:true})
   }
 },[])
 return <dialog className="paperDialog" aria-label={title} ref={ref}
   onKeyDown={e=>{
     if(e.key!=='Tab')return
     const nodes=e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled),a[href]')
     const first=nodes[0],last=nodes[nodes.length-1]
     if(e.target===(e.shiftKey?first:last)){
       e.preventDefault()
       const next=e.shiftKey?last:first
       next.focus()
     }
   }}
   onCancel={e=>{e.preventDefault();close()}}
   onClick={e=>{if(e.target===ref.current)close()}}>
   <div className="sheet">
   <button className="dismiss" aria-label={'Close '+title} onClick={close}><X/></button>
   {children}</div>
 </dialog>
}

const names={lavender:'Lavender flower',paw:'Momo paw',laptop:'Coding laptop',brush:'Paintbrush',butterfly:'Little butterfly'}
type Id=keyof typeof names
const ids=Object.keys(names) as Id[]
const key='princyville.stickers.v1'
const colors=['#e4d7fa','#fad9e2','#cce6cd','#ffebbd','#dbd3fb']
function StampArt({id}:{id:Id}){
 return <span className="keepsake" style={{backgroundColor:colors[ids.indexOf(id)]}} aria-hidden="true">
 {id==='lavender'?<Lavender single/>:id==='butterfly'?<Butterfly/>:
 <svg viewBox="0 0 64 64" className="art">
 {id==='paw'?<g fill="#f5a4bd"><ellipse cx="11" cy="26" rx="6" ry="8"/><ellipse cx="25" cy="15" rx="6" ry="9"/><ellipse cx="41" cy="15" rx="6" ry="9"/><ellipse cx="54" cy="27" rx="6" ry="8"/><path d="M12 47Q32 10 53 47Q57 60 32 53Q7 61 12 47Z"/></g>
 :id==='laptop'?<><rect x="9" y="12" width="46" height="35" rx="5" fill="#bda4ec"/><path d="M26 23l-6 6 6 6m12 -12 6 6 -6 6m-4 -15 -4 18"/><path fill="#fff9ee" d="M3 46H61L55 55H9Z"/></>
 :<><path fill="#bb97e4" d="M22 37Q56 -3 59 7Q60 12 31 44Z"/><path fill="#ed9cb9" d="M30 42Q30 59 5 56Q12 51 12 44Q14 30 26 36Z"/><path d="M23 36l7 -7 8 8 -8 7Z" fill="#fff9ed"/></>}
 </svg>}
 </span>
}
const Collection=createContext({owned:[] as Id[],collect:(_id:Id)=>{},show:()=>{}})
export function StickerBook({children}:{children:ReactNode}){
 const [owned,set]=useState<Id[]>(()=>{
   try{const list=JSON.parse(localStorage.getItem(key)||'[]')
    return ids.filter(id=>Array.isArray(list)&&list.includes(id))}
   catch{return []}
 })
 const [open,show]=useState(false)
 const [notice,tell]=useState('')
 useEffect(()=>{const timer=setTimeout(()=>tell(''),2300);return ()=>clearTimeout(timer)},[notice])
 function collect(id:Id){
   if(owned.includes(id)){show(true);return}
   const next=[...owned,id]
   set(next)
   try{localStorage.setItem(key,JSON.stringify(next));tell(names[id]+' collected · '+next.length+'/5')}
   catch{tell(names[id]+' collected for this visit')}
 }
 return <Collection.Provider value={{owned,collect,show:()=>show(true)}}>
 {children}
 <output aria-live="polite" className="stickerNotice">{notice}</output>
 {open&&<PaperDialog title="Sticker album" close={()=>show(false)}>
   <div className="scrapbook"><div className="dedication"><h2>My sticker album</h2>
   <p>{owned.length} of 5 collected · {owned.length===5?'A full page!':'Look for little stamps in the illustrations.'}</p></div>
   <ul className="collection">{ids.map(id=><li key={id} className={owned.includes(id)?'found':'missing'}>
    <StampArt id={id}/>{names[id]}<span className="sr-only">{owned.includes(id)?'collected':'not collected'}</span></li>)}</ul></div>
 </PaperDialog>}
 </Collection.Provider>
}
export function Collectible({id}:{id:Id}){
 const {owned,collect}=useContext(Collection)
 const found=owned.includes(id)
 return <button type="button" className={'collect token-'+id} aria-label={found?names[id]+' collected. Open sticker album':'Collect '+names[id]}
   data-found={found} onClick={()=>collect(id)}><StampArt id={id}/></button>
}
export function AlbumButton(){
 const {show,owned}=useContext(Collection)
 return <button className="albumButton" aria-label={'Open sticker album, '+owned.length+' of 5 collected'} aria-haspopup="dialog" onClick={show}><StampArt id="paw"/><span>{owned.length}/5</span></button>
}
