import {useId,useState} from 'react'
import {projects,tr} from './kalka-content'
import type {Label,Locale} from './kalka-content'
import {projectSites} from './kalka-project-sites'

export const allProjectSites = [
 ...projects.map(({name,link})=>({name,url:new URL(link).href})),
 ...projectSites
]
export const moreWorks=['Другие работы','Boshqa ishlar','More work'] as const

export function ProjectDirectory({lang,label=moreWorks,sites=projectSites}:{lang:Locale;label?:Label;sites?:readonly {name:string;url:string}[]}){
 const [query,setQuery]=useState('')
 const field=useId()
 const term=query.trim().toLowerCase()
 const results=sites.filter(({name,url})=>name.toLowerCase().includes(term)||url.toLowerCase().includes(term))
 return <section className="kalka-project-directory" aria-label={tr(lang,label)}>
  <label htmlFor={field}>{tr(lang,['Поиск по названию или адресу','Nom yoki manzil bo‘yicha qidirish','Search by name or address'])}</label>
  <input id={field} type="search" value={query} onChange={event=>setQuery(event.currentTarget.value)}/>
  <p role="status">{tr(lang,['Сайтов в списке','Ro‘yxatdagi saytlar','Sites listed'])} — {results.length}</p>
  {results.length===0?<p>{tr(lang,['Ничего не найдено. Попробуйте другой запрос.','Hech narsa topilmadi. Boshqa so‘rovni sinab ko‘ring.','No matches. Try another search.'])}</p>:
   <ul>{results.map(({name,url})=><li key={url}>
    <a href={url} target="_blank" rel="noreferrer">
     <span><strong>{name}</strong><small>{new URL(url).hostname}</small></span>
     <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"><path d="M5 19 19 5M9 5h10v10"/></svg>
    </a>
   </li>)}</ul>}
 </section>
}
