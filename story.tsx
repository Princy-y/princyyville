import {useState,type ReactNode} from 'react'
import {Cat,Lavender} from './art'

const lilac='#cbb7e8',pink='#f5b9cb',cream='#fff9ed',mint='#acd7bf',gold='#ffdb92'

type Activity='draw'|'lab'|'garden'|'mail'|'cafe'
export function MomoButton({children,className}:{children:ReactNode,className:string}){
 const [beat,react]=useState(0)
 return <button className={className} aria-label="Say hi to Momo" onClick={()=>react(n=>n+1)}>
   {children}{beat>0&&<span key={beat} aria-hidden="true" className="tinyHeart">♥</span>}
 </button>
}

export function Momo({doing}:{doing:Activity}){
 const [beat,react]=useState(0)
 const side=doing==='draw'||doing==='garden'
 return <svg className={'art friend '+doing} viewBox="0 0 210 164" role="button" tabIndex={0} aria-label="Say hi to Momo" onClick={()=>react(n=>n+1)}
 onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();react(n=>n+1)}}}>
 {beat>0&&<path key={beat} className="tinyHeart" fill={pink} d="M173 40Q138 14 162 11Q170 10 173 18C190 -3 207 20 173 40Z"/>}
 <path fill={cream} d="M68 135C25 164 9 111 27 108Q38 106 37 120Q39 131 65 114"/>
 <path fill={cream} d="M72 77Q47 100 55 141Q46 158 84 152L129 153Q152 157 144 137Q149 95 122 79Z"/>
 <path fill={lilac} d="M62 79Q96 91 137 77L136 92Q99 111 61 91Z"/>
 <g transform={side?'rotate(10 102 75)':'rotate(-5 100 80)'}>
 <svg x="35" y="5" width="127" height="93"><Cat mini expression={doing==='cafe'||doing==='mail'?'happy':doing==='garden'?'wink':'open'}/></svg>
 {doing==='lab'&&<g fill="#b4e4eb" fillOpacity=".52"><rect x="54" y="38" width="38" height="29" rx="11"/><rect x="103" y="38" width="38" height="29" rx="11"/><path d="M93 48h10M54 48H44m97 0h12"/></g>}
 {doing==='garden'&&<><path fill={gold} d="M67 35Q69 -18 124 13Q132 18 132 34Z"/><ellipse fill={gold} cx="100" cy="34" rx="65" ry="9"/><path d="M71 22q29 -5 57 0" stroke="#ac7cab" strokeWidth="6"/></>}
 </g>
 {doing==='mail'&&<g transform="rotate(-9 103 124)"><rect x="55" y="97" width="97" height="56" fill={cream} rx="4"/><path d="M56 100l47 31 47 -31"/><path fill={pink} d="M104 140Q82 123 96 120L103 123Q116 113 116 127Z"/></g>}
 {doing==='lab'&&<><path fill="#e0f6ff" d="M121 87h25v27l20 32q4 10 -9 10h-50q-12 0 -6 -11l20 -31Z"/><path fill={mint} d="M111 129q8 -5 18 0t26 0l11 17q4 10 -9 10h-50q-12 0 -6 -11Z"/><g fill={mint}><circle cx="132" cy="77" r="4"/><circle cx="149" cy="60" r="5"/><circle cx="169" cy="40" r="7"/></g></>}
 {doing==='draw'&&<><path fill={cream} d="M36 140L163 135L194 161L52 162Z"/><path fill={gold} d="M104 150L111 132L171 73L183 85L124 143Z"/><path fill={pink} d="M163 81L174 70L186 82L175 93Z"/><path d="M66 151q6 -7 15 0t20 0"/></>}
 {doing==='garden'&&<><path fill={mint} d="M104 118C74 82 61 150 100 140L100 127Q81 127 99 113L111 150H158L191 108L183 101L149 127V107H99Z"/><path fill={lilac} d="M176 103l7 -10 17 16 -10 6Z"/></>}
 {doing==='cafe'&&<><path fill={pink} d="M125 106q42 -8 30 20q-5 10 -27 9L126 125Q153 121 128 116ZM75 102H135Q135 154 105 153Q75 154 75 102Z"/><ellipse cx="105" cy="102" rx="30" ry="6" fill="#b77c56"/><path className="steam" d="M159 93q14 -8 6 -17t6 -15M174 98q17 -5 10 -17"/></>}
 <ellipse cx={side?78:65} cy="119" rx="12" ry="10" fill={cream}/>
 <ellipse cx={doing==='lab'?145:133} cy={doing==='draw'?113:119} rx="12" ry="10" fill={cream}/>
 </svg>
}

export function Glasshouse(){
 return <svg className="art glass" viewBox="0 0 460 330" preserveAspectRatio="none" aria-hidden="true">
 <path fill="#d8eee2" d="M22 312L19 121L228 18L441 119L439 313Z"/>
 <path stroke="#92bba3" d="M231 25L115 126V310M230 27L346 124V310M230 26V312M25 126H438"/>
 <path stroke="white" strokeWidth="6" d="M50 186l24 -32m-9 44 29 -40M378 182l18 -26m-5 39 29 -41"/>
 <path fill="#89b6a3" d="M7 119L230 5L453 117L446 129L230 21L13 131ZM11 311H448V328H11Z"/>
 <circle cx="230" cy="77" r="25" fill={cream}/>
 <path fill={pink} d="M230 91C190 61 229 58 230 72C241 54 262 70 230 91Z"/>
 </svg>
}

export function Edge({peek=false,kind="brook"}:{peek?:boolean,kind?:"brook"|"lane"|"garden"}){
 return <div className="seam">
 {peek&&<MomoButton className="peek"><span className="kitten"><Cat mini/><svg className="art toes" viewBox="0 0 100 22" aria-hidden="true">
 {[24,76].map(x=><g key={x} className="littlePaw"><ellipse cx={x} cy="11" rx="12" ry="9" fill={cream}/><path d={'M'+(x-3)+' 17v-4m6 4v-4'} strokeWidth="1.7"/></g>)}
 </svg></span></MomoButton>}
 <svg className="edge" viewBox="0 0 1000 50" preserveAspectRatio="none" aria-hidden="true">
 {kind==='brook'?<>
 <path fill="var(--ridge)" d="M0 14Q71 -14 197 24T523 24Q687 -6 1000 34V51H0Z"/>
 <path fill="var(--lawn)" d="M0 38Q220 2 402 39Q557 61 802 26Q939 7 1000 25V51H0Z"/>
 <path fill="var(--paper)" d="M0 50Q390 16 475 43Q676 67 1000 38V52H0Z"/>
 </>:kind==='lane'?<>
 <path fill="var(--lawn)" d="M0 34Q122 -5 255 29T550 35Q671 43 790 24T1000 39V50Q820 34 618 49T0 50Z"/>
 <path fill="var(--lane)" d="M116 25C402 60 635 -13 945 34C641 6 413 76 116 25"/>
 <path fill="none" stroke="var(--stone)" strokeWidth="2" strokeDasharray="6 7" d="M174 31C408 59 665 -9 914 32"/>
 </>:<path fill="var(--lawn)" d="M0 44Q83 21 270 39Q350 46 523 32Q768 -1 1000 30V50Q733 31 566 44T0 44Z"/>}
 { [92,260,706,747,941].map(x=><path key={x} transform={'translate('+x+' 35)'} d="M-5 0l-4-6M0 0l2-10M5 0l6-5" stroke="var(--leafmark)" strokeWidth="1.8" fill="none"/> )}
 </svg><span className="verge"><Lavender/><Lavender/></span><svg viewBox="0 0 200 60" className="art hem" aria-hidden="true"><path fill="var(--hedge)" d="M4 49Q12 22 39 36Q46 6 78 24Q96 -9 120 25Q159 12 162 37Q183 24 195 51Q105 38 4 49Z"/><path stroke="var(--leafmark)" d="M55 34l-5 -6m12 4 6 -5m33 4 -5 -10m12 10 6 -7m29 11 4 -5"/></svg></div>
}

export function Stamp(){
 return <svg viewBox="0 0 112 90" className="stamp art" aria-hidden="true">
 <path strokeWidth="2" d="M4 38q10 -6 20 0t23 0M4 48q10 -6 20 0t23 0M4 58q10 -6 20 0t23 0"/>
 <path strokeDasharray="4 4" strokeWidth="6" fill={lilac} stroke={lilac} d="M47 7h55v73H47Z"/>
 <path strokeWidth="2" d="M51 12h47v63H51Z"/>
 <path fill={cream} d="M75 60C38 33 70 26 75 39C85 23 107 38 75 60Z"/>
 </svg>
}
