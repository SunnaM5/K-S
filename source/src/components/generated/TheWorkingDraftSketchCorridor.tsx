
import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import type {PointerEvent as ReactPointer,TouchEvent as ReactTouch,WheelEvent as ReactWheel} from 'react'
import {mountDraft} from './draft-world'
import type {Draft,Portal,PortalKind,PortalPosition} from './draft-world'
import {PocketCard,savedLocale,saveLocale,useDevice} from './kalka-device'
import {BrandIntro,BrandMark,brandCopy} from './sk-brand'
import {StaiPreview} from './kalka-stai-preview'
import {bevhubPageUrl,chapters,copy,destinations,homeSeo,locales,projects,sections,tr} from './kalka-content'
import type {Destination,Locale} from './kalka-content'
import workArt from '../../../assets/work.webp'
import studioArt from '../../../assets/studio.webp'
import studioInterior from '../../../assets/stai-interior.webp'
import aboutArt from '../../../assets/about.webp'
import skillsArt from '../../../assets/skills.webp'
import bevArt from '../../../assets/bevhub.webp'
import servicesArt from '../../../assets/services.webp'
import contactArt from '../../../assets/contact.webp'
import project0 from '../../../assets/gamezonebuild.webp'
import project1 from '../../../assets/keyllect.webp'
import project2 from '../../../assets/storepcshop.webp'
import project3 from '../../../assets/shark-denta.webp'
import project4 from '../../../assets/anori.webp'
import project5 from '../../../assets/bevhub-ai-smm.webp'
import './draft.css'
import './kalka-portfolio.css'
import './kalka-adaptive.css'

const loadChapter=()=>import('./kalka-rooms')
const ChapterRoom=lazy(loadChapter)

const rooms={work:workArt,studio:studioArt,about:aboutArt,skills:skillsArt,bevhub:bevArt,services:servicesArt,contact:contactArt}
const roomIllustrations={...rooms,studio:studioInterior}
const exhibits=[project0,project1,project2,project3,project4,project5]
const routeName=(kind:PortalKind)=>kind==='work'?'projects':kind==='studio'?'stai':kind
function writeAddress(hash:string,replace=false){
 if(location.hash===hash)return
 const url=location.pathname+location.search+hash
 if(replace)history.replaceState(null,'',url)
 else history.pushState(null,'',url)
}
function parseAddress(){
 const [part,slug]=location.hash.slice(1).split('/')
 const kind=part==='projects'||part==='work'?'work':part==='stai'||part==='studio'?'studio':sections.includes(part as PortalKind)?part as PortalKind:null
 const index=kind==='work'?projects.findIndex(p=>p.id===slug):-1
 if(part==='work'||part==='studio'||part==='home'){
  writeAddress(kind?'#'+routeName(kind)+(index>=0?'/'+projects[index].id:''):'',true)
 }
 return {kind,index:Math.max(0,index)}
}
function setAddress(kind:PortalKind|null,index?:number){
 writeAddress(kind?'#'+routeName(kind)+(kind==='work'&&index!==undefined?'/'+projects[index].id:''):'')
}
function Labels({lang,onChange}:{lang:Locale;onChange:(locale:Locale)=>void}){
 return <div className="kalka-language" role="group" aria-label={tr(lang,copy.lang)}>{locales.map(code=><button type="button" key={code} lang={code} aria-pressed={lang===code} onClick={()=>onChange(code)}>{code.toUpperCase()}</button>)}</div>
}

function Mark({icon}:{icon:'arrow'|'down'|'index'|'x'|'return'}){
 const d={arrow:'M4 12h15m-6-6 6 6-6 6',down:'M12 3v17m-6-6 6 6 6-6',index:'M4 6h16M4 12h16M4 18h10',x:'m6 6 12 12M18 6 6 18',return:'M20 12H5m6-6-6 6 6 6'}[icon]
 return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
}

export function TheWorkingDraftSketchCorridor(){
 const {compact,tv}=useDevice()
 return compact?<PocketCard/>:<SketchCorridor tv={tv}/>
}
function SketchCorridor({tv}:{tv:boolean}){
 const stage=useRef<HTMLDivElement>(null)
 const canvas=useRef<HTMLCanvasElement>(null)
 const engine=useRef<Draft|null>(null)
 const samples=useRef(new Map<PortalKind,HTMLButtonElement>())
 const sectionDialog=useRef<HTMLDialogElement>(null)
 const listDialog=useRef<HTMLDialogElement>(null)
 const sectionSource=useRef<HTMLElement|null>(null)
 const listSource=useRef<HTMLButtonElement>(null)
 const brandSource=useRef<HTMLButtonElement>(null)
 const returnToEntrance=useRef(false)
 const gesture=useRef<{id:number;x:number;y:number;dragging:boolean}|null>(null)
 const current=useRef<PortalKind|null>(null)
 const [lang,setLang]=useState<Locale>(savedLocale)
 const [fallback,setFallback]=useState(false)
 const hasRenderer=useRef(true)
 const fallbackDistance=useRef(0)
 const [featured,setFeatured]=useState(0)
 const [progress,setProgress]=useState<PortalKind|null>(null)
 const progressRef=useRef<PortalKind|null>(null)
 const skipClose=useRef(false)
 const continueFromContact=useRef(false)
 const contactWheel=useRef({amount:0,time:0})
 const contactTouch=useRef<number|null>(null)
 const chosenRef=useRef(0)
 const pendingKind=useRef<PortalKind|null>(null)
 const t=(value:Parameters<typeof tr>[1])=>tr(lang,value)
 const title=(kind:PortalKind)=>t(chapters[kind].title)
 const destinationTitle=(destination:Destination)=>destination==='home'?t(copy.home):title(destination)
 const [portalButtons,setPortalButtons]=useState<Portal[]>([])
 const [section,setSection]=useState<PortalKind|null>(null)
 const [leaving,setLeaving]=useState(false)
 const [away,setAway]=useState(false)
 const buttonIds=useRef('')
 const transitionPending=useRef(false)
 const awayRef=useRef(false)

 useEffect(()=>{
  if(!canvas.current||!stage.current)return
  const draw=mountDraft(canvas.current,rooms,exhibits,{
   positions:(items:PortalPosition[])=>{
    const ids=items.map(item=>item.index).join(',')
    if(ids!==buttonIds.current){buttonIds.current=ids;setPortalButtons(items)}
    for(const item of items){
     const button=samples.current.get(item.kind)
     if(button)place(button,item)
    }
    lastPositions.current=items
   },
   open:portal=>{
    current.current=portal.kind
    setSection(portal.kind)
   },
   move:depth=>{
    const at=draw?.chapterAt(depth)??null
    const next=at!==null
    if(next!==awayRef.current){awayRef.current=next;setAway(next)}
    if(at!==progressRef.current){progressRef.current=at;setProgress(at)}
   }
  },studioInterior,tv)
  hasRenderer.current=Boolean(draw)
  setFallback(!draw)
  engine.current=draw
  const host=stage.current
  const wheel=(event:WheelEvent)=>{
   if(event.ctrlKey||current.current||listDialog.current?.open||(event.target instanceof Element&&event.target.closest('.sk-intro')))return
   event.preventDefault()
   const pixels=event.deltaMode===1?event.deltaY*16:event.deltaMode===2?event.deltaY*host.clientHeight:event.deltaY
   if(draw)draw.push(Math.min(5.8,Math.max(-5.8,pixels*.028)))
   else {
    const direction=Math.sign(pixels)
    if(Math.sign(fallbackDistance.current)!==direction)fallbackDistance.current=0
    fallbackDistance.current+=pixels
    if(Math.abs(fallbackDistance.current)>=100){fallbackDistance.current=0;travel(direction)}
   }
  }
  function syncAddress(){
   const next=parseAddress()
   chosenRef.current=next.index
   setFeatured(next.index)
   if(next.kind==='work')draw?.exhibit(next.index)
   if(next.kind===current.current||next.kind===pendingKind.current)return
   if(sectionDialog.current?.open){skipClose.current=true;sectionDialog.current.close()}
   current.current=null
   pendingKind.current=null
   transitionPending.current=false
   setSection(null)
   setLeaving(false)
   draw?.resume()
   if(next.kind)open(draw?.destination(next.kind)??{kind:next.kind,index:0},undefined,false)
  }
  host.addEventListener('wheel',wheel,{passive:false})
  window.addEventListener('popstate',syncAddress)
  window.addEventListener('hashchange',syncAddress)
  syncAddress()
  return ()=>{host.removeEventListener('wheel',wheel);window.removeEventListener('popstate',syncAddress);window.removeEventListener('hashchange',syncAddress);draw?.dispose();engine.current=null}
 },[tv])

 useEffect(()=>{
  if(section&&sectionDialog.current&&!sectionDialog.current.open){
   sectionDialog.current.showModal()
   sectionDialog.current.scrollTop=0
   transitionPending.current=false
   pendingKind.current=null
  }
 },[section])
 const lastPositions=useRef<PortalPosition[]>([])
 function place(button:HTMLButtonElement,entry:PortalPosition){
  button.style.transform='translate3d('+entry.x.toFixed(1)+'px,'+entry.y.toFixed(1)+'px,0) translate(-50%,-50%)'
 }
 function open(portal:Portal,source?:HTMLElement,writeAddress=true){
  if(transitionPending.current||sectionDialog.current?.open)return
  sectionSource.current=source??(document.activeElement instanceof HTMLElement?document.activeElement:null)
  if(!engine.current&&hasRenderer.current)return
  void loadChapter().catch(()=>{})
  transitionPending.current=true
  pendingKind.current=portal.kind
  setLeaving(true)
  if(portal.kind==='work'){
   if(writeAddress){chosenRef.current=0;setFeatured(0)}
   engine.current?.exhibit(chosenRef.current)
  }
  if(writeAddress)setAddress(portal.kind)
  if(engine.current)engine.current.choose(portal)
  else {current.current=portal.kind;setSection(portal.kind)}
 }
 function back(){
  if(skipClose.current){skipClose.current=false;return}
  current.current=null
  transitionPending.current=false
  pendingKind.current=null
  setAddress(null)
  setSection(null)
  setLeaving(false)
  if(returnToEntrance.current){
   returnToEntrance.current=false
   resetToHome()
   brandSource.current?.focus({preventScroll:true})
   return
  }
  if(continueFromContact.current){
   continueFromContact.current=false
   if(engine.current)engine.current.continueHome()
   else updateProgress(null)
  }
  else engine.current?.resume()
  if(sectionSource.current?.isConnected)sectionSource.current.focus({preventScroll:true})
  else listSource.current?.focus({preventScroll:true})
 }
 function mouseDown(event:ReactPointer<HTMLCanvasElement>){
  if(event.button!==0||current.current||transitionPending.current)return
  gesture.current={id:event.pointerId,x:event.clientX,y:event.clientY,dragging:false}
  event.currentTarget.setPointerCapture(event.pointerId)
 }
 function mouseMove(event:ReactPointer<HTMLCanvasElement>){
  const motion=gesture.current
  if(motion?.id===event.pointerId){
   const x=event.clientX-motion.x,y=event.clientY-motion.y
   if(!motion.dragging&&Math.hypot(x,y)<6)return
   motion.dragging=true
   event.currentTarget.dataset.dragging='true'
   engine.current?.hover(null)
   engine.current?.push(-y*.042)
   engine.current?.look(-x*.0022)
   motion.x=event.clientX;motion.y=event.clientY
  }else if(event.pointerType==='mouse'&&!transitionPending.current){
   const hit=engine.current?.hit(event.clientX,event.clientY)??null
   event.currentTarget.dataset.hot=hit?'true':'false'
   engine.current?.hover(hit)
  }
 }
 function mouseUp(event:ReactPointer<HTMLCanvasElement>){
  const motion=gesture.current
  if(!motion||motion.id!==event.pointerId)return
  gesture.current=null
  event.currentTarget.dataset.dragging='false'
  if(motion.dragging||Math.hypot(event.clientX-motion.x,event.clientY-motion.y)>6)return
  const target=engine.current?.hit(event.clientX,event.clientY)
  if(target)open(target,event.currentTarget)
 }
 function mouseCancel(event:ReactPointer<HTMLCanvasElement>){
  if(gesture.current?.id===event.pointerId)gesture.current=null
  event.currentTarget.dataset.dragging='false'
 }
 function roomEnd(room:HTMLDialogElement){
  return room.scrollTop+room.clientHeight>=room.scrollHeight-3
 }
 function nextHome(){
  if(!sectionDialog.current?.open)return
  continueFromContact.current=true
  contactWheel.current={amount:0,time:0}
  sectionDialog.current.close()
 }
 function roomWheel(event:ReactWheel<HTMLDialogElement>){
  if(section!=='contact'||event.ctrlKey||event.deltaY<=0||!roomEnd(event.currentTarget)){
   contactWheel.current={amount:0,time:0}
   return
  }
  const time=performance.now(),previous=contactWheel.current
  const distance=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?event.currentTarget.clientHeight:1)
  const amount=distance+(time-previous.time<400?previous.amount:0)
  contactWheel.current={amount,time}
  if(amount>=96)nextHome()
 }
 function roomTouchStart(event:ReactTouch<HTMLDialogElement>){
  contactTouch.current=section==='contact'&&event.touches.length===1&&roomEnd(event.currentTarget)?event.touches[0].clientY:null
 }
 function roomTouchEnd(event:ReactTouch<HTMLDialogElement>){
  const start=contactTouch.current
  contactTouch.current=null
  if(start!==null&&event.changedTouches.length===1&&start-event.changedTouches[0].clientY>=64&&roomEnd(event.currentTarget))nextHome()
 }
 function touchTap(event:ReactPointer<HTMLButtonElement>,activate:(button:HTMLButtonElement)=>void){
  if(event.pointerType!=='touch')return
  const element=event.currentTarget
  const r=element.getBoundingClientRect()
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)return
  activate(element)
 }
 function indexOpen(){
  const dialog=listDialog.current
  if(dialog&&!dialog.open&&!transitionPending.current)dialog.showModal()
 }
 function openDestination(kind:PortalKind,source?:HTMLElement){
  open(engine.current?.destination(kind)??{kind,index:0},source)
 }
 function selectIndex(destination:Destination){
  if(!listDialog.current?.open)return
  listDialog.current.close()
  if(destination==='home'){resetToHome();return}
  openDestination(destination,listSource.current??undefined)
 }
 function changeProject(index:number){
  chosenRef.current=index
  setFeatured(index)
  engine.current?.exhibit(index)
  setAddress('work',index)
 }
 function changeLanguage(value:Locale){
  setLang(value)
  saveLocale(value)
 }
 useEffect(()=>{
  document.documentElement.lang=lang
  const label=tr(lang,copy.name)
  const exhibit=section==='work'&&location.hash.includes('/')?projects[featured]:null
  document.title=section?(exhibit?.name??tr(lang,chapters[section].title))+' — S|K — '+label:tr(lang,homeSeo.title)
  const description=exhibit?tr(lang,exhibit.desc):section?tr(lang,chapters[section].intro):tr(lang,homeSeo.description)
  const ogLocale={ru:'ru_RU',uz:'uz_UZ',en:'en_US'}[lang]
  for(const [attribute,key,value] of [['name','description',description],['property','og:title',document.title],['property','og:description',description],['property','og:locale',ogLocale],['name','twitter:title',document.title],['name','twitter:description',description]]){
   const query='meta['+attribute+'="'+key+'"]'
   const node=document.head.querySelector(query)??document.createElement('meta')
   node.setAttribute(attribute,key)
   node.setAttribute('content',value)
   if(!node.isConnected)document.head.append(node)
  }
 },[lang,section,featured])
 function updateProgress(next:PortalKind|null){
  progressRef.current=next
  setProgress(next)
  setAway(next!==null)
 }
 function travel(direction:number){
  const index=destinations.indexOf(progressRef.current??'home')
  const kind=destinations[(index+direction+destinations.length)%destinations.length]
  const next=kind==='home'?null:kind
  if(engine.current)engine.current.jump(next)
  else updateProgress(next)
 }
 function resetToHome(){
  if(engine.current)engine.current.reset()
  else updateProgress(null)
  setAddress(null)
 }
 function brandHome(){
  if(sectionDialog.current?.open){
   returnToEntrance.current=true
   sectionDialog.current.close()
   return
  }
  if(listDialog.current?.open)listDialog.current.close()
  transitionPending.current=false
  pendingKind.current=null
  setLeaving(false)
  resetToHome()
 }
 function enter(amount:number){
  if(engine.current&&!tv){engine.current.push(amount);canvas.current?.focus({preventScroll:true})}
  else travel(1)
 }
 function remote(event:React.KeyboardEvent<HTMLDivElement>){
  if(!tv)return
  const arrows=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']
  const key=event.key
  if(key==='Backspace'||key==='BrowserBack'||key==='GoBack'||event.keyCode===10009||event.keyCode===461){
   const dialog=sectionDialog.current?.open?sectionDialog.current:listDialog.current?.open?listDialog.current:null
   if(dialog){event.preventDefault();dialog.close()}
   return
  }
  if(!arrows.includes(key))return
  const scope=sectionDialog.current?.open?sectionDialog.current:listDialog.current?.open?listDialog.current:stage.current
  const active=document.activeElement
  if(scope===stage.current&&active===canvas.current){event.preventDefault();travel(key==='ArrowUp'||key==='ArrowLeft'?-1:1);return}
  if(!scope)return
  const elements=[...scope.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], summary, [tabindex="0"]')]
   .filter(element=>element!==canvas.current&&element.getClientRects().length&&getComputedStyle(element).visibility!=='hidden')
  if(!elements.length)return
  const rect=active?.getBoundingClientRect()
  const horizontal=key==='ArrowLeft'||key==='ArrowRight'
  const sign=key==='ArrowUp'||key==='ArrowLeft'?-1:1
  const distance=(element:HTMLElement)=>{
   if(!rect)return 0
   const target=element.getBoundingClientRect()
   const dx=(target.left+target.width/2)-(rect.left+rect.width/2)
   const dy=(target.top+target.height/2)-(rect.top+rect.height/2)
   const forward=sign*(horizontal?dx:dy)
   return forward>4?forward+Math.abs(horizontal?dy:dx)*2:Infinity
  }
  const next=elements.filter(element=>element!==active&&Number.isFinite(distance(element))).sort((a,b)=>distance(a)-distance(b))[0]
  if(next){event.preventDefault();next.focus()}
  else if(scope===stage.current){event.preventDefault();travel(sign)}
 }
 useEffect(()=>{
  if(tv)listSource.current?.focus({preventScroll:true})
 },[tv])
 const focused=section??progress??'home'
 const step=destinations.indexOf(focused)+1
 return <div className="js"><div className={'draft'+(away?' draft-away':'')+(leaving?' draft-leaving':'')} ref={stage} lang={lang} data-mode={tv?'tv':undefined} data-renderer={fallback?'directory':'canvas2d'} onKeyDown={remote}>
  <canvas className="draft-scene" ref={canvas} role="region" tabIndex={fallback?-1:0} aria-hidden={fallback||undefined} aria-label={t(copy.keyboard)} onPointerDown={mouseDown} onPointerMove={mouseMove} onPointerUp={mouseUp} onPointerCancel={mouseCancel} onLostPointerCapture={mouseCancel} onPointerLeave={()=>engine.current?.hover(null)} onKeyDown={event=>{
   if(tv)return
   const delta={ArrowDown:2.8,ArrowUp:-2.8,PageDown:6.4,PageUp:-6.4}[event.key]
   if(delta!==undefined){event.preventDefault();engine.current?.push(delta)}
  }}/>
  <div className="draft-paper-wash" aria-hidden="true"/>
  <header className="draft-mast">
   <button ref={brandSource} className="draft-wordmark sk-home" type="button" aria-label={t(brandCopy.home)} onClick={brandHome}>
    <BrandMark/><span className="sk-wordmark-name">{t(copy.name)}</span>
   </button>
   <nav aria-label={t(copy.nav)}>
    <Labels lang={lang} onChange={changeLanguage}/>
    <button ref={listSource} aria-haspopup="dialog" aria-label={t(copy.index)} className="draft-index" type="button" onPointerUp={event=>touchTap(event,indexOpen)} onClick={indexOpen}><Mark icon="index"/><span>{t(copy.index)}</span></button>
   </nav>
  </header>

  {fallback&&<div className="kalka-fallback">
   <img src={aboutArt} width="480" height="480" alt="" decoding="async"/>
   <div>
    <p>{t(copy.fallback)}</p>
    {focused!=='home'&&<button type="button" className="draft-index" onClick={event=>open({kind:focused,index:0},event.currentTarget)}>{destinationTitle(focused)}<Mark icon="arrow"/></button>}
   </div>
  </div>}
  <main className="draft-title">
   <div className="draft-rule" aria-hidden="true"/>
   <h1><span>{t(copy.first)}</span>{' '}<span>{t(copy.last)}</span></h1>
   <BrandMark className="kalka-signature" appearance="signature"/>
   <p>{t(copy.homeWork)}<small>{t(['Основатель','Asoschisi:','Founder of'])}{' '}<a className="draft-company-link" href={bevhubPageUrl}>BevHub</a></small></p>
   <div className="draft-home-actions">
    <button type="button" className="draft-enter draft-view-work" onClick={event=>openDestination('work',event.currentTarget)}>{t(copy.viewWork)}<Mark icon="arrow"/></button>
    <button type="button" className="draft-explore" onClick={()=>enter(4.3)}>{t(copy.enter)}<Mark icon="down"/></button>
   </div>
  </main>

  <div className="draft-portal-labels">
   {portalButtons.map(portal=><button key={portal.kind} ref={node=>{
    if(node){samples.current.set(portal.kind,node);const latest=lastPositions.current.find(p=>p.index===portal.index);if(latest)place(node,latest)}
    else samples.current.delete(portal.kind)
   }} type="button" className={'draft-portal draft-portal-'+portal.kind} data-index={portal.index} data-destination={portal.kind} onPointerEnter={()=>engine.current?.hover(portal)} onPointerLeave={()=>engine.current?.hover(null)}
    onFocus={()=>engine.current?.hover(portal)} onBlur={()=>engine.current?.hover(null)} onPointerUp={event=>touchTap(event,button=>open(portal,button))} onClick={event=>open(portal,event.currentTarget)}>
    {title(portal.kind)}<Mark icon="arrow"/>
   </button>)}
  </div>

  <button type="button" className="draft-featured-frame" onClick={event=>openDestination('studio',event.currentTarget)} aria-label={t(['Открыть кейс STAI Analytics','STAI Analytics keysini ochish','Open the STAI Analytics case study'])}>
   <span className="draft-featured-window"><StaiPreview lang={lang}/></span>
   <span className="draft-featured-caption"><strong>STAI Analytics</strong><Mark icon="arrow"/></span>
  </button>

  <footer className="draft-footer">
   <button type="button" className="draft-scroll" onClick={()=>enter(5.6)}><Mark icon="down"/><span className="draft-desktop-help">{t(tv?copy.remote:fallback?copy.fallbackNext:copy.scroll)}</span><span className="draft-touch-help">{t(copy.swipe)}</span></button>
   <span className="sk-footer-print" aria-hidden="true"><BrandMark/></span>
   <div className="kalka-progress" role="progressbar" aria-label={t(copy.chapterProgress)} aria-valuemin={1} aria-valuemax={destinations.length} aria-valuenow={step} aria-valuetext={destinationTitle(focused)}>
    {destinations.map(kind=><i key={kind} aria-hidden="true" data-active={focused===kind}/>)}
    <span aria-hidden="true">{destinationTitle(focused)}</span>
   </div>
  </footer>

  <dialog className="draft-directory" ref={listDialog} onClose={()=>listSource.current?.focus()} aria-labelledby="draft-directory-title" onPointerDown={e=>{if(e.target===e.currentTarget)listDialog.current?.close()}}>
   <section><header><div className="sk-directory-label"><BrandMark/><h2 id="draft-directory-title">{t(copy.index)}</h2></div><button type="button" aria-label={t(copy.close)} onClick={()=>listDialog.current?.close()}><Mark icon="x"/></button></header>
    <ol className="kalka-section-map">
     {destinations.map((kind,index)=><li key={kind}><button className={'draft-list-item draft-list-'+kind} type="button"
      data-destination={kind} aria-current={kind===focused?'location':undefined}
      onPointerUp={event=>touchTap(event,()=>selectIndex(kind))} onClick={()=>selectIndex(kind)}>
      <span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{destinationTitle(kind)}<Mark icon="arrow"/>
     </button></li>)}
    </ol>
   </section>
  </dialog>
  <dialog className={'draft-sheet kalka-room'+(section?' kalka-room-'+section:'')} ref={sectionDialog} aria-labelledby="draft-sheet-title" onClose={back} onWheel={roomWheel} onTouchStart={roomTouchStart} onTouchEnd={roomTouchEnd} onTouchCancel={()=>{contactTouch.current=null}} onKeyDown={event=>{if(section==='contact'&&event.key==='PageDown'&&roomEnd(event.currentTarget)){event.preventDefault();nextHome()}}}>
   {section&&<>
    <header className="kalka-room-bar">
     <button type="button" onClick={()=>sectionDialog.current?.close()}><Mark icon="return"/>{t(copy.return)}</button>
     <button type="button" className="sk-room-home sk-home" aria-label={t(brandCopy.home)} onClick={brandHome}><BrandMark/></button>
     <Labels lang={lang} onChange={changeLanguage}/>
    </header>
    <Suspense fallback={<div className="sk-room-loading"><BrandMark appearance="draw"/><h2 id="draft-sheet-title" className="kalka-room-loading">{title(section)}</h2></div>}>
     <ChapterRoom key={section} kind={section} lang={lang} projectIndex={featured} projectArt={exhibits} roomArt={roomIllustrations} onProject={changeProject}/>
    </Suspense>
   </>}
  </dialog>
  {!tv&&<BrandIntro lang={lang}/>}
 </div></div>
}
