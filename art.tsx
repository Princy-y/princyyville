const pink='#f1b3c7', sage='#a3c493', lilac='#cbb7e8', paper='#fff9ec', ink='#493653'
export function Cat({mini=false,expression="open"}){
 return <svg className="art" viewBox={mini?'15 4 120 87':'0 0 150 126'} aria-hidden="true">
 <path fill={paper} stroke="none" d="M29 38L54 23Q72 18 94 23L120 41C160 105 -9 108 29 38Z"/>
 <path d="M54 23Q72 18 94 23M120 41C160 105 -9 108 29 38"/>
 <g className="ear"><path fill={paper} d="M29 38Q25 -9 54 23"/><path fill={pink} stroke="none" d="M36 31L37 19L47 26Z"/></g>
 <g className="ear"><path fill={paper} d="M94 23Q124 -9 120 41"/><path fill={pink} stroke="none" d="M103 26L113 17L114 32Z"/></g>
 {[51,98].map(x=><g key={x}>{expression==='happy'||(expression==='wink'&&x===98)?<path d={'M'+(x-6)+' 53q6 -10 12 0'}/>:<ellipse className="eye" cx={x} cy="51" rx="3.6" ry="4.7" fill={ink} stroke="none"/>}<ellipse cx={x+(x<70?-6:6)} cy="61" rx="8" ry="4" fill={pink} stroke="none"/></g>)}
 <path d="M65 56q3 9 10 1q6 8 10 -1M16 53l13 2m-11 9 12 -3m91 -6 13 -2m-13 8 11 3"/>
 {!mini&&<><path fill={paper} d="M42 79Q21 112 43 118L111 117Q145 123 141 95C138 78 122 89 127 100Q130 106 114 104L107 78"/>
 <path fill={pink} d="M40 76Q75 90 109 76L111 88Q75 99 39 87Z"/>
 <path fill={lilac} d="M23 76Q22 70 29 71L113 72Q120 72 118 80L111 115H31Z"/>
 <path fill={paper} d="M27 114H118Q121 122 113 122H31Q24 121 27 114Z"/>
 <path fill={pink} strokeWidth="2" d="M72 101Q51 89 65 86Q70 85 72 90C84 78 90 93 72 101Z"/></>}
 </svg>
}
export function Cottage({n=0}){
 const color=[pink,lilac,sage,'#f1bd7f'][n%4]
 return <svg className="art cottage" viewBox="0 0 180 156" aria-hidden="true">
 <path fill="#edb39c" d="M126 57l1 -43 17 1 1 60Z"/>
 <path className="wall" fill={paper} d="M22 65L90 13L158 67L157 146Q99 149 23 146Z"/>
 <path className="tiles" fill={color} d="M9 72Q5 69 11 63L77 11Q87 2 97 9L170 65Q177 74 164 79L88 25L17 79Q12 80 9 72Z"/>
 <path stroke="#fff9ed" strokeWidth="2.6" d="M33 54l12 -10M54 37l5 -4M110 27l13 11"/>
 <circle className="pane" cx="89" cy="56" r="12" fill="#ffe4a4"/>
 <path d="M89 45v21m-11 -10h22"/>
 {n%2===0?<>{Array.from({length:7},(_,i)=><path key={i} transform={'translate('+(16+i*21)+' 0)'} fill={i%2?paper:color} d="M2 78h20l1 17q-10 15 -22 0Z"/>)}
 <path className="pane" fill="#b8d6d1" d="M36 107h52v25H36Z"/><path d="M62 108v23M32 132h60"/>
 <path fill="#69465e" d="M104 147v-42h35v42Z"/><g className="door"><path fill="#d6997c" d="M104 147v-42h35v42Z"/><circle cx="131" cy="127" r="1.5"/></g></>:<>
 <path fill="#69465e" d="M68 146v-33c0 -31 42 -31 42 0v33Z"/><g className="door"><path fill={color} d="M68 146v-33c0 -31 42 -31 42 0v33Z"/><circle cx="99" cy="121" r="2"/></g>
 {[34,121].map(x=><g key={x} transform={'translate('+x+' 92)'}><rect className="pane" width="23" height="28" rx="4" fill="#bcd9d8"/><path d="M12 1v26M1 14h21"/><path strokeWidth="2" fill="#92b087" d="M-3 32q-4 -10 7 -6q6 -10 12 0q11 -4 10 6Z"/><path fill="#ecac93" strokeWidth="2" d="M-2 31h28l-3 7H2Z"/></g>)}</>}
 </svg>
}
export function Hills(){
 return <svg className="art hills" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
 <path fill="var(--ridge)" d="M-5 73Q171 12 448 139T978 125Q1262 -10 1450 76V270H-5Z"/>
 <path fill="var(--lawn)" d="M-5 158Q261 94 511 164Q701 219 1020 145Q1282 89 1446 177V270H-5Z"/>
 <path fill="var(--lane)" d="M679 187Q809 179 741 211Q687 229 813 266H540Q534 237 661 212Q718 201 679 187"/>
 {[55,377,525,952,1110,1350].map((x,i)=><path key={x} transform={'translate('+x+' '+(190+i%2*35)+')'} d="M-8 -7l6 7m4 -1 3 -12m2 13 6 -6"/>)}
 </svg>
}
export function Tree(){
 return <svg className="art" viewBox="0 0 84 150" aria-hidden="true"><path fill={sage} className="crown" d="M43 119C-10 119 0 65 16 52C12 -6 70 -10 68 52Q98 113 43 119Z"/><path d="M43 147L42 66M42 92L62 75M41 101L24 88M31 52l-3 -5m6 4 3 -7m16 24 6 -7"/></svg>
}
export function Prop({kind}:{kind:string}){
 return <svg viewBox="0 0 200 165" className="art" aria-hidden="true">
 {kind==='mail'?<><path fill="#cf9277" d="M93 99h15v64H93Z"/><path fill={pink} d="M29 114V69Q29 32 64 32H138Q172 32 172 70V114Z"/><path fill={paper} d="M29 114V69C29 19 95 19 95 69V114Z"/><g className="envelope"><path fill="#ffe6aa" d="M7 75h76v50H7Z"/><path d="M7 76l38 27 38 -27"/></g><path fill={lilac} d="M125 76V10h43l-10 12 10 12h-43"/></>:kind==='tools'?<><path fill={lilac} d="M34 95L17 29L43 22L61 93M28 39l8 -2m-4 15 9 -2m-5 15 9 -2"/><path fill={sage} d="M134 103l11 -45Q119 37 147 12l-1 24 15 3 11 -21Q190 50 160 61l-10 44Z"/><path fill={pink} d="M17 74H183L172 147H28Z"/><path fill={paper} d="M76 76V42Q76 34 85 34H115Q124 34 124 42V76H113V46H87V76Z"/><path d="M20 96h159M83 108l-10 9 10 9m35 -18 10 9 -10 9m-14 -20 -9 21"/></>:<><path fill={sage} d="M97 89Q100 17 26 26Q26 79 97 73Q99 14 175 14Q172 66 98 65"/><path d="M99 96Q100 55 146 36M97 72L56 44"/><path fill="#eda68d" d="M53 81H149L137 150H67Z"/><path fill={pink} d="M46 80H155V97H46Z"/><path d="M85 115v4m30 -4v4m-20 1q5 7 10 0"/></>}
 </svg>
}

export function Lavender({single=false}){
 return <svg className="art lavender" viewBox="0 0 120 130" aria-hidden="true">
 {(single?[0]:[-37,24,-16,40,4]).map((angle,i)=><g key={angle} transform={'rotate('+angle+' 60 126) translate(0 '+(single?0:[26,8,14,28,0][i])+') scale(1 '+(single?1:[.79,.94,.89,.78,1][i])+')'} strokeWidth="1.8">
 <g className="stalk"><path stroke="#516846" d="M60 127Q57 70 61 28"/>
 <path fill="#8eb182" stroke="#516846" d="M60 98Q37 85 39 65Q49 70 60 98ZM59 80Q61 59 76 53Q74 69 59 80ZM59 72Q46 57 48 47Q59 54 59 72Z"/>
 <g className="buds" fill={i%2?'#ae89d7':'#cbb7e8'} stroke="#614576">
 <ellipse cx="61" cy="12" rx="4.6" ry="8"/>
 {[17,27,38].map(y=><path key={y} transform={'translate(60 '+y+')'} d="M0 9C-14 5 -11 -11 0 0C12 -10 13 6 0 9Z"/>)}
 </g></g></g>)}
 </svg>
}
export function Sketch(){
 return <svg className="art sketch" viewBox="0 0 250 225" aria-hidden="true">
 <rect x="35" y="16" width="176" height="194" rx="8" fill="#cbb7e8"/>
 <rect x="28" y="10" width="174" height="192" rx="8" fill={paper}/>
 {[32,59,86,113,140,167].map(y=><path key={y} d={'M18 '+y+'h22'}/>)}
 <path fill="#d69f7d" d="M99 66Q70 39 60 89Q45 145 93 118M151 67Q180 36 189 91Q199 141 155 118"/>
 <path fill="#fff0d5" d="M80 99Q74 80 91 72Q86 56 107 57Q110 37 127 51Q145 38 149 60Q171 55 166 81Q183 94 168 108Q178 130 156 130Q149 151 129 140Q111 156 96 136Q76 137 81 120Q64 109 80 99Z"/>
 <path fill={ink} d="M118 102Q126 98 134 102Q127 116 118 102Z"/>
 <path d="M104 90v5M147 90v5M113 111q6 11 13 -2q8 12 14 2"/><path className="pencilLine" d="M87 171Q104 155 134 166t32 -3"/>
 <g transform="rotate(27 211 134)"><path fill="#ffcf80" d="M203 57h16v110l-8 22 -8 -22Z"/><path fill={pink} d="M203 70h16v-15h-16Z"/><path d="M203 166h16m-8 15v6"/></g>
 </svg>
}
export function Leaf({show}:{show:boolean}){
 return <svg className="art" viewBox="0 0 180 145" aria-hidden="true">
 <path fill="#acd29b" d="M32 117Q5 19 151 9Q162 148 32 117Z"/>
 <path className="veins" d="M11 136L132 28M53 98L51 56M79 75L82 36M61 92L112 96M96 59L127 61"/>
 <path fill="#bd8159" d="M102 72q11 -11 19 2q-1 14 -16 10ZM65 52q5 -8 11 0q1 9 -11 6Z"/>
 {show&&<g opacity=".76"><circle cx="111" cy="77" r="32" fill="#ffce60"/><circle cx="111" cy="77" r="21" fill="#fc9043"/><circle cx="111" cy="77" r="11" fill="#ca3b47"/></g>}
 </svg>
}
