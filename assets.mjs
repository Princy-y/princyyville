import sharp from 'sharp'
import fs from 'node:fs'
const dir=process.argv[2]
const [bg,sheet]=fs.readdirSync(dir).filter(x=>x.endsWith('.png')).sort().map(x=>dir+'/'+x)
await sharp(bg).webp({quality:89}).toFile('public/town.webp')
const boxes=[[0,0,419,409],[423,0,406,409],[835,0,419,409],[0,414,417,397],[418,414,416,397],[835,414,419,397],[0,814,426,429],[436,833,363,411],[818,829,436,401]]
for(const [i,[left,top,width,height]] of boxes.entries()){
 await sharp(sheet).extract({left,top,width,height}).webp({quality:91}).toFile('public/'+i+'.webp')
}
