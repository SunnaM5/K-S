import {useEffect,useRef,useState} from 'react'
import {tr} from './kalka-content'
import type {Label,Locale} from './kalka-content'
import './sk-brand.css'

const sketch={
 s:'M40 14C33 8 17 12 14 21C11 29 23 32 30 36C42 43 33 57 19 57C13 57 8 55 5 52',
 bar:'M55 8L52 61',
 stem:'M69 57L72 12',
 arms:'M99 12L71 37L96 58',
 cyan:'M14 21C16 16 22 13 28 13M54 23L53 39',
 edit:'M87 62L99 61',
 guides:'M3 13L102 11M2 57L102 59M66 6L63 63'
}
export function BrandMark({appearance='plain',className=''}:{appearance?:'plain'|'draw'|'signature';className?:string}){
 return <svg className={'sk-mark sk-'+appearance+' '+className} viewBox="0 0 105 68" width="105" height="68" fill="none" aria-hidden="true" focusable="false">
  <path className="sk-guides" pathLength="1" d={sketch.guides}/>
  <path className="sk-stroke sk-s" pathLength="1" d={sketch.s}/>
  <path className="sk-stroke sk-bar" pathLength="1" d={sketch.bar}/>
  <path className="sk-stroke sk-k" pathLength="1" d={sketch.stem}/>
  <path className="sk-stroke sk-arm" pathLength="1" d={sketch.arms}/>
  <path className="sk-ink" pathLength="1" d={sketch.cyan}/>
  <path className="sk-edit" pathLength="1" d={sketch.edit}/>
 </svg>
}

export const brandCopy={
 home:['S|K — к началу коридора','S|K — yo‘lak boshiga','S|K — return to the entrance'],
 skip:['Пропустить заставку','Kirishni o‘tkazib yuborish','Skip introduction']
} as const satisfies Record<string,Label>

function showIntro(){
 if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return false
 try{return sessionStorage.getItem('sk-intro-seen')!=='1'}catch{return true}
}

export function BrandIntro({lang}:{lang:Locale}){
 const [visible,setVisible]=useState(showIntro)
 const dialog=useRef<HTMLDialogElement>(null)
 const skip=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  const surface=dialog.current
  if(!surface||!visible)return
  const preference=matchMedia('(prefers-reduced-motion: reduce)')
  const finish=()=>{if(surface.open)surface.close();setVisible(false)}
  const motionChange=()=>{if(preference.matches)finish()}
  try{sessionStorage.setItem('sk-intro-seen','1')}catch{}
  surface.showModal()
  skip.current?.focus({preventScroll:true})
  preference.addEventListener('change',motionChange)
  window.addEventListener('hashchange',finish)
  // The CSS reveal normally closes the dialog. This also clears it if animations are disabled.
  const timeout=window.setTimeout(finish,9200)
  return ()=>{
   clearTimeout(timeout)
   window.removeEventListener('hashchange',finish)
   preference.removeEventListener('change',motionChange)
  }
 },[visible])
 if(!visible)return null
 return <dialog className="sk-intro" ref={dialog} aria-labelledby="sk-intro-name" onClose={()=>setVisible(false)}>
  <div className="sk-intro-paper" onAnimationEnd={event=>{
   if(event.target===event.currentTarget&&event.animationName==='sk-paper-out')dialog.current?.close()
  }}>
   <div className="sk-intro-imprint">
    <div className="sk-intro-grain" aria-hidden="true"/>
    <BrandMark appearance="draw"/>
    <p id="sk-intro-name" lang="en">Sunnat Kasimov</p>
    <p className="sk-intro-role" lang="en">Full-Stack Developer · Backend Specialist</p>
   </div>
  </div>
  <button className="sk-intro-skip" type="button" ref={skip} onClick={()=>dialog.current?.close()}>{tr(lang,brandCopy.skip)}</button>
 </dialog>
}
