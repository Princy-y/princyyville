import {useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Moon,Sun,Menu,X,ArrowDown,Map,BriefcaseBusiness,ArrowUpRight,Download,Leaf as LeafIcon,Orbit,Hotel,Apple,Flag,FlaskConical} from 'lucide-react'
import {profile as p,projects,skills,learning,journey,messages} from './data'
import {Cat,Cottage,Tree,Hills,Prop,Lavender,Leaf,Sketch} from './art'
import '@fontsource-variable/fredoka/index.css'
import '@fontsource-variable/nunito/index.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/patrick-hand/latin-400.css'
import {Momo,MomoButton,Glasshouse,Edge,Stamp} from './story'
import './style.css'
import './chapters.css'
import {Bench,Butterfly,CafeBreak,Constellations,Hobbies,Meadow,Trail} from './meadow'
import './meadow.css'
import {CustomCursor} from './cursor'
import {currentLocation,MomoJourney,ScrollReveal,ParallaxLayer,AnimatedTimeline,LavenderScrollProgress,MomoInteractions,usePageMotion} from './motion'
import './motion.css'
import './storytelling.css'
import {VillageMap} from './VillageMap'
import './polish.css'
import './composition.css'
import {NavigationPetals} from './NavigationPetals'
import {PaperDialog,StickerBook,Collectible,AlbumButton} from './album'

const navigation=['about','projects','skills','journey','contact']
function Links(){
 return <div className="links">
 {p.github && <a href={'https://github.com/'+p.github}>GitHub ↗</a>}
 {p.linkedin && <a href={p.linkedin}>LinkedIn ↗</a>}
 <a href={p.leetcode}>LeetCode ↗</a><a href={p.codolio}>Codolio ↗</a>
 {p.email && <a href={'mailto:'+p.email}>{p.email}</a>}
 {p.resume && <a href={p.resume} download><Download/> Résumé</a>}
 </div>
}
function Quick(){
 return <div className="wrap quickview"><h2>{p.name} Y</h2><p>Computer science and engineering student · Creative web development & AI</p><a href="#journey">AI & GenAI internship and journey ↓</a>
 <div className="links">{projects.map(project=><a key={project.name} href={'#'+project.name.replaceAll(' ','-')}>{project.name}</a>)}</div>
 <p>{Object.values(skills).flat().join(' · ')}</p><Links/><a href="#contact">Contact ↓</a></div>
}
function Work(){
 useEffect(()=>{
   function reveal(){
     const study=document.getElementById(location.hash.slice(1))
     if(study instanceof HTMLDetailsElement){
       study.open=true
       study.scrollIntoView()
       study.querySelector('summary')?.focus({preventScroll:true})
     }
   }
   reveal()
   window.addEventListener('hashchange',reveal)
   return ()=>window.removeEventListener('hashchange',reveal)
 },[])
 return <>{projects.map((project,i)=>{
 const {name,repo,demo,study,summary,screenshot}=project
 const url=repo
 const studyId=name.replaceAll(' ','-')+'-study'
 const Icon=[LeafIcon,Orbit,Hotel,Apple][i%4]
 return <article key={name} id={name.replaceAll(' ','-')} className={screenshot?'capture':''}>
 <div className="description"><small>Project 0{i+1}</small><h3>{name}</h3><code><svg className="art" aria-hidden="true" viewBox="0 0 52 28"><path d="M49 4Q40 29 4 16l11-7M4 16l8 10"/></svg>{project.stack}</code>{summary && <p>{summary}</p>}
 <div className="links">{url && <a href={url} aria-label={name+' on GitHub'}>GitHub <ArrowUpRight/></a>}
 {demo && <a href={demo}>Live demo ↗</a>}</div>
 {study && <details id={studyId}><summary>Technical case study</summary><p className="whitespace-pre-line">{study}</p><a href={'#'+studyId}>Link to this case study</a></details>}</div>
 {screenshot?<figure><a href={screenshot} target="_blank" rel="noopener" aria-label={'View full-size image for '+name+' in a new tab'}><img loading="lazy" decoding="async" src={screenshot} width={project.width} height={project.height} alt={project.caption}/></a><figcaption>{project.caption}</figcaption></figure>:<Icon className="sticker"/>}
 </article>
 })}</>
}

function Scene({talk}:{talk:()=>void}){
 return <div className="scene"><AlbumButton/>
 <svg aria-hidden="true" className="art foothills" viewBox="0 0 1440 340" preserveAspectRatio="none">
 <g className="clouds" fill="#fffefa"><path d="M-20 65q5-30 40-26c7-55 84-45 85 0q43-6 46 26Z M1210 49q4-24 32-22c6-33 64-31 68 4q27-7 34 18Z"/></g>
 <path fill="var(--wash)" d="M-5 117Q115 -16 362 106Q694 222 895 154Q1164 37 1445 74V350H-5Z"/>
 <path fill="var(--ridge)" d="M-5 69Q97 33 320 126Q451 63 611 163Q755 236 955 133Q1178 39 1445 107V350H-5Z"/>
 </svg><Hills/><Meadow/><Butterfly/><div className="sprigs west"><Lavender/></div><div className="sprigs east"><Lavender/><Collectible id="lavender"/></div>
 <div className="tree left"><Tree/></div><div className="house left"><Cottage/></div>
 <div className="tree right"><Tree/></div><div className="house right"><Cottage n={1}/></div>
 <MomoInteractions talk={talk}/>
 {['left','right'].map(side=><div aria-hidden="true" className={'bankside '+side} key={side}><Lavender/><Lavender/></div>)}
 <div className="note">Momo!<svg viewBox="0 0 90 45" className="art"><path d="M85 4Q76 42 6 26l12 -7M6 26l9 13"/></svg></div>
 </div>
}
function Sky(){
 return <svg className="art sky" viewBox="0 0 1440 450" aria-hidden="true">
 <g className="clouds" fill="#fffefa"><path d="M56 218q-9 -30 29 -31c-1 -55 80 -66 88 -10q40 -9 42 22q30 0 24 20Z"/>
 <path d="M1201 295q-5 -26 23 -26q4 -54 64 -34q15 6 19 26q44 -4 44 32Z"/></g>
 <g className="sun" transform="translate(1250 92)"><circle r="41" fill="#ffda86"/>{Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+36*i+')'} d="M0 -55l1 -13"/>)}
 <path d="M-13 -3v5m26 -5v5m-18 4q5 6 10 0"/></g>
 <g className="moon"><circle cx="1251" cy="97" r="79" fill="#f3dbff" stroke="none" opacity=".08"/><path fill="#ffe6ad" d="M1265 43a51 51 0 1 0 36 78Q1231 124 1265 43Z"/><path d="M1224 102q5 6 11 0m-12 9 6 1"/></g><path className="birds" d="M274 101q13 -4 20 10q4 -13 18 -14m-60 -20q10 0 14 9q5 -9 14 -10M1125 355q12 -3 18 9q5 -11 16 -11"/>
 </svg>
}
function Lab(){
 const [overlay,set]=useState(false)
 return <aside id="lab"><div><small>Tiny Tech Lab</small><h3><FlaskConical/> What caught its eye?</h3>
 <p>In ExplainCrop AI, I used Grad-CAM to see where the model looked. Try the sketch to see how an overlay can draw attention to one patch of a leaf.</p>
 <button className="pill" aria-pressed={overlay} onClick={()=>set(!overlay)}>{overlay?'Hide':'Show'} heatmap</button></div>
 <figure className="monitor"><div className="display"><Leaf show={overlay}/></div><figcaption>Illustrative sketch only</figcaption><Momo doing="lab"/></figure></aside>
}
function Garden(){
 const [index,select]=useState(0)
 const [,question,note,target]=learning[index]
 return <section id="garden" className="band"><div className="wrap">
 <small>05 / Discovery journal</small><h2>The lavender greenhouse</h2>
 <p>Pick a sprig to see a question I’m exploring.</p>
 <div className="journal"><div className="nursery"><Butterfly/><Collectible id="butterfly"/><Glasshouse/>
 <svg className="art potting" viewBox="0 0 460 330" aria-hidden="true">
 <ellipse cx="232" cy="319" rx="262" ry="25" fill="var(--lawn)" stroke="none"/>
 <g fill="var(--hedge)" strokeWidth="2">
 {[0,1].map(i=><g key={i} transform={i?'translate(460) scale(-1 1)':''}>
 <path d="M24 301Q-58 247 -37 219Q-13 209 13 276Q-23 147 4 143Q24 137 25 263Q27 184 47 193Q68 210 24 301Z"/>
 <path d="M-9 292Q-51 299 -61 267Q-28 251 -9 292Z" fill="#aac487"/>
 </g>)}</g>
 <g transform="translate(451 259) rotate(17)" fill="#eab18e" strokeWidth="2.5">
 <path d="M3 15L11 62Q32 68 56 62L63 15Z"/><rect width="67" height="16" rx="4"/>
 <path fill="#ffe4ce" d="M34 33Q22 21 20 34Q19 40 34 50Q53 36 45 30Q40 26 34 33Z"/></g>
 <g transform="translate(-40 272) rotate(-26)" strokeWidth="2.5"><path fill="#efd59b" d="M-5 16V-26Q0-36 6-26V16Z"/><path fill="#c5bdd8" d="M0 56Q-35 11 0 12Q32 11 0 56Z"/><path d="M0 21V42"/></g>
 </svg><div className="cuttings"><Lavender/></div>
 <div className="plants">{learning.map(([name],i)=>
 <button key={name} aria-pressed={i===index} onClick={()=>select(i)}><Lavender/><span>{name}</span></button>)}</div></div>
 <div className="pageNote" aria-live="polite"><Momo doing="garden"/><h3>{question}</h3><p>{note}</p>
 <a href={'#'+target}>{['Explore ExplainCrop AI','Meet Momo','Open my toolbox'][index]} ↗</a></div></div>
 </div><Edge kind="garden"/></section>
}
function App(){
 const active=usePageMotion()
 const [night,setNight]=useState(false)
 const [panel,open]=useState('')
 const [tip,say]=useState('')
 const count=useRef(0)
 const last=useRef<HTMLElement|null>(null)
 const toggle=(key:string)=>{say('');last.current=document.activeElement as HTMLElement;open(panel===key?'':key)}
 useEffect(()=>{
 if(panel==='menu')document.querySelector<HTMLAnchorElement>('nav a')?.focus({preventScroll:true})
 const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')){open('');if(messages.includes(tip)&&!panel)dismiss();else say('');if(panel)last.current?.focus()}}
 document.addEventListener('keydown',escape)
 return ()=>document.removeEventListener('keydown',escape)
 },[panel,tip])
 useEffect(()=>{if(messages.includes(tip))return;const timer=setTimeout(()=>say(''),5000);return ()=>clearTimeout(timer)},[tip])
 const chatting=messages.includes(tip)
 const talk=()=>say(messages[count.current++%messages.length])
 const dismiss=()=>{say('');document.querySelector<HTMLButtonElement>('.momo')?.focus({preventScroll:true})}
 return <div id="top" className={night?'night page':'page'} onClick={e=>{if((e.target as Element).closest('a')){open('');say('')}}}>
 <a href="#home" className="skip">Skip to content</a>
 <NavigationPetals/><CustomCursor/><LavenderScrollProgress/>
 <header>
 <div className="row">
 <a className="brand" href="#top"><Cat mini/>princyy.cv</a>
 <nav className={panel==='menu'?'expanded':''}>{navigation.map(x=><a key={x} aria-current={(active==='lab'?'projects':active)===x?"location":undefined} href={'#'+x}>{x}</a>)}</nav><button className="mapShortcut" aria-label="Open village map" title="Village map" aria-haspopup="dialog" onClick={()=>toggle('map')}><Map/></button>
 <button aria-label={night?'Switch to day':'Switch to night'} className="mode" onClick={()=>setNight(!night)}>{night?<Sun/>:<Moon/>}</button>
 <button className="quick pill" aria-haspopup="dialog" aria-expanded={panel==='quick'} onClick={()=>toggle('quick')}><BriefcaseBusiness/><span>Recruiter </span>Quick View</button>
 <button className="mobile" aria-label="Menu" aria-expanded={panel==='menu'} onClick={()=>toggle('menu')}>{panel==='menu'?<X/>:<Menu/>}</button>
 </div>{panel==='quick'&&<PaperDialog title="Recruiter Quick View" close={()=>open('')}><Quick/></PaperDialog>}
 </header>
 {panel==='map'&&<VillageMap current={currentLocation()} close={()=>open('')}/>}
 <StickerBook><main id="home">
 <section className="hero">
 <Constellations night={night}/><Sky/>
 <div className="intro">
 <div className="hello">Hi, I’m {p.name} Y!</div>
 <h1>Princyville<button aria-label="Hidden heart" onClick={()=>say('A sprig of English lavender for your pocket ♡')}>♥</button></h1>
 <p className="role">{p.role.split(" · ").map(x=><span key={x}>{x}</span>)}</p>
 <p>{p.tagline}</p>
 <div className="actions"><a className="pill" href="#projects">View projects <ArrowDown/></a>
 <button className="pill map" aria-haspopup="dialog" aria-expanded={panel==='map'} onClick={()=>toggle('map')}><Map/>Village map</button></div>
 </div>

 <Scene talk={talk}/>
 </section>
 <section id="about" className="band"><div className="wrap split book">
 <div className="portrait"><Sketch/><span>from my sketchbook ♡</span><Momo doing="draw"/><Collectible id="paw"/></div>
 <div><small>01 / Town Hall</small><h2>A curious mind, a creative heart.</h2><p>{p.introduction}</p><p>{p.animals}</p><a href="#garden">Visit my lavender garden ↓</a></div>
 </div><Hobbies><Collectible id="brush"/></Hobbies><Edge peek/></section>
 <section id="projects" className="wrap"><small>02 / Project Studio</small><h2>My project workshop<MomoButton className="projectMomo"><Cat/></MomoButton></h2><Work/>
 <Lab/>
 </section>
 <section id="skills" className="band"><div className="wrap split"><Bench><Collectible id="laptop"/></Bench><div><small>03 / Skills Library</small><h2>My growing toolbox</h2>
 <div className="cabinet">{Object.entries(skills).map(([name,list])=><div className="drawer" key={name}><span>{name}</span><code>{list.map(item=><b key={item}>{item}</b>)}</code></div>)}</div></div></div><Edge peek kind="lane"/></section>
 <section id="journey" className="wrap"><small>04 / Adventure Café</small><h2>Notes from my adventures</h2>
 <div className="route"><aside aria-hidden="true"><Tree/><Lavender/></aside><ol>{journey.map(([date,title,info])=><li key={date}><Trail/><Trail wide/><span className="waypoint"><Flag/></span><div><small>{date}</small><h3>{title}</h3>{info}</div></li>)}</ol><aside aria-hidden="true"><Lavender/><Tree/></aside><div className="cafe"><div className="cafeHill"/><Cottage/><CafeBreak/></div></div></section>
 <Garden/>
 <section id="contact" className="wrap split"><div className="post"><Prop kind="mail"/><Lavender/><Momo doing="mail"/></div><div className="letter"><AlbumButton/><Stamp/><small>06 / Post Office</small><h2>Leave a little note</h2>
 <p>Have a project idea or a question about how something works? Send me a message on LinkedIn.</p><Links/><a className="returnHome" href="#top"><span aria-hidden="true"><Cat mini expression="happy"/><svg viewBox="0 0 24 30" className="art wave"><path fill="#fff8ed" d="M6 28Q-4 5 7 6Q11 -2 17 6Q26 7 18 28"/><path stroke="#ef91ac" d="M10 17l2 -2 2 2"/></svg></span>Back to town ↑</a></div></section>
 </main></StickerBook><MomoJourney/><ParallaxLayer/><ScrollReveal/><AnimatedTimeline/><div className={chatting?'chat':''}><div role="status">{tip}</div>
 {chatting&&<div className="routes"><a href="#projects">Projects</a><a href="#lab">AI lab</a><a href="#garden">Garden</a><button aria-label="Close Momo shortcuts" onClick={dismiss}><X/></button></div>}</div></div>
}
createRoot(document.getElementById('root')!).render(<App/>)
