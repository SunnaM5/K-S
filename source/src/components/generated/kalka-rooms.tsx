
import {useId,useRef,useState} from 'react'
import {bevhub,bevhubPageUrl,chapters,contacts,copy,projects,studio,tr} from './kalka-content'
import type {Chapter,Locale,Label} from './kalka-content'
import {archive,cases,company,expandedServices,productVision,skillExhibits,skillLevels,words} from './kalka-editorial'
import type {Note} from './kalka-editorial'
import {publicViews} from './kalka-public-views'
import {projectSites} from './kalka-project-sites'
import {AboutBook} from './kalka-about'

export function OutMark(){
 return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"><path d="M5 19 19 5M9 5h10v10"/></svg>
}
function Reference({url,label,primary=false,subject}:{url:string;label:string;primary?:boolean;subject?:string}){
 return <a className={primary?'kalka-link kalka-primary':'kalka-link'} href={url} aria-label={subject?label+' / '+subject:undefined} target={url.startsWith('tel:')?undefined:'_blank'} rel={url.startsWith('tel:')?undefined:'noreferrer'}>{label}<OutMark/></a>
}
function Chips({items}:{items:string[]}){
 return <ul className="kalka-tools">{items.map(item=><li key={item}>{item}</li>)}</ul>
}
function Notes({lang,items,firstOpen=false}:{lang:Locale;items:Note[];firstOpen?:boolean}){
 const group=useId()
 return <div className="kalka-orderbook kalka-notes">{items.map((item,index)=><details key={item.title[2]} name={group} open={firstOpen&&index===0?true:undefined}>
  <summary>{tr(lang,item.title)}</summary><p>{tr(lang,item.body)}</p>
 </details>)}</div>
}

const diagramWords:Record<string,Label>={
 Client:['Клиент','Mijoz','Client'],Data:['Данные','Ma’lumot','Data'],Schema:['Схема','Sxema','Schema'],Records:['Записи','Yozuvlar','Records'],
 Brief:['Задание','Topshiriq','Brief'],Model:['Модель','Model','Model'],Review:['Проверка','Tekshiruv','Review'],
 Event:['Событие','Hodisa','Event'],Delivery:['Доставка','Yetkazish','Delivery'],Build:['Сборка','Yig‘ish','Build'],Deploy:['Запуск','Ishga tushirish','Deploy'],
 Budget:['Бюджет','Byudjet','Budget'],Parts:['Детали','Qismlar','Parts'],Catalog:['Каталог','Katalog','Catalog'],Product:['Товар','Mahsulot','Product'],
 Store:['Магазин','Do‘kon','Store'],'Staff client':['Клиент CRM','CRM mijozi','Staff client'],Clinic:['Клиника','Klinika','Clinic'],
 Admin:['Админка','Boshqaruv','Admin'],Generation:['Генерация','Generatsiya','Generation']
}
function Blueprint({lang,flow,onReveal}:{lang:Locale;flow:string[];onReveal?:()=>void}){
 return <div className="kalka-blueprint" aria-label={tr(lang,words.diagram)}>
  <ol>{flow.map((item,index)=><li key={item}><span aria-hidden="true">{index+1}</span>{diagramWords[item]?tr(lang,diagramWords[item]):item}</li>)}</ol>
  {onReveal&&<button type="button" onClick={onReveal}>{tr(lang,words.architecture)}<OutMark/></button>}
 </div>
}

function SkillExhibition({lang}:{lang:Locale}){
 const [focus,setFocus]=useState(0)
 const skill=skillExhibits[focus]
 return <div className="kalka-skill">
  <div className="kalka-skill-rail" aria-label={tr(lang,chapters.skills.title)}>
   {skillExhibits.map((item,i)=><button key={item.title[2]} type="button" aria-pressed={focus===i} onClick={()=>setFocus(i)}><span aria-hidden="true">{i+1}</span>{tr(lang,item.title)}</button>)}
  </div>
  <section className="kalka-skill-drawer"  key={focus}>
   <h3>{tr(lang,skill.title)}</h3><Blueprint lang={lang} flow={skill.flow}/>
   <h4>{tr(lang,words.focus)}</h4>
   <p role="status">{tr(lang,skill.body)}</p>
   <p className="kalka-skill-level">{tr(lang,skillLevels[focus])}</p>
   <h4>{tr(lang,words.studying)}</h4><Chips items={skill.stack}/>
  </section>
 </div>
}

function CaseStudy({lang,projectIndex,art}:{lang:Locale;projectIndex:number;art:string}){
 const [tab,setTab]=useState(0)
 const project=projects[projectIndex]
 const entry=cases[project.id as keyof typeof cases]
 const tabs=[words.overview,words.features,words.architecture,words.contribution]
 const body=[entry.purpose,entry.workflow,entry.architecture,entry.role]
 const publicView=publicViews[project.id]
 const artworkAlt=tr(lang,[
  'Графитовая иллюстрация проекта '+project.name,
  project.name+' loyihasining grafit chizmasi',
  'Graphite illustration for '+project.name
 ])
 return <article className={'kalka-project-copy kalka-tint-'+project.tone}>
  <h3>{project.name}</h3><p>{tr(lang,project.desc)}</p>
  <figure className="kalka-mobile-art"><img src={art} alt={artworkAlt} decoding="async" width="506" height="506"/></figure>
  <div className="kalka-case-tabs" aria-label={tr(lang,copy.projectList)}>
   {tabs.map((label,index)=><button key={label[2]} type="button" aria-pressed={tab===index} onClick={()=>setTab(index)}>{tr(lang,label)}</button>)}
  </div>
  <section className="kalka-case-panel" aria-live="polite">
   <h4>{tr(lang,tabs[tab])}</h4><p>{tr(lang,body[tab])}</p>
   {tab===1&&<Blueprint lang={lang} flow={entry.flow} onReveal={()=>setTab(2)}/>}
   {tab===2&&<Chips items={project.stack}/>}
  </section>
  <Reference primary url={project.link} label={tr(lang,copy.website)} subject={project.name}/>
  {publicView&&<details className="kalka-public-view"><summary>{tr(lang,['Снимок публичного сайта','Ochiq sayt surati','Public site screenshot'])}</summary>
   <a href={project.link} target="_blank" rel="noreferrer"><img src={publicView} alt={project.name} width="880" height="584" loading="lazy" decoding="async"/></a>
  </details>}
 </article>
}

const moreWorks=['Другие работы','Boshqa ishlar','More work'] as const

function ProjectDirectory({lang}:{lang:Locale}){
 const [query,setQuery]=useState('')
 const field=useId()
 const term=query.trim().toLowerCase()
 const results=projectSites.filter(({name,url})=>name.toLowerCase().includes(term)||url.includes(term))
 return <section className="kalka-project-directory" aria-label={tr(lang,moreWorks)}>
  <label htmlFor={field}>{tr(lang,['Поиск по названию или адресу','Nom yoki manzil bo‘yicha qidirish','Search by name or address'])}</label>
  <input id={field} type="search" value={query} onChange={event=>setQuery(event.currentTarget.value)}/>
  <p role="status">{tr(lang,['Сайтов в списке','Ro‘yxatdagi saytlar','Sites listed'])} — {results.length}</p>
  {results.length===0?<p>{tr(lang,['Ничего не найдено. Попробуйте другой запрос.','Hech narsa topilmadi. Boshqa so‘rovni sinab ko‘ring.','No matches. Try another search.'])}</p>:
   <ul>{results.map(({name,url})=><li key={url}>
    <a href={url} target="_blank" rel="noreferrer">
     <span><strong>{name}</strong><small>{new URL(url).hostname}</small></span><OutMark/>
    </a>
   </li>)}</ul>}
 </section>
}

function ProjectGallery({lang,projectIndex,projectArt,onProject}:{lang:Locale;projectIndex:number;projectArt:string[];onProject:(index:number)=>void}){
 const [view,setView]=useState<'exhibits'|'directory'|'archive'>('exhibits')
 const exhibitsTitle=useRef<HTMLButtonElement>(null)
 return <>
  <div className="kalka-case-tabs kalka-gallery-tabs">
   <button ref={exhibitsTitle} type="button" aria-pressed={view==='exhibits'} onClick={()=>setView('exhibits')}>{tr(lang,['Экспонаты','Eksponatlar','Exhibits'])}</button>
   <button type="button" aria-pressed={view==='directory'} onClick={()=>setView('directory')}>{tr(lang,moreWorks)}</button>
   <button type="button" aria-pressed={view==='archive'} onClick={()=>setView('archive')}>{tr(lang,['Архив','Arxiv','Archive'])}</button>
  </div>
  {view==='directory'?<ProjectDirectory lang={lang}/>:view==='archive'?<section className="kalka-orderbook kalka-archive" aria-label={tr(lang,words.archive)}>{archive.map(entry=>{
   const index='caseId' in entry?projects.findIndex(project=>project.id===entry.caseId):-1
   return <details name="kalka-archive" key={entry.name}>
    <summary>{entry.name}</summary>
    {'body' in entry&&entry.body&&<p>{tr(lang,entry.body)}</p>}
    <p>{tr(lang,words.archiveStatus)}</p>
    {index>=0&&<button type="button" className="kalka-archive-open" onClick={()=>{
     onProject(index);setView('exhibits');exhibitsTitle.current?.focus()
    }}>{projects[index].name}<OutMark/></button>}
   </details>
  })}</section>:<>
   <nav className="kalka-exhibits" aria-label={tr(lang,copy.projectList)}>
    {projects.map((project,i)=><button type="button" key={project.id} onClick={()=>onProject(i)} aria-pressed={i===projectIndex} className={'kalka-tint-'+project.tone}><span aria-hidden="true">{i+1}</span>{project.name}</button>)}
   </nav>
   <CaseStudy key={projects[projectIndex].id} lang={lang} projectIndex={projectIndex} art={projectArt[projectIndex]}/>
  </>}
 </>
}

export default function ChapterRoom({kind,lang,projectIndex,projectArt,roomArt,onProject}:{kind:Chapter;lang:Locale;projectIndex:number;projectArt:string[];roomArt:Record<Chapter,string>;onProject:(index:number)=>void}){
 if(kind==='about')return <AboutBook lang={lang} roomArt={roomArt}/>
 const room=chapters[kind]
 const title=tr(lang,room.title)
 return <div className={'kalka-room-grid kalka-'+kind}>
  <article className="kalka-info">
   <h2 id="draft-sheet-title">{title}</h2>
   <p className="kalka-lede">{tr(lang,room.intro)}</p>
   {kind==='skills'&&<SkillExhibition lang={lang}/>}
   {kind==='work'&&<ProjectGallery lang={lang} projectIndex={projectIndex} projectArt={projectArt} onProject={onProject}/>}
   {kind==='studio'&&<div className="kalka-room-details"><Blueprint lang={lang} flow={lang==='ru'?['Задача','Данные','Продукт']:lang==='uz'?['Vazifa','Ma’lumot','Mahsulot']:['Problem','Data','Product']}/><Notes lang={lang} items={company} firstOpen/><Reference primary url={studio.link} label={tr(lang,copy.website)}/></div>}
   {kind==='bevhub'&&<div className="kalka-room-details"><Blueprint lang={lang} flow={[bevhub.source,bevhub.generation,bevhub.output].map(step=>tr(lang,step))}/><Notes lang={lang} items={productVision} firstOpen/><Reference primary url={projects[5].link} label={tr(lang,copy.website)}/><Reference url={contacts[1].href} label={tr(lang,bevhub.channel)}/><a className="kalka-link" href={bevhubPageUrl}>{tr(lang,['О направлении BevHub','BevHub yo‘nalishi haqida','About BevHub'])}<OutMark/></a></div>}
   {kind==='services'&&<Notes lang={lang} items={expandedServices}/>}
   {kind==='contact'&&<div className="kalka-address">{contacts.map((contact,i)=><a href={contact.href} key={contact.href} target={i===4?undefined:'_blank'} rel={i===4?undefined:'noreferrer'}><span>{tr(lang,contact.title)}</span><strong>{contact.handle}</strong><OutMark/></a>)}</div>}
  </article>
  {kind!=='work'&&<figure className="kalka-mobile-art kalka-room-photo"><img src={roomArt[kind]} alt="" loading="lazy" decoding="async" width="506" height="506"/></figure>}
  {kind==='contact'&&<p className="kalka-continue">{tr(lang,copy.continueHome)}</p>}
 </div>
}
