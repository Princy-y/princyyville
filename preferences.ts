import {useSyncExternalStore,useMemo} from 'react'

export function useMedia(query:string){
 const media=useMemo(()=>window.matchMedia(query),[query])
 const subscribe=useMemo(()=>(fn:()=>void)=>{
   media.addEventListener('change',fn)
   return ()=>media.removeEventListener('change',fn)
 },[media])
 return useSyncExternalStore(subscribe,()=>media.matches)
}
export const useReducedMotion=()=>useMedia('(prefers-reduced-motion: reduce)')
