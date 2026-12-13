import {build} from 'esbuild'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {basename,dirname,relative,resolve} from 'node:path'
import {configureSeo} from './configure-seo.mjs'
import {metadata,profiles,publicPages} from './seo-pages.mjs'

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
const base=new URL(process.env.SK_SITE_URL||'https://bevhub.dpdns.org/')
if(!base.pathname.endsWith('/'))base.pathname+='/'
const content=await build({
 stdin:{contents:"export * from './kalka-content'; export {productVision} from './kalka-editorial';",resolveDir:app,sourcefile:'seo-content.ts',loader:'ts'},
 bundle:true,write:false,platform:'node',format:'esm'
})
const facts=await import('data:text/javascript;base64,'+Buffer.from(content.outputFiles[0].contents).toString('base64'))
const head='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f5f2e9"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><!-- sk-public-url:start --><!-- sk-public-url:end -->'+metadata({title:facts.homeSeo.title[0],description:facts.homeSeo.description[0],base})+profiles(base,facts)
const body='<body><!-- '+notices+' --><div id="app"><main style="padding:2rem;max-width:48rem;margin:auto;font:1rem/1.6 system-ui;color:#242622"><h1>Суннат Касимов — Full-Stack разработчик</h1><p>Работаю с веб-приложениями и серверной архитектурой в Узбекистане. Я CEO и ведущий разработчик STAI и основатель BevHub.</p><p><a href="/bevhub/">BevHub — AI-инструменты для SMM</a> · <a href="https://www.stai.uz/uz/analytics-landing">STAI</a> · <a href="https://t.me/kas1mov_sa">Telegram</a></p></main></div>'
const outdir=resolve('dist')
const result=await build({
 stdin:{contents:"import 'kalka-fonts'; import {createRoot} from 'react-dom/client'; import {TheWorkingDraftSketchCorridor} from './TheWorkingDraftSketchCorridor'; document.body.style.margin='0'; createRoot(document.getElementById('app')).render(<TheWorkingDraftSketchCorridor />);",resolveDir:app,sourcefile:'portfolio-entry.tsx',loader:'tsx'},
 entryNames:'portfolio',assetNames:'assets/[name]-[hash]',chunkNames:'assets/[name]-[hash]',outdir,write:false,bundle:true,minify:true,format:'esm',splitting:true,jsx:'automatic',target:'es2020',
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
await publicPages(outdir,base,facts,facts.productVision)
await configureSeo(outdir,base.href)
await writeFile(resolve(outdir,'configure-seo.mjs'),await readFile('configure-seo.mjs','utf8'))
await writeFile(resolve(outdir,'DEPLOY.txt'),[
 'S|K — Sunnat Kasimov',
 'Serve this directory over HTTP or HTTPS. Use the standalone HTML for direct file playback.',
 'Once the final HTTPS homepage URL is known, run node configure-seo.mjs <URL> in this directory before uploading.',
 'That command adds the canonical and Open Graph URLs and creates sitemap.xml. Use robots.txt at the hostname root.',
 'The sitemap lists the home and BevHub HTML pages. Corridor rooms use in-page fragments.'
].join('\n')+'\n')
