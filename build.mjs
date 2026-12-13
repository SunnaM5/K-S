import {build} from 'esbuild'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {basename,dirname,relative,resolve} from 'node:path'
import {configureSeo} from './configure-seo.mjs'

const app=resolve('source/src/components/generated')
const fontRoot=resolve('node_modules/@fontsource-variable')
const fonts=['roboto-condensed','golos-text']
const sourceRoot=resolve('source/assets')
const names={ 'Roboto Condensed Variable':'Roboto Condensed','Golos Text Variable':'Golos Text' }
const fontRules=(await Promise.all(fonts.map(async font=>{
 const stylesheet=await readFile(resolve(fontRoot,font,'index.css'),'utf8')
 return [...stylesheet.matchAll(/@font-face\s*\{[^}]+\}/g)].map(match=>match[0]).filter(block=>/-cyrillic-wght|-latin(?:-ext)?-wght/.test(block)).map(block=>block.replace(/\.\/files\//g,font+'/files/'))
}))).flat().join('\n').replace(/Roboto Condensed Variable|Golos Text Variable/g,match=>names[match]).replaceAll('font-display: swap','font-display: optional')

const assets={
 name:'kalka-assets',
 setup(builder){
  builder.onResolve({filter:/\.webp$/},args=>({
   path:resolve(sourceRoot,basename(args.path))
  }))
  builder.onResolve({filter:/\.woff2$/},args=>({path:resolve(fontRoot,args.path)}))
  builder.onResolve({filter:/^kalka-fonts$/},()=>({path:'fonts',namespace:'kalka-fonts'}))
  builder.onLoad({filter:/.*/,namespace:'kalka-fonts'},()=>({contents:fontRules,loader:'css',resolveDir:fontRoot}))
 }
}
const notices=(await Promise.all(['react','react-dom','scheduler'].map(name=>readFile('node_modules/'+name+'/LICENSE','utf8')).concat(fonts.map(font=>readFile(resolve(fontRoot,font,'LICENSE'),'utf8'))))).join('\n\n').replaceAll('--','- -')
const person={'@context':'https://schema.org','@type':'Person',name:'Sunnat Kasimov',alternateName:'Суннат Касимов',jobTitle:'Full-Stack Developer and Backend Specialist',worksFor:{'@type':'Organization',name:'STAI',url:'https://www.stai.uz/uz/analytics-landing'},sameAs:['https://t.me/kas1mov_sa','https://instagram.com/kas1mov_sa']}
const description='Портфолио Сунната Касимова: фулстек-разработка, бэкенд, проекты, услуги, компания STAI и BevHub.'
const title='S|K — Суннат Касимов'
const favicon=(await readFile('source/assets/sk-favicon.svg','utf8')).trim()
const icon='data:image/svg+xml,'+encodeURIComponent(favicon)
const head='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f5f2e9"><meta name="description" content="'+description+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"><meta property="og:type" content="website"><meta property="og:site_name" content="S|K"><meta property="og:locale" content="ru_RU"><!-- sk-public-url:start --><!-- sk-public-url:end --><title>'+title+'</title><link rel="icon" type="image/svg+xml" href="'+icon+'"><script type="application/ld+json">'+JSON.stringify(person)+'</script>'
const body='<body><!-- '+notices+' --><div id="app"></div><noscript><main><h1>S|K — Суннат Касимов</h1><p>Фулстек-разработчик и специалист по бэкенду. Основатель и CEO STAI. Основатель BevHub.</p><p><a href="https://t.me/kas1mov_sa">Telegram</a> · <a href="tel:+998990501918">+998 99 050 19 18</a></p></main></noscript>'
const outdir=resolve('dist')
const result=await build({
 stdin:{contents:"import 'kalka-fonts'; import {createRoot} from 'react-dom/client'; import {TheWorkingDraftSketchCorridor} from './TheWorkingDraftSketchCorridor'; document.body.style.margin='0'; createRoot(document.getElementById('app')).render(<TheWorkingDraftSketchCorridor />);",resolveDir:app,sourcefile:'portfolio-entry.tsx',loader:'tsx'},
 entryNames:'portfolio',assetNames:'assets/[name]-[hash]',chunkNames:'assets/[name]-[hash]',nodePaths:[resolve('work/qa/node_modules')],outdir,write:false,bundle:true,minify:true,format:'esm',splitting:true,jsx:'automatic',target:'es2020',
 loader:{'.webp':'file','.woff2':'file'},plugins:[assets],define:{'process.env.NODE_ENV':'"production"'},legalComments:'inline'
})
const emitted=new Set(result.outputFiles.map(file=>file.path))
const webPath=path=>'./'+relative(outdir,path).replaceAll('\\','/')
for(const file of result.outputFiles){
 await mkdir(dirname(file.path),{recursive:true})
 // JS asset values are consumed by img elements, so they resolve against the HTML.
 const data=file.path.endsWith('.js')?file.text.replace(/(["'])(\.{1,2}\/[^"'\s]+\.webp)\1/g,(match,quote,url)=>{
  const asset=resolve(dirname(file.path),url)
  return emitted.has(asset)?quote+webPath(asset)+quote:match
 }):file.contents
 await writeFile(file.path,data)
}
const fontNames=result.outputFiles.map(file=>basename(file.path)).filter(name=>name.includes('-cyrillic-wght-')&&name.endsWith('.woff2'))
const preload=fontNames.map(name=>'<link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/'+name+'">').join('')
const styles=result.outputFiles.filter(file=>file.path.endsWith('.css')).map(file=>'<link rel="stylesheet" href="'+webPath(file.path)+'">').join('')
await writeFile(resolve(outdir,'index.html'),head+preload+styles+'</head>'+body+'<script type="module" src="./portfolio.js"></script></body></html>')
await configureSeo(outdir,process.env.SK_SITE_URL)
await writeFile(resolve(outdir,'configure-seo.mjs'),await readFile('configure-seo.mjs','utf8'))
await writeFile(resolve(outdir,'DEPLOY.txt'),[
 'S|K — Sunnat Kasimov',
 'Serve this directory over HTTP or HTTPS. Use the standalone HTML for direct file playback.',
 'Once the final HTTPS homepage URL is known, run node configure-seo.mjs <URL> in this directory before uploading.',
 'That command adds the canonical and Open Graph URLs and creates sitemap.xml. Use robots.txt at the hostname root.',
 'The sitemap lists the homepage because the room routes use in-page fragments.'
].join('\n')+'\n')
