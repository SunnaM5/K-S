import {useId,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import {chapters,copy,projects,studio,tr} from './kalka-content'
import type {Chapter,Locale,Label} from './kalka-content'
import {education} from './kalka-editorial'
import {aboutCopy,approach,capabilities,companies,experience,goals,journey,principles,processExamples} from './kalka-about-content'
import type {ExperienceEvidence} from './kalka-about-content'
import {allProjectSites,ProjectDirectory} from './kalka-project-directory'
import {projectSites} from './kalka-project-sites'
import {StaiPreview} from './kalka-stai-preview'
import workspace from '../../../assets/about-workspace.webp'
import './kalka-about.css'

type Entry={title:Label;body:Label}
const leaves=['journey','practice','process','companies','growth'] as const
type Leaf=typeof leaves[number]

function Arrow({external=false}:{external?:boolean}){
 return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={external?'M5 19 19 5M9 5h10v10':'M4 12h15m-6-6 6 6-6 6'}/></svg>
}

function MarginalSketch({stage}:{stage:number}){
 const lines=[
  'M18 40c-5-9-1-19 9-22 14-6 25 6 21 17-2 6-8 10-9 16H26l-1-6-7-5Zm8 16h13m-11 5h9M33 8v5M10 17l5 4m37-4-4 4M7 34h6m43 0h6M30 47l-3-14 6 4 5-4-3 14',
  'm8 24 25-14 24 15-24 15L8 24Zm0 11 25 15 24-14M8 45l25 15 24-15M33 39v21M4 23l29-17 28 17M14 26l19-11 19 11',
  'M11 16h44v28H11zM6 49h53v5H6zM17 22h32v16H17zM23 30l5 4-5 4m10 0h9M11 12H6v8m49-8h5v8M9 59h45',
  'M12 53h44M20 53V38h7v15m6 0V28h7v25m6 0V15h7v38M9 32l13-11 8 3L47 9m-8 0h8v8'
 ]
 return <svg className="kalka-about-sketch" viewBox="0 0 66 66" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength="1" d={lines[stage]}/></svg>
}

function Disclosures({items,lang,firstOpen=false,children}:{items:readonly Entry[];lang:Locale;firstOpen?:boolean;children?:(index:number)=>ReactNode}){
 const group=useId()
 return <div className="kalka-about-disclosures">{items.map((item,index)=><details key={item.title[2]} name={group} open={firstOpen&&index===0?true:undefined}>
  <summary>{tr(lang,item.title)}</summary>
  <div className="kalka-about-detail"><p>{tr(lang,item.body)}</p>{children?.(index)}</div>
 </details>)}</div>
}

function Timeline({lang}:{lang:Locale}){
 const group=useId()
 return <ol className="kalka-about-timeline">{journey.map((item,index)=><li key={item.title[2]}>
  <details name={group} open={index===0?true:undefined}>
   <summary><MarginalSketch stage={index}/><span>{tr(lang,item.title)}</span></summary>
   <p>{tr(lang,item.body)}</p>
  </details>
 </li>)}</ol>
}

function EngineeringBlueprint({lang}:{lang:Locale}){
 const [point,setPoint]=useState(0)
 const chosen=approach[point]
 const caption=useId()
 return <div className="kalka-about-blueprint">
  <h4 id={caption}>{tr(lang,aboutCopy.steps)}</h4>
  <svg className="kalka-about-circuit" viewBox="0 0 460 71" aria-hidden="true" preserveAspectRatio="none">
   <path d="M0 37h61l44-26h79l59 48h78l46-22h93M0 44h62l43-26h78l58 47h82l45-21h92"/>
   <path key={point} className="kalka-about-trace" pathLength="1" d="M0 37h61l44-26h79l59 48h78l46-22h93" style={{strokeDasharray:`${(point+1)/approach.length} 1`}}/>
  </svg>
  <ol aria-labelledby={caption}>{approach.map((item,index)=><li key={item.title[2]}>
   <button type="button" aria-pressed={point===index} onClick={()=>setPoint(index)}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{tr(lang,item.title)}</button>
  </li>)}</ol>
  <section key={point} className="kalka-about-step-copy" aria-live="polite">
   <h5>{tr(lang,chosen.title)}</h5><p>{tr(lang,chosen.body)}</p>
  </section>
 </div>
}

function ExperienceLinks({entry,lang}:{entry:ExperienceEvidence;lang:Locale}){
 const cases=projects.filter(project=>entry.projects.includes(project.id))
 const sites=projectSites.filter(site=>entry.related.sites.includes(site.url))
 return <>
  <div className="kalka-about-links">{cases.map(project=><a key={project.id} href={'#projects/'+project.id}>{project.name}<Arrow/></a>)}</div>
  <div className="kalka-about-related">
   <p>{tr(lang,entry.related.title)}</p>
   <div className="kalka-about-links">{sites.map(site=><a key={site.url} href={site.url} target="_blank" rel="noreferrer">{site.name}<Arrow external/></a>)}</div>
  </div>
 </>
}

function Practice({lang}:{lang:Locale}){
 return <>
  <h3>{tr(lang,aboutCopy.practice)}</h3>
  <details className="kalka-about-directory">
   <summary>{tr(lang,aboutCopy.sites)} <span>{allProjectSites.length}</span></summary>
   <ProjectDirectory lang={lang} label={aboutCopy.sites} sites={allProjectSites}/>
  </details>
  <Disclosures items={capabilities} lang={lang} firstOpen/>
  <a className="kalka-about-inline" href="#skills">{tr(lang,aboutCopy.skills)}<Arrow/></a>
  <h4 className="kalka-about-subhead">{tr(lang,aboutCopy.workTitle)}</h4>
  <Disclosures items={experience} lang={lang} firstOpen>{index=><ExperienceLinks entry={experience[index]} lang={lang}/>}</Disclosures>
 </>
}

function Process({lang}:{lang:Locale}){
 return <>
  <h3>{tr(lang,aboutCopy.process)}</h3>
  <EngineeringBlueprint lang={lang}/>
  <h4 className="kalka-about-subhead">{tr(lang,aboutCopy.processExamples)}</h4>
  <Disclosures items={processExamples} lang={lang} firstOpen>{index=>
   <a className="kalka-about-inline" href={index===0?'#stai':'#bevhub'}>{tr(lang,index===0?aboutCopy.software:aboutCopy.product)}<Arrow/></a>
  }</Disclosures>
  <h4 className="kalka-about-subhead">{tr(lang,aboutCopy.principles)}</h4>
  <Disclosures items={principles} lang={lang} firstOpen/>
 </>
}

function Companies({lang,roomArt}:{lang:Locale;roomArt:Record<Chapter,string>}){
 return <>
  <h3>{tr(lang,aboutCopy.companies)}</h3>
  <div className="kalka-about-companies">
   <article>
    <StaiPreview lang={lang}/>
    <div><h4>STAI</h4><p>{tr(lang,companies.studio)}</p>
     <div className="kalka-about-links"><a href="#stai">{tr(lang,aboutCopy.software)}<Arrow/></a><a href={studio.link} target="_blank" rel="noreferrer">{tr(lang,aboutCopy.companyLink)}<Arrow external/></a></div>
    </div>
   </article>
   <article>
    <img src={roomArt.bevhub} alt="" width="506" height="506" loading="lazy" decoding="async"/>
    <div><h4>BevHub</h4><p>{tr(lang,companies.bevhub)}</p>
     <div className="kalka-about-links"><a href="#bevhub">{tr(lang,aboutCopy.product)}<Arrow/></a></div>
    </div>
   </article>
  </div>
 </>
}

function Growth({lang}:{lang:Locale}){
 const group=useId()
 return <>
  <h3>{tr(lang,aboutCopy.learning)}</h3>
  <div className="kalka-about-disclosures">
   <details name={group} open><summary>{tr(lang,aboutCopy.schools)}</summary><ul className="kalka-about-study">{[...education.schools,...education.paths.slice(0,2)].map(item=><li key={item}>{item}</li>)}</ul></details>
   <details name={group}><summary>{tr(lang,aboutCopy.programs)}</summary><ul className="kalka-about-study">{education.paths.slice(2).map(item=><li key={item}>{item}</li>)}</ul></details>
   <details name={group}><summary>{tr(lang,aboutCopy.credentials)}</summary><div className="kalka-about-detail"><p>{tr(lang,aboutCopy.pending)}</p></div></details>
  </div>
  <h4 className="kalka-about-subhead">{tr(lang,aboutCopy.future)}</h4>
  <p>{tr(lang,aboutCopy.futureIntro)}</p>
  <Disclosures items={goals} lang={lang} firstOpen/>
 </>
}

export function AboutBook({lang,roomArt}:{lang:Locale;roomArt:Record<Chapter,string>}){
 const growthTab=useRef<HTMLButtonElement>(null)
 const [leaf,setLeaf]=useState<Leaf>(()=>{
  const saved=history.state?.aboutLeaf
  return leaves.includes(saved)?saved:'journey'
 })
 function selectLeaf(value:Leaf){
  setLeaf(value)
  if(location.hash==='#about')history.replaceState({...history.state,aboutLeaf:value},'')
 }
 const t=(text:Label)=>tr(lang,text)
 return <article className="kalka-room-grid kalka-about kalka-about-book">
  <header className="kalka-about-intro">
   <h2 id="draft-sheet-title">{t(chapters.about.title)}</h2>
   <h3>{t(copy.name)}</h3>
   <p className="kalka-about-roles">{t(aboutCopy.roles)}<br/>{t(aboutCopy.leadership)}</p>
   <div className="kalka-about-facts"><span>{t(aboutCopy.location)}</span><span>{t(aboutCopy.experience)}</span></div>
   <p className="kalka-about-lede">{t(aboutCopy.intro)}</p>
  </header>
  <figure className="kalka-about-workspace">
   <img src={workspace} width="960" height="640" alt="" decoding="async" fetchPriority="low"/>
   <figcaption>{t(aboutCopy.workspace)}</figcaption>
  </figure>
  <div className="kalka-about-chapter">
   <nav aria-label={t(aboutCopy.contents)}>{leaves.map(value=><button ref={value==='growth'?growthTab:undefined} type="button" key={value} aria-pressed={leaf===value} onClick={()=>selectLeaf(value)}>{t(aboutCopy[value])}</button>)}</nav>
   <div className="kalka-about-leaf" key={leaf}>
    {leaf==='journey'&&<><h3>{t(aboutCopy.journey)}</h3><Timeline lang={lang}/><button type="button" className="kalka-about-next" onClick={()=>{selectLeaf('growth');growthTab.current?.focus()}}>{t(aboutCopy.journeyNext)}<Arrow/></button></>}
    {leaf==='practice'&&<Practice lang={lang}/>}
    {leaf==='process'&&<Process lang={lang}/>}
    {leaf==='companies'&&<Companies lang={lang} roomArt={roomArt}/>}
    {leaf==='growth'&&<Growth lang={lang}/>}
   </div>
  </div>
 </article>
}
