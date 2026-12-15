import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 page.setDefaultTimeout(4500)
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(process.env.SITE_URL||'http://localhost:5173/',{waitUntil:'networkidle'})
 const go=async sel=>{
   await page.locator(sel).first().evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
   await page.waitForTimeout(320)
 }
 const css=(sel,key)=>page.locator(sel).first().evaluate((e,k)=>getComputedStyle(e)[k],key)
 const tests={
 async journey(){
   for(const [sel,activity] of [['.book','draw'],['.monitor','lab'],['.toolbench','tools'],['.cafe','cafe'],['.nursery','garden'],['#contact','mail']]){
    await go(sel)
    await page.waitForFunction(a=>document.querySelector('main').dataset.momo===a,activity)
   }
   await go('.book')
   assert.equal(await page.locator('main').getAttribute('data-momo'),'draw')
 },
 async environment(){
  await go('.hero')
  await page.hover('.house.left .cottage')
  await page.waitForTimeout(450)
  assert.notEqual(await css('.house.left .door','transform'),'none')
  await page.hover('.west .lavender')
  await page.waitForTimeout(400)
  assert.notEqual(await css('.west .lavender','transform'),'none')
  const b=await page.locator('.scene .butterfly').boundingBox()
  await page.mouse.move(b.x,b.y)
  await page.waitForTimeout(400)
  assert.notEqual(await css('.scene .flight','translate'),'none')
  await page.click('.momo')
  assert.ok(await page.locator('[role=status]').textContent())
  await go('.book')
  await page.locator('.draw').press('Enter')
  assert.equal(await page.locator('.draw .tinyHeart').count(),1)
  for(const selector of ['.projectMomo','.helper']){
    await go(selector)
    await page.click(selector)
    assert.equal(await page.locator(selector+' .tinyHeart').count(),1)
  }
 },
 async borders(){
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  await page.waitForTimeout(200)
  const path='#about .hem path:last-child'
  assert.ok(parseFloat(await css(path,'strokeDashoffset'))>0)
  await go('#projects>h2')
  assert.equal(parseFloat(await css(path,'strokeDashoffset')),0)
  assert.notEqual(await css('.edge','transform'),'none')
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('.edge')).transform==='none')
 },
 async stickers(){
  for(const id of ['lavender','paw','brush','laptop','butterfly']){
   const sel='.collect.token-'+id
   await go(sel)
   await page.click(sel)
   assert.equal(await page.getAttribute(sel,'data-found'),'true')
  }
  await page.reload({waitUntil:'networkidle'})
  await page.click('.scene .albumButton')
  assert.equal(await page.locator('.collection .found').count(),5)
  await page.screenshot({path:'shots/collected.png'})
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog',{state:'detached'})
  await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('denied')};Storage.prototype.getItem=()=>{throw Error('denied')}})
  await page.reload({waitUntil:'networkidle'})
  await page.click('.collect.token-lavender')
  assert.match(await page.innerText('.stickerNotice'),/this visit/)
 },
 async theme(){
  await go('.hero')
  const before=await css('.hills path','fill')
  await page.click('.mode')
  const timing=await page.locator('.constellations').evaluate(el=>el.getAnimations()[0]?.effect.getTiming())
  assert.equal(timing.delay,340)
  assert.equal(timing.delay+timing.duration,800)
  await page.waitForTimeout(880)
  assert.notEqual(await css('.sun','translate'),'none')
  assert.equal(await css('.moon','opacity'),'1')
  assert.equal(await css('.constellations','opacity'),'1')
  assert.notEqual(await css('.pane','filter'),'none')
  assert.notEqual(await css('.hills path','fill'),before)
  await page.click('.mode')
  await page.waitForTimeout(900)
  assert.equal(await css('.sun','opacity'),'1')
  assert.equal(await css('.hills path','fill'),before)
 },
 async quick(){
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:830})
   await go('.hero')
   const anchor=()=>page.locator('h1').boundingBox()
   const initial=await anchor()
   await page.focus('.quick')
   await page.keyboard.press('Enter')
   await page.waitForSelector('.quickview')
   assert.deepEqual(await anchor(),initial)
   assert.equal(await page.evaluate(()=>document.activeElement.className),'dismiss')
   await page.keyboard.press('Shift+Tab')
   assert.ok(await page.evaluate(()=>!!document.activeElement.closest('dialog')))
   await page.keyboard.press('Escape')
   await page.waitForSelector('dialog',{state:'detached'})
   assert.ok(await page.locator('.quick').evaluate(e=>e===document.activeElement))
   await page.click('.quick')
   await page.click('.quickview a[href="#StaySmart"]')
   await page.waitForFunction(()=>Math.abs(document.querySelector('#StaySmart').getBoundingClientRect().top-document.querySelector('header').offsetHeight-10)<4)
   await page.click('.quick')
   await page.click('.dismiss')
   assert.equal(await page.locator('dialog').count(),0)
  }
 },
 async progress(){
  await page.setViewportSize({width:1440,height:900})
  const scroll=async p=>{
   await page.evaluate(r=>scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*r,behavior:'instant'}),p)
   await page.waitForTimeout(120)
  }
  await scroll(0)
  assert.ok(await page.locator('.growth rect').isVisible())
  assert.equal(await css('.growth g:last-child','opacity'),'0')
  await scroll(.5)
  assert.ok(Math.abs(parseFloat(await css('.growth path','strokeDashoffset'))-.5)<.005)
  await scroll(1)
  assert.equal(await css('.growth g:last-child','opacity'),'1')
  assert.equal(parseFloat(await css('.growth path','strokeDashoffset')),0)
  await page.evaluate(()=>document.querySelector('details').open=true)
  await page.waitForTimeout(360)
  await scroll(1)
  assert.equal(await css('.growth g:last-child','opacity'),'1')
 },
 async mobileAlbum(){
   const mobile=await browser.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
   mobile.on('pageerror',e=>errors.push(e.message))
   await mobile.goto(process.env.SITE_URL||'http://localhost:5173/',{waitUntil:'networkidle'})
   for(const id of ['lavender','paw','brush','laptop','butterfly']){
     await mobile.tap('.token-'+id)
     assert.equal(await mobile.getAttribute('.token-'+id,'data-found'),'true')
   }
   await mobile.tap('.letter .albumButton')
   assert.equal(await mobile.locator('.collection .found').count(),5)
   assert.ok(await mobile.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth))
   await mobile.screenshot({path:'shots/sticker-album.png'})
   await mobile.tap('.dismiss')
   await mobile.tap('.quick')
   await mobile.screenshot({path:'shots/recruiter.png'})
   await mobile.tap('.dismiss')
   await mobile.close()
 },
 // more tests
 }
 for(const name of process.argv.slice(2).length?process.argv.slice(2):Object.keys(tests)){
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.setViewportSize({width:1440,height:900})
  await tests[name]()
  assert.deepEqual(errors,[])
  console.log(name,'passed')
 }
}finally{await browser.close()}
