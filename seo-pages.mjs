import {mkdir,writeFile,copyFile} from 'node:fs/promises'
import {resolve} from 'node:path'

export const escape=(value)=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const url=(base,path)=>new URL(path,base).href
const ld=value=>'<script type="application/ld+json">'+JSON.stringify(value).replaceAll('<','\\u003c')+'</script>'
const tag=(key,value,attribute='property')=>'<meta '+attribute+'="'+key+'" content="'+escape(value)+'">'
const link=(href,label)=>'<a href="'+escape(href)+'">'+escape(label)+'</a>'
const assetsStyle=':root{color-scheme:light;background:#f5f2e9;color:#242622;font:18px/1.65 system-ui,sans-serif}body{margin:0}main{max-width:680px;margin:auto;padding:36px 24px 64px}h1{font-size:clamp(2.6rem,12vw,5rem);line-height:1.02;margin:.5em 0;letter-spacing:-.05em}h2{font-size:1.35rem;line-height:1.25;margin:1.75em 0 .45em}a{color:#2549cf;text-underline-offset:4px}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}nav{padding-bottom:16px;border-bottom:1px solid #a6a095}p{margin:.6em 0}footer{margin-top:2.5em;padding-top:1em;border-top:1px solid #a6a095}figure{margin:1.5em 0}img{display:block;width:min(100%,440px);height:auto;border:1px solid #a6a095}figcaption{font-size:.83rem;color:#424039}'

export function metadata({title,description,base,type='website',imageAlt='S|K — Sunnat Kasimov, Full-Stack Developer'}){
 const image=url(base,'sk-social.jpg')
 return '<title>'+escape(title)+'</title>'+tag('description',description,'name')+
  tag('og:title',title)+tag('og:description',description)+tag('og:type',type)+tag('og:site_name','S|K')+tag('og:locale','ru_RU')+
  tag('og:image',image)+tag('og:image:width','1200')+tag('og:image:height','630')+tag('og:image:alt',imageAlt)+
  tag('twitter:card','summary_large_image','name')+tag('twitter:title',title,'name')+tag('twitter:description',description,'name')+
  tag('twitter:image',image,'name')+tag('twitter:image:alt',imageAlt,'name')
}

export function profiles(base,{projects,studio,contacts}){
 const site=url(base,'')
 const profile=site+'#sunnat-kasimov', company=site+'#stai', brand=site+'#bevhub'
 const graph=[
  {'@type':'WebSite','@id':site+'#website',url:site,name:'S|K — Sunnat Kasimov',publisher:{'@id':profile}},
  {'@type':'ProfilePage','@id':site+'#profile',url:site,name:'S|K — Sunnat Kasimov',mainEntity:{'@id':profile},isPartOf:{'@id':site+'#website'},mentions:[{'@id':company},{'@id':brand},...projects.map(project=>({'@id':project.link}))]},
  {'@type':'Person','@id':profile,name:'Sunnat Kasimov',alternateName:'Суннат Касимов',url:site,jobTitle:'Full-Stack Developer and Backend Specialist',homeLocation:{'@type':'Country',name:'Uzbekistan'},worksFor:{'@id':company},sameAs:[contacts[0].href,contacts[2].href]},
  {'@type':'Organization','@id':company,name:'STAI',url:studio.link,founder:{'@id':profile}},
  {'@type':'Brand','@id':brand,name:'BevHub',url:url(base,'bevhub/'),sameAs:[contacts[1].href,contacts[3].href]},
  ...projects.map(project=>({'@type':'WebSite','@id':project.link,url:project.link,name:project.name,description:project.desc[0]}))
 ]
 return ld({'@context':'https://schema.org','@graph':graph})
}

export async function publicPages(directory,base,{chapters,projects,bevhub,contacts},productVision){
 const productUrl=url(base,'bevhub/')
 const title='BevHub — AI-инструменты для SMM | Sunnat Kasimov'
 const description='BevHub — проект Сунната Касимова для создания рекламного контента с ИИ. Сценарий генерации видео для SMM, публичная витрина и планы развития.'
 const shell=(meta,content)=>'<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f5f2e9"><link rel="icon" type="image/svg+xml" href="/favicon.svg">'+meta+'<style>'+assetsStyle+'</style></head><body><main>'+content+'</main></body></html>'
 const nav='<nav aria-label="Навигация">'+link('/','S|K — портфолио Сунната Касимова')+'</nav>'
 const content=nav+'<article><h1>BevHub</h1><p>'+escape(chapters.bevhub.intro[0])+'</p><p>'+escape(bevhub.vision[0])+'</p><figure><img src="/bevhub/exhibit.webp" width="506" height="506" alt="Графитовая иллюстрация экспозиции BevHub"><figcaption>Экспозиция BevHub в портфолио S|K</figcaption></figure>'+
 productVision.map(item=>'<section><h2>'+escape(item.title[0])+'</h2><p>'+escape(item.body[0])+'</p></section>').join('')+
 '<h2>Где посмотреть проект</h2><ul><li>'+link(projects[5].link,'Открыть витрину BevHub AI SMM')+'</li><li>'+link('/#bevhub','Посетить комнату BevHub в коридоре')+'</li><li>'+link(contacts[1].href,'Канал BevHub в Telegram')+'</li><li>'+link(contacts[3].href,'BevHub в Instagram')+'</li></ul></article>'
 const structured=ld({'@context':'https://schema.org','@type':'AboutPage','@id':productUrl+'#page',url:productUrl,name:title,description,about:{'@type':'Brand','@id':url(base,'#bevhub'),name:'BevHub'},author:{'@type':'Person','@id':url(base,'#sunnat-kasimov'),name:'Sunnat Kasimov'},isPartOf:{'@id':url(base,'#website')}})
 await mkdir(resolve(directory,'bevhub'),{recursive:true})
 await writeFile(resolve(directory,'bevhub/index.html'),shell(metadata({title,description,base})+structured+'<!-- sk-public-url:start --><!-- sk-public-url:end -->',content))
 await writeFile(resolve(directory,'404.html'),shell('<title>Страница не найдена — S|K</title><meta name="robots" content="noindex">',nav+'<h1>Страница не найдена</h1><p>'+link('/','Вернуться в портфолио')+'</p>'))
 await copyFile('source/assets/sk-favicon.svg',resolve(directory,'favicon.svg'))
 await copyFile('source/assets/sk-social.jpg',resolve(directory,'sk-social.jpg'))
 await copyFile('source/assets/bevhub.webp',resolve(directory,'bevhub/exhibit.webp'))
}
