import fs from 'node:fs'
const config=JSON.parse(fs.readFileSync('config/site.json'))
const page=fs.readFileSync('index.html','utf8').replace('RUNPOD_URL',config.runpod).replace('LAMBDA_URL',config.lambda)
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',page)
fs.writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+config.baseUrl+'</loc></url></urlset>')
