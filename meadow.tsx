import {useState,useId,type ReactNode} from 'react'
import {Cat, Lavender, Prop} from './art'
import {profile} from './data'
import {Momo,MomoButton} from './story'

const lilac='#cbb7e8',rose='#f6b8cc',milk='#fff8ea',sage='#9bc9ad',honey='#ffdb8d'

export function Butterfly(){
 return <svg className="art butterfly" viewBox="0 0 56 50" aria-hidden="true">
 <g className="flight"><g className="wings" strokeWidth="2.4">
 <path fill={rose} d="M25 31C-3 33 2 -3 15 9Q23 14 25 31C27 9 51 -6 49 12Q49 29 25 31Z"/>
 <path fill={lilac} d="M26 29C-8 23 18 63 26 33C35 58 57 23 26 29Z"/>
 <path stroke={milk} d="M13 16l3 5m26 -7 -4 5"/>
 </g><path strokeWidth="2.3" d="M26 35q2 -15 -6 -21m6 13q1 -10 6 -12"/></g>
 </svg>
}

function StarTrail({side,night}:{side:'east'|'west',night:boolean}){
 const [lit,toggle]=useState(false)
 const points=side==='west'?[[10,44],[55,8],[87,51],[162,23]]:[[9,25],[67,51],[120,10],[182,42]]
 return <button type="button" className={'starTrail star-'+side} disabled={!night} aria-pressed={lit}
   aria-label={'Illuminate the '+side+' constellation'} onClick={()=>toggle(!lit)}>
  <svg viewBox="0 0 192 60" aria-hidden="true">
   <polyline points={points.join(' ')} fill="none" strokeWidth="2" strokeDasharray="5 5" stroke="#b9afd9"/>
   {points.map(([x,y])=><path key={x} transform={'translate('+x+' '+y+')'} fill="#ffe4a7" d="M0 -10Q1 0 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10"/>)}
  </svg>
 </button>
}
export function Constellations({night}:{night:boolean}){
 return <><StarTrail side="west" night={night}/><StarTrail side="east" night={night}/><svg className="constellations" viewBox="0 0 1440 590" preserveAspectRatio="xMidYMin slice" aria-hidden="true">

 {[[85,348],[305,167],[955,38],[1114,84],[422,64],[95,492],[578,25],[1336,167],[1069,487],[362,426],[1393,322],[835,98],[203,398],[1196,215]].map(([x,y],i)=><g key={x} transform={'translate('+x+' '+y+')'} fill="#ffe4a7">
 {i%3===0?<path d="M0 -10Q1 0 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10"/>:<circle r={i%2?2:3}/>}</g>)}
 </svg></>
}

export function Meadow(){
 return <><WideMeadow/><SmallMeadow/></>
}
function WideMeadow(){
 return <svg className="art field" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
 {[false,true].map(right=><g key={String(right)} transform={right?'translate(1440 0) scale(-1 1)':''}>
 <path fill="var(--hedge)" d="M-4 162V109Q7 81 33 96Q40 67 70 98Q89 73 107 109Q154 82 163 118Q195 93 221 118L220 156Z"/>
 <g transform="translate(330 113) rotate(7)" strokeWidth="2.6" fill="var(--fence)">
 <path d="M0 14h138v10H0Zm0 20h138v9H0Z"/>
 {[14,48,82,116].map(x=><path key={x} transform={'translate('+x+' 0)'} d="M0 48V6L7 0L15 7V48Z"/>)}
 </g>
 <path fill="var(--hedge)" d="M-4 260v-48q23 -29 54 -6q6 -40 54 -25q18 -22 34 5q27 -7 42 26q49 -19 71 18q29 -13 49 31"/>
 <path stroke="var(--leafmark)" strokeWidth="4" d="M34 233l-6 -13m13 12 8 -12m44 -14 -5 -8m10 7 5 -8m79 44 -7 -12m15 10 9 -12"/>
 {[64,132,226,511].map((x,i)=><g key={x} transform={'translate('+x+' '+[220,204,235,213][i]+')'} strokeWidth="1.6">
 <path fill={milk} d="M0 -5C-7 -16 -13 -4 -7 0C-16 7 -6 13 0 7C7 16 14 6 7 0C13 -9 4 -12 0 -5Z"/><circle r="4" fill={honey}/></g>)}
 <g className="fireflies" fill="#ffeb91" stroke="none">{[[121,65],[45,139],[452,90],[520,159],[391,189],[308,19]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.4"/>)}</g>
 </g>)}
 <path fill="none" stroke="var(--stone)" d="M634 248q12 -8 33 -3m-4 -17 23 -3m31 19 24 3"/>
 </svg>
}

function SmallMeadow(){
 return <svg className="art smallField" viewBox="0 0 400 190" preserveAspectRatio="none" aria-hidden="true">
 {[false,true].map(right=><g key={String(right)} transform={right?'translate(400 0) scale(-1 1)':''}>
 <path fill="var(--hedge)" d="M-4 191V142q9 -13 22 -4q11 -23 28 -2q26 -7 25 22q19 -6 27 33"/>
 <path stroke="var(--leafmark)" d="M13 160l-6 -8m11 7 3 -7M97 157l-2 -6m7 5 3 -7"/>
 <g fill={milk} strokeWidth="1.3" transform="translate(116 170)">
 <path d="M0 -4C-6 -12 -10 -3 -5 0C-12 7 -3 9 0 5C6 12 11 4 5 0C12 -6 4 -10 0 -4Z"/><circle r="2.6" fill={honey}/></g>
 <g className="fireflies" fill={honey} stroke="none"><circle cx="133" cy="113" r="2"/><circle cx="87" cy="22" r="2.1"/><circle cx="114" cy="70" r="1.6"/></g>
 </g>)}
 </svg>
}

function GardenTools(){
 return <g transform="translate(6 51)">
 <g transform="rotate(-21 42 75)"><path fill={honey} d="M35 67V14q7 -10 15 0v53Z"/><path fill="#b2bdce" d="M27 66Q45 52 60 66Q61 97 43 109Q26 92 27 66Z"/><path d="M44 70v24"/></g>
 <path fill={sage} d="M51 67Q65 18 114 46L111 56Q78 35 66 69ZM110 78L161 48L165 55L119 112H44V68H119Z"/>
 <ellipse fill={milk} cx="163" cy="50" rx="6" ry="15" transform="rotate(-35 163 50)"/>
 <path fill={rose} d="M82 101Q58 82 75 82L82 87Q99 75 96 89Z"/>
 </g>
}

export function Hobbies({children}:{children:ReactNode}){
 return <div className="wrap hobbies">
 <div><h3>My little corner</h3><p>{profile.hobbies}</p></div>
 <div className="still">{children}<svg className="art" viewBox="0 0 520 195" aria-hidden="true">
 <path fill="#e7bc99" d="M9 162Q200 158 510 162V173H11Z"/>
 <g transform="translate(386 2) rotate(12 48 40)">
 <path d="M47 92Q83 98 97 119T143 133" strokeDasharray="6 5"/>
 <path fill={rose} d="M9 35L49 3L92 33L47 95Z"/><path fill={lilac} d="M9 35L48 34L49 3L92 33L48 34L47 95Z"/>
 <path fill={honey} d="M75 90l11 14 18 -2 -11 18 -8 -14 -18 2Z"/></g>
 <g transform="translate(181 25) rotate(-7 66 85)">
 <path fill={rose} d="M0 9h122v126H0Z"/><path fill={milk} d="M6 3h110v124H6Z"/>
 {[19,42,65,88,111].map(y=><path key={y} d={'M0 '+y+'h12'}/>)}
 <path stroke="#8364a3" d="M26 80l22 -35 16 21 13 -12 20 29H26M80 36a9 9 0 1 1 .1 0M33 102q12 -7 28 -1t30 0"/>
 <path fill={honey} d="M90 129L88 113L132 24L145 31L101 120Z"/><path fill={rose} d="M128 31l13 7 6 -12 -13 -6Z"/></g>
 <g transform="translate(320 85)">
 <path fill={lilac} d="M0 75V57H137V75ZM8 57V39H130V57Z"/><path d="M15 47h107M10 66h110"/>
 <path fill={milk} d="M29 40L23 -22H112L106 40Z"/><path fill="#bfe1d9" d="M34 -13H101L97 28H38Z"/>
 <path d="M57 0l-8 7 9 8m21 -15 8 7 -10 8M71 -3l-7 20"/></g>
 <path fill={milk} d="M336 6H389Q398 6 398 17V34Q398 42 389 42H370L352 54L354 42H336Q327 42 327 33V17Q327 6 336 6Z"/>
 <path strokeWidth="5" d="M345 24h1m16 0h1m16 0h1"/>
 <GardenTools/></svg><Lavender/><Butterfly/></div>
 </div>
}

export function Bench({children}:{children:ReactNode}){
 return <div className="toolbench">{children}<Lavender/><MomoButton className="helper">
 <svg className="art" viewBox="0 0 156 131" aria-hidden="true">
 <path fill={milk} d="M39 122Q42 73 61 63H96Q119 78 117 122Z"/>
 <path fill={lilac} d="M46 69L111 72L108 86Q81 97 47 84Z"/>
 <svg x="19" y="0" width="119" height="89"><Cat mini expression="wink"/></svg>
 </svg></MomoButton>
 <Prop kind="tools"/><svg className="art paws" viewBox="0 0 210 32" aria-hidden="true">
 <ellipse fill={milk} cx="68" cy="15" rx="12" ry="10"/><ellipse fill={milk} cx="143" cy="15" rx="12" ry="10"/>
 </svg>
 <svg className="art bench" viewBox="0 0 340 85" aria-hidden="true">
 <path fill="#dfad91" d="M6 21Q161 16 334 21V36H6Z"/>
 <path fill={milk} d="M40 37H299L297 74H42Z"/><path d="M141 37v37M225 37v37"/>
 {[92,183,265].map(x=><path key={x} transform={'translate('+x+' 49)'} fill={lilac} d="M-13 0H13Q12 11 0 10Q-13 10 -13 0Z"/>)}
 <ellipse fill={honey} cx="279" cy="10" rx="26" ry="9"/><path fill={rose} d="M253 10V20H305V10Q279 26 253 10Z"/>
 </svg></div>
}

export function Trail({wide=false}:{wide?:boolean}){
 const mask=useId()
 const line=wide?'M0 0C-9 74 61 25 52 100':'M23 0Q-9 22 27 50T23 100'
 return <svg className="trail" viewBox="0 0 52 100" preserveAspectRatio="none" aria-hidden="true">
 {wide&&<path d={line} fill="none" stroke="var(--lane)" strokeWidth="24" vectorEffect="non-scaling-stroke"/>}
 <mask id={mask}><path pathLength="1" d={line} strokeWidth="8" stroke="white" fill="none"/></mask>
 <path mask={'url(#'+mask+')'} d={line} fill="none" stroke="var(--binding)" strokeWidth="3" strokeDasharray="5 7" vectorEffect="non-scaling-stroke"/>
 </svg>
}

export function CafeBreak(){
 return <div className="breakTime"><Momo doing="cafe"/><Butterfly/></div>
}
