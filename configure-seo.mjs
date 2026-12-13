import {access,readFile,writeFile} from 'node:fs/promises'
import {dirname,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'

const marker=/<!-- sk-public-url:start -->[\s\S]*?<!-- sk-public-url:end -->/
const robots='User-agent: *\nAllow: /\n'
const escapeXml=value=>value.replace(/[&<>"']/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[character]))

export async function configureSeo(directory,address){
 const index=resolve(directory,'index.html')
 const html=await readFile(index,'utf8')
 if(!marker.test(html))throw new Error('The S|K metadata marker is missing from index.html.')
 if(!address){
  await writeFile(resolve(directory,'robots.txt'),robots)
  return ['robots.txt']
 }
 const site=new URL(address)
 if(site.protocol!=='https:'||site.username||site.password||site.search||site.hash){
  throw new Error('Supply the final HTTPS homepage URL without credentials, query parameters or a fragment.')
 }
 if(site.pathname.endsWith('/index.html'))site.pathname=site.pathname.slice(0,-10)
 if(!site.pathname.endsWith('/'))site.pathname+='/'
 const sitemap=new URL('sitemap.xml',site)
 const pageFiles=[['',index]]
 const bevHubPage=resolve(directory,'bevhub/index.html')
 const hasBevHubPage=await access(bevHubPage).then(()=>true,error=>{if(error.code==='ENOENT')return false;throw error})
 if(hasBevHubPage)pageFiles.push(['bevhub/',bevHubPage])
 const urls=[]
 for(const [route,file] of pageFiles){
  const canonical=escapeXml(new URL(route,site).href)
  const source=file===index?html:await readFile(file,'utf8')
  if(!marker.test(source))throw new Error('The S|K metadata marker is missing from '+file)
  const block='<!-- sk-public-url:start --><link rel="canonical" href="'+canonical+'"><meta property="og:url" content="'+canonical+'"><!-- sk-public-url:end -->'
  await writeFile(file,source.replace(marker,()=>block))
  urls.push('<url><loc>'+canonical+'</loc></url>')
 }
 await writeFile(resolve(directory,'robots.txt'),robots+'Sitemap: '+sitemap.href+'\n')
 await writeFile(resolve(directory,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n')
 return ['robots.txt','sitemap.xml']
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 if(!process.argv[2]){
  console.error('Usage: node configure-seo.mjs <final HTTPS homepage URL>')
  process.exitCode=1
 }else{
  await configureSeo(dirname(fileURLToPath(import.meta.url)),process.argv[2])
  console.log('Updated the S|K canonical URL, Open Graph URL, sitemap and robots.txt.')
 }
}
