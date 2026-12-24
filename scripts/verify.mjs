import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('dist/index.html','utf8')
assert.equal(html.split('<article>').length,5)
assert(fs.readFileSync('dist/sitemap.xml','utf8').includes('/gpu-vs-api/'))
const fields=xs=>xs.map(valueAsNumber=>({valueAsNumber}))
const result={}
const card={querySelectorAll:()=>fields([1,1]),querySelector:key=>result[key]??={}}
const doc={querySelectorAll:key=>key==='input'?fields([1000,500,2,6,720,0,5000]):[card],querySelector:()=>({})}
new Function('document',html.split('<script>')[1].split('</script>')[0])(doc)
assert.match(result.output.textContent,/216,000,000 tokens.*4800 requests/)
console.log('Break-even verified')
