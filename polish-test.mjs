import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
const server=await preview()
const url=server.resolvedUrls.local[0]
function contrast(){
 const rgb=color=>color.match(/[\d.]+/g).slice(0,3).map(Number)
 const luminance=c=>rgb(c).reduce((a,n,i)=>{
   const s=n/255
   return a+[.2126,.7152,.0722][i]*(s<=.04045?s/12.92:((s+.055)/1.055)**2.4)
 },0)
 return [...document.querySelectorAll('nav a,.description p,.drawer b,.drawer span,.wrap small,article code,.letter p,.wrap p,.wrap a,.wrap h2,.role,figcaption,.landmark span,.legend,.sheet h2,.intro p,summary')].filter(e=>e.getClientRects().length).map(el=>{
   let node=el
   while(node&&getComputedStyle(node).backgroundColor==='rgba(0, 0, 0, 0)')node=node.parentElement
   const plane=getComputedStyle(node,'::before')
   const background=node.matches('.page')&&plane.opacity==='1'?plane.backgroundColor:getComputedStyle(node).backgroundColor
   const a=luminance(getComputedStyle(el).color),b=luminance(background)
   return [Number(((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2)),el.textContent.slice(0,22)]
 }).sort((a,b)=>a[0]-b[0])[0]
}
try{
for(const [width,height] of [[1440,900],[820,1050],[390,844],[320,640]]){
 if(process.env.WIDTH&&Number(process.env.WIDTH)!==width)continue
 const touch=width<=820
 const page=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:width===320?'reduce':'no-preference'})
 page.setDefaultTimeout(5000)
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await page.addInitScript(()=>{
   window.shifts=[]
   new PerformanceObserver(entries=>entries.getEntries().filter(e=>!e.hadRecentInput).forEach(e=>window.shifts.push([e.startTime,e.value,e.sources.map(it=>[it.node?.className?.toString(),it.node?.nodeName,it.previousRect.x,it.previousRect.y,it.currentRect.x,it.currentRect.y])]))).observe({type:'layout-shift'})
 })
 await page.goto(url,{waitUntil:'networkidle'})
 const click=selector=>touch?page.tap(selector):page.click(selector)
 const shot=async name=>{
   const buffer=await page.screenshot({path:'shots/'+width+name+'.png'})
   await sharp(buffer).resize(Math.min(width,850)).toFile('shots/'+width+name+'.jpg')
 }
 await page.evaluate(async()=>{
   await document.fonts.ready
   await Promise.all(document.getAnimations().filter(a=>a.animationName==='welcome').map(a=>a.finished))
 })
 const bounds=()=>page.locator('h1').boundingBox()
 const initial=await bounds()
 const entry=await page.evaluate(()=>getComputedStyle(document.querySelector('h1')).animationName)
 assert.equal(entry,width===320?'none':'welcome')
 const light=await page.evaluate(contrast)
 assert.ok(light[0]>=4.5,JSON.stringify(light))
 const anchors=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(e=>document.getElementById(e.hash.slice(1))))
 assert.ok(anchors)
 await click('.map')
 await page.waitForTimeout(450)

 await shot('atlas')
 const mapContrast=await page.evaluate(contrast)
 assert.ok(mapContrast[0]>=4.5,JSON.stringify(mapContrast))
 assert.equal(await page.locator('dialog').evaluate(e=>getComputedStyle(e).animationDuration),width===320?'0s':'0.4s')
 assert.equal(await page.locator('.atlas a').evaluateAll(links=>links.every(e=>document.getElementById(e.hash.slice(1)))),true)
 assert.deepEqual(await bounds(),initial)
 assert.equal(await page.locator('.atlas a').count(),8)
 assert.equal(await page.getAttribute('.atlas [aria-current]','href'),'#home')
 assert.ok(await page.locator('.atlas a').evaluateAll(links=>links.every((link,i)=>{
   const rect=link.getBoundingClientRect()
   return links.every((other,j)=>{
    const b=other.getBoundingClientRect()
    return i===j||rect.left>=b.right||rect.right<=b.left||rect.top>=b.bottom||rect.bottom<=b.top
   })
 })))
 await page.keyboard.press('ArrowRight')
 assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href')),'#about')
 await page.keyboard.press('Escape')
 await page.waitForSelector('dialog',{state:'detached'})
 assert.deepEqual(await bounds(),initial)
 await click('.map')
 await click('.wishWell')
 assert.match(await page.innerText('.legend'),/wish/)
 await click('.atlas a[href="#skills"]')
 assert.equal(await page.locator('dialog').count(),0)
 await page.waitForFunction(()=>Math.abs(document.querySelector('#skills').getBoundingClientRect().top-document.querySelector('header').offsetHeight-10)<4)
 const box=await page.locator('.mapShortcut').boundingBox()
 if(touch)await page.touchscreen.tap(box.x+10,box.y+10)
 else await page.mouse.click(box.x+10,box.y+10)
 await page.waitForSelector('dialog[open]')
 assert.equal(await page.getAttribute('.atlas [aria-current]','href'),'#skills')
 await click('.dismiss')
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
 await page.waitForTimeout(350)
 await shot('toolbox')
 await page.locator('#about .peek').evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}))
 await page.waitForTimeout(800)
 await page.focus('#about .peek')
 await page.keyboard.press('Enter')
 assert.equal(await page.locator('#about .peek .tinyHeart').count(),1)
 if(!touch){
   assert.ok(await page.locator('#about .littlePaw').last().evaluate(e=>e.getAnimations().length))
   assert.equal(await page.locator('.momo .eye').first().evaluate(e=>getComputedStyle(e).animationPlayState),'paused')
 }
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
 await page.waitForTimeout(250)
 await click('.mode')
 const frames=await page.evaluate(()=>new Promise(resolve=>{
   const steps=[]
   let last=0,start=0
   function frame(now){
     if(!start)start=now
     if(last)steps.push(now-last)
     last=now
     if(now-start<1000)requestAnimationFrame(frame)
     else resolve({frames:steps.length,over50ms:steps.filter(n=>n>50).length})
   }
   requestAnimationFrame(frame)
 }))
 await shot('sky')
 const night=await page.evaluate(contrast)
 assert.ok(night[0]>=4.5,JSON.stringify(night))
 for(const side of ['west','east']){
   await click('.star-'+side)
   assert.equal(await page.getAttribute('.star-'+side,'aria-pressed'),'true')
 }
 await click('.map')
 await page.waitForTimeout(420)
 await shot('nightAtlas')
 await click('.atlas a[href="#lab"]')
 if(width!==320)assert.ok(await page.locator('.navPetals').evaluate(el=>el.getAnimations({subtree:true}).length))
 await page.waitForFunction(()=>Math.abs(document.querySelector('#lab').getBoundingClientRect().top-document.querySelector('header').offsetHeight-10)<4)
 await page.waitForTimeout(900)
 assert.equal(await page.locator('.star-east path').nth(1).evaluate(e=>getComputedStyle(e).animationPlayState),width===320?'running':'paused')
 if(width===320)assert.equal(await page.evaluate(()=>document.getAnimations().filter(e=>e.playState==='running').length),0)
 const metrics=await page.evaluate(()=>({shifts:window.shifts,overflow:document.documentElement.scrollWidth-innerWidth}))
 console.log(width,light,night,metrics,frames)
 assert.ok(metrics.overflow<=0)
 assert.deepEqual(metrics.shifts,[])
 if(width===320||width===1440){
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.waitForTimeout(180)
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto')
  for(const target of ['about','projects','lab','skills','journey','garden','contact','home']){
   await click('.mapShortcut')
   await click('.atlas [href="#'+target+'"]')
   await page.waitForFunction(id=>location.hash==='#'+id&&document.activeElement.id===id,target)
   assert.equal(await page.locator('dialog').count(),0)
   await page.waitForTimeout(250)
   const top=await page.locator('#'+target).evaluate(el=>el.getBoundingClientRect().top)
   assert.ok(top>=await page.locator('header').evaluate(el=>el.clientHeight-2),target+' covered by header: '+top)
   await click('.mapShortcut')
   assert.equal(await page.getAttribute('.atlas [aria-current]','href'),'#'+target)
   await click('.dismiss')
  }
  console.log('all map links passed')
 }
 console.log(width,'passed')
 await page.close()
}
assert.deepEqual(errors,[])
}finally{await browser.close();await server.close()}
