import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import sharp from 'sharp'
for(const file of readdirSync('dist',{recursive:true})){
 assert.doesNotMatch(file,/\.md$|Princy_s_Resume/i)
 if(/\.(js|css|html)$/.test(file))assert.doesNotMatch(readFileSync('dist/'+file,'utf8'),/ABOUT_PRINCY|Princy_s_Resume|@gmail\.com|drive\.google\.com/i)
}
const server=await preview()
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
try{
for(const [width,height] of process.env.TOUCH_ONLY?[]:[[1440,900],[390,844],[1280,720],[320,640]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:width<500?'reduce':'no-preference'})
 page.setDefaultTimeout(5000)
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
 const shot=async (name,fullPage=false)=>{const img=await page.screenshot({fullPage,path:'shots/'+width+name+'.png'});await sharp(img).resize(Math.min(fullPage?330:900,width)).toFile('shots/'+width+name+'.jpg')}
 await shot('day')
 await page.evaluate(async()=>{await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))})
 if(width===1440) {
   assert.equal(await page.locator('.cursorFX').count(),1)
   assert.match(await page.locator('.actions a').evaluate(el=>getComputedStyle(el).cursor),/paw.svg/)
   assert.match(await page.locator('.hero').evaluate(el=>getComputedStyle(el).cursor),/sprig.svg/)
   assert.equal(await page.locator('.role').evaluate(el=>getComputedStyle(el).cursor),'text')
   await page.mouse.move(20,150)
   await page.mouse.move(400,240,{steps:12})
   assert.equal(await page.locator('.dust').count(),8)
   assert.ok(await page.locator('.halo').isVisible())
   await page.click('h1 button')
   assert.ok(await page.locator('.bloom').evaluate(el=>el.getAnimations().length>0))
   await page.keyboard.press('Escape')
   await page.click('nav a[href="#about"]')
   await page.waitForFunction(()=>Math.abs(document.querySelector('#about').getBoundingClientRect().top-document.querySelector('header').offsetHeight-10)<3)
   await page.waitForSelector('nav [href="#about"][aria-current]')
   await page.click('.quick')
   assert.ok(await page.locator('.quickview').evaluate(el=>el.getBoundingClientRect().top<innerHeight))
   await page.keyboard.press('Escape')
   await page.waitForTimeout(450)
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
 }
 if(width<500)assert.equal(await page.locator('.cursorFX').count(),0)
 if(width>=500){
   for(const sel of ['.book','.hobbies','article:last-of-type','#lab','.toolbench','.route li:last-child','.plants','#contact']){
     await page.evaluate(selector=>document.querySelector(selector).scrollIntoView({behavior:'instant',block:'center'}),sel)
     await page.waitForTimeout(100)
   }
   await page.waitForTimeout(1100)
   await page.evaluate(()=>scrollTo({top:document.body.scrollHeight,behavior:'instant'}))
   await page.waitForFunction(()=>document.querySelector('.growth g:last-child').style.opacity==='1')
   assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.description,.letter,.book,.drawer,.route li div,#lab')].every(el=>getComputedStyle(el).opacity==='1')))
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
   await page.waitForTimeout(200)
 }
 await shot('full',true)
 assert.equal(await page.locator('article img').count(),4)
 if([390,1440].includes(width)){
 for(const section of ['about','projects','skills','journey','garden','contact']){
 const area=page.locator('#'+section)
 await area.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'start'}))
 await page.waitForTimeout(160)
 const src=await area.screenshot()
 await sharp(src).resize(Math.min(width,620)).toFile('shots/'+width+section+'.jpg')
 }
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
 }
 assert.equal(await page.locator('article').count(),4)
 await page.click('.quick')
 await page.waitForSelector('.quickview')
 await page.keyboard.press('Escape')
 if(width<500){await page.click('.mobile');await page.waitForSelector('nav.expanded');await page.keyboard.press('Escape')}
 await page.click('.mode')
 await page.waitForTimeout(850)
 await shot('night')
 if(width<500) assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0)
 if(width===390)await shot('nightfull',true)
 const overflow=await page.evaluate(()=>[...document.querySelectorAll('main h2, main h3,main p,article img,.plants button,header button')].filter(el=>{const r=el.getBoundingClientRect();return r.left < -1 || r.right > innerWidth+1}).map(el=>el.textContent))
 assert.deepEqual(overflow,[])
 await page.click('.momo')
 await page.waitForSelector('[role=status]:not(:empty)')
 await page.click('.map')
 assert.equal(await page.locator('.atlas a').count(),8)
 await page.click('.atlas button')
 await page.click('.atlas a[href="#skills"]')
 await page.waitForURL('**/#skills')
 assert.ok(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(a=>document.querySelector(a.hash))))
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.waitForFunction(()=>!document.querySelector('.cursorFX'))
 await page.click('#lab button')
 assert.equal(await page.getAttribute('#lab button','aria-pressed'),'true')
 await page.click('.plants button:nth-child(2)')
 assert.equal(await page.getAttribute('.pageNote a','href'),'#home')
 await page.click('article:first-of-type summary')
 assert.ok(await page.isVisible('details[open] p'))
 console.log(width,'passed')
}
// Test a touch device independently of the reduced-motion media query.
const phone=await browser.newPage({viewport:{width:412,height:865},isMobile:true,hasTouch:true,reducedMotion:'no-preference'})
phone.setDefaultTimeout(6000)
phone.on('pageerror',e=>errors.push(e.message))
phone.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await phone.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
await phone.evaluate(async()=>{
 await document.fonts.ready
 window.motionShifts=[]
 new PerformanceObserver(list=>window.motionShifts.push(...list.getEntries().filter(e=>!e.hadRecentInput).map(e=>[e.value,e.startTime,e.sources.map(s=>[s.node?.nodeName,s.node?.className?.toString(),s.previousRect.y,s.currentRect.y])]))).observe({type:'layout-shift'})
})
assert.equal(await phone.locator('.cursorFX,.growth').count(),0)
await phone.tap('.momo')
await phone.waitForFunction(()=>document.querySelector('.momo span').getAnimations().length>0)
const positions=()=>phone.evaluate(()=>[...document.querySelectorAll('main>section')].map(el=>el.offsetTop))
const before=await positions()
await phone.evaluate(()=>scrollTo({top:300,behavior:'instant'}))
await phone.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('.hero')).getPropertyValue('--sky-shift'))>0)
const distances=await phone.evaluate(()=>['sky','hill','herb'].map(key=>parseFloat(getComputedStyle(document.querySelector('.hero')).getPropertyValue('--'+key+'-shift'))))
assert.ok(distances[0]<distances[1]&&distances[1]<distances[2]&&distances[2]<=70)
await phone.tap('.mobile')
await phone.tap('nav a[href="#skills"]')
await phone.waitForFunction(()=>Math.abs(document.querySelector('#skills').getBoundingClientRect().top-document.querySelector('header').offsetHeight-10)<4)
await phone.waitForTimeout(1100)
await phone.screenshot({path:'shots/touch-skills.png'})
assert.equal(await phone.locator('[role=status]').textContent(),'')
assert.deepEqual(await positions(),before)
assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
assert.deepEqual(await phone.evaluate(()=>window.motionShifts),[])
await phone.emulateMedia({reducedMotion:'reduce'})
await phone.waitForFunction(()=>[...document.querySelectorAll('.book,.drawer,.letter,.description,.route li div')].every(el=>getComputedStyle(el).opacity==='1'))
await phone.tap('.returnHome')
await phone.waitForFunction(()=>scrollY<2)
console.log('Touch motion and layout passed')
assert.deepEqual(errors,[])
}finally{await browser.close();await server.close()}
