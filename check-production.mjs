import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const server=await preview()
const browser=await chromium.launch({channel:'chrome'})
try{
for(const width of [1200,360,320]){
 const page=await browser.newPage({viewport:{width,height:width===1200?710:740},reducedMotion:width===320?'reduce':'no-preference'})
 await page.addInitScript(()=>{
 window.cls=0
 new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.cls+=e.value})).observe({type:'layout-shift',buffered:true})
 new PerformanceObserver(l=>window.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true})
 })
 await page.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
 await page.waitForTimeout(1200); console.log(width,await page.evaluate(()=>({lcp:window.lcp,cls,bytes:performance.getEntriesByType('resource').reduce((a,b)=>a+b.encodedBodySize,0),width:document.documentElement.scrollWidth,role:document.querySelector('.role').innerText})))
 if(width===1200 && process.argv.includes('--preview'))await page.screenshot({path:'public/preview.jpg',quality:88,clip:{x:0,y:80,width,height:630}})
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
 await page.focus('.momo')
 await page.keyboard.press('Enter')
 await page.keyboard.press('Tab')
 assert.equal(await page.evaluate(()=>document.activeElement.hash),'#projects')
 await page.keyboard.press('Escape')
 assert.equal(await page.evaluate(()=>document.activeElement.className),'momo')
 await page.goto(server.resolvedUrls.local[0]+'#StaySmart-study')
 await page.waitForSelector('#StaySmart-study[open]')
}
}finally{await browser.close();await server.close()}


