import {useEffect,useState} from 'react'
import {contacts,copy,locales,tr} from './kalka-content'
import type {Locale} from './kalka-content'
import {telegramQR} from './kalka-qr'
import {BrandMark} from './sk-brand'

export function savedLocale():Locale {
 try{
  const value=localStorage.getItem('kalka-locale') as Locale
  if(locales.includes(value))return value
 }catch{}
 return 'ru'
}
export function saveLocale(locale:Locale){
 document.documentElement.lang=locale
 try{localStorage.setItem('kalka-locale',locale)}catch{}
}

function isTV(){
 const view=new URLSearchParams(location.search).get('view')
 return view==='tv'||view!=='full'&&/smart-tv|smarttv|hbbtv|tizen.+tv|netcast|webos.+tv|googletv|android tv|aft[bms]/i.test(navigator.userAgent)
}
export function useDevice(){
 const watch=()=>{
  const view=new URLSearchParams(location.search).get('view')
  if(view==='watch')return true
  return view!=='full'&&view!=='tv'&&matchMedia('(pointer: coarse) and (max-width: 299px), (pointer: coarse) and (max-width: 470px) and (max-height: 310px)').matches
 }
 const [compact,setCompact]=useState(watch)
 useEffect(()=>{
  const query=matchMedia('(pointer: coarse) and (max-width: 299px), (pointer: coarse) and (max-width: 470px) and (max-height: 310px)')
  const resize=()=>setCompact(watch())
  query.addEventListener('change',resize)
  return ()=>query.removeEventListener('change',resize)
 },[])
 return {compact,tv:isTV()}
}

export function PocketCard(){
 const [lang,setLang]=useState(savedLocale)
 const [showQR,setShowQR]=useState(true)
 useEffect(()=>{saveLocale(lang);document.title='S|K — '+tr(lang,copy.name)},[lang])
 const text=(ru:string,uz:string,en:string)=>tr(lang,[ru,uz,en])
 return <main className="kalka-pocket" lang={lang}>
  <div className="kalka-pocket-head">
   <span className="sk-watch-print" aria-label="S|K"><BrandMark/></span>
   <select aria-label={tr(lang,copy.lang)} value={lang} onChange={event=>setLang(event.target.value as Locale)}>
    {locales.map(value=><option key={value} value={value}>{value.toUpperCase()}</option>)}
   </select>
  </div>
  <h1>{tr(lang,copy.name)}</h1>
  <p>{text('Фулстек-разработка и бэкенд','Full-stack va backend dasturlash','Full-stack and backend developer')}</p>
  <div className="kalka-pocket-links">
   <a href={contacts[0].href}>Telegram</a><a href={contacts[4].href}>{tr(lang,copy.phone)}</a>
  </div>
  <button type="button" aria-expanded={showQR} onClick={()=>setShowQR(value=>!value)}>{text('QR для Telegram','Telegram uchun QR','Telegram QR')}</button>
  {showQR&&<svg role="img" aria-label={text('QR-код контакта Telegram','Telegram aloqa QR kodi','QR code for Telegram contact')} viewBox={telegramQR.viewBox} width="96" height="96" shapeRendering="crispEdges">
   <path d={telegramQR.path}/>
  </svg>}
 </main>
}
