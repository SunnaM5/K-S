import {sections} from './kalka-content'
import type {Chapter} from './kalka-content'

type WorldPoint=[number,number,number]
type ViewPoint=[number,number,number]
type ScreenPoint=[number,number]
export type PortalKind=Chapter
export type Portal={index:number;kind:PortalKind}
export type PortalPosition=Portal&{x:number;y:number}
type Events={positions:(items:PortalPosition[])=>void;open:(portal:Portal)=>void;move:(depth:number)=>void}

const span=12.8
const width=5.12
const ground=-1.83
const roof=3.74
const near=.17
const bound=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v))
const ease=(t:number)=>t*t*(3-2*t)
const anchor=(index:number)=>span*index+6.1
const baysPerLap=sections.length+1
const lapLength=span*baysPerLap
const homeHalfWidth=2.3
const bayPhase=(bay:number)=>((bay%baysPerLap)+baysPerLap)%baysPerLap
const prng=(seed:number)=>{
 let s=seed|0
 return ()=>{s=(Math.imul(s,1664525)+1013904223)|0;return (s>>>0)/4294967296}
}

const inkFields=new Map<number,Float32Array>()
function inkField(width:number,height:number){
 const saved=inkFields.get(width)
 if(saved)return saved
 const field=new Float32Array(width*height)
 const random=prng(66)
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const xx=x/width,yy=1-y/height
  field[y*width+x]=bound((xx*.48+yy*.44)+Math.sin(yy*29+xx*11)*.073+Math.sin(xx*40+yy*35)*.038+random()*.047,.004,.975)
 }
 inkFields.set(width,field)
 return field
}

function texture(url:string,changed:()=>void,economy=false){
 const mono=document.createElement('canvas')
 const mixed=document.createElement('canvas')
 const source=document.createElement('canvas')
 mono.width=mixed.width=source.width=economy?192:264
 mono.height=mixed.height=source.height=economy?284:390
 const ctx=mono.getContext('2d',{willReadFrequently:true})!
 const dst=mixed.getContext('2d',{willReadFrequently:true})!
 const src=source.getContext('2d',{willReadFrequently:true})!
 let faded:ImageData|undefined,ink:ImageData|undefined,working:ImageData|undefined
 let stage=-1
 const image=new Image()
 image.onload=()=>{
  const {naturalWidth:w,naturalHeight:h}=image
  const ratio=Math.min(w/mono.width,h/mono.height)
  const cropW=mono.width*ratio,cropH=mono.height*ratio
  src.drawImage(image,(w-cropW)/2,(h-cropH)/2,cropW,cropH,0,0,source.width,source.height)
  try{
   ink=src.getImageData(0,0,source.width,source.height)
   faded=ctx.createImageData(mono.width,mono.height)
   for(let k=0;k<ink.data.length;k+=4){
    const r=ink.data[k],g=ink.data[k+1],b=ink.data[k+2]
    const gray=(r*.24+g*.60+b*.16)*.91+19
    faded.data[k]=gray+3
    faded.data[k+1]=gray+2
    faded.data[k+2]=gray-1
    faded.data[k+3]=255
   }
   ctx.putImageData(faded,0,0)
  }catch{ctx.drawImage(source,0,0)}
  changed()
 }
 image.decoding='async'
 image.crossOrigin='anonymous'
 image.src=url
 function render(amount:number){
  if(!ink||!faded)return image.complete&&image.naturalWidth?source:null
  const step=Math.round(amount*40)
  if(step<=0)return mono
  if(step>=40)return source
  if(stage!==step){
   const field=inkField(mono.width,mono.height)
   working??=dst.createImageData(mixed.width,mixed.height)
   const a=ink.data,b=faded.data,out=working.data
   for(let i=0;i<field.length;i++){
    const t=bound((step/40-field[i])*28+.36,0,1)
    const k=i*4
    out[k]=b[k]+(a[k]-b[k])*t
    out[k+1]=b[k+1]+(a[k+1]-b[k+1])*t
    out[k+2]=b[k+2]+(a[k+2]-b[k+2])*t
    out[k+3]=255
   }
   dst.putImageData(working,0,0)
   stage=step
  }
  return mixed
 }
 return Object.assign(render,{dispose(){
  image.onload=null
  if(!image.complete)image.removeAttribute('src')
  for(const surface of [mono,mixed,source])surface.width=0
 }})
}

export function mountDraft(canvas:HTMLCanvasElement,art:Record<PortalKind,string>,exhibits:string[],events:Events,studioInterior=art.studio,tv=false){
 const ctx=canvas.getContext('2d',{alpha:false})
 if(!ctx)return null
 const style=getComputedStyle(canvas)
 const colors=Object.fromEntries(['paper','warm','cold','awning','wall','lines','graphite','ink','blue','red','tape','shade','washMobile','washDesktop','clear'].map(key=>[key,style.getPropertyValue('--draft-'+key).trim()]))
 const faces=new Map<PortalKind,ReturnType<typeof texture>>()
 let studioFace:ReturnType<typeof texture>|undefined
 function face(kind:PortalKind){
  let value=faces.get(kind)
  if(!value){value=texture(art[kind],invalidate,tier===0&&(small||tv));faces.set(kind,value)}
  return value
 }
 const exhibitFaces=new Map<number,ReturnType<typeof texture>>()
 let currentExhibit=0
 let interiorPaint=1
 const coarse=matchMedia('(pointer: coarse)')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let w=1,h=1,focal=1,cx=1,cy=1,pixel=1,small=false,opaqueRoom=false
 let z=0,requested=0,look=0,targetLook=0,side=0,yaw=0,eye=.38,xCamera=-.56
 let frame=0,last=0,dirty=true,disposed=false,lastDepth=0
 let tier=2,maxTier=2,slow=0,fast=0,budget=0,budgetFrames=0
 let cosine=1,sine=0
 function schedule(){
  if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 function invalidate(){dirty=true;schedule()}
 function cameraAngle(){cosine=Math.cos(yaw);sine=Math.sin(yaw)}
 let hovering:number|null=null,pinned:number|null=null
 let selection:{portal:Portal;age:number;start:number;startYaw:number;end:number;endYaw:number;arrived:boolean}|null=null
 let back:{z:number;look:number;side:number}|null=null
 let departure:{portal:Portal;progress:number}|null=null
 let buttons:{portal:Portal;quad:ScreenPoint[]}[]=[]
 const paint=new Map<number,number>()
 const paper=document.createElement('canvas')
 paper.width=paper.height=240
 const pen=paper.getContext('2d')!
 const grains=pen.createImageData(240,240)
 const speck=prng(54201)
 for(let i=0;i<grains.data.length;i+=4){
  grains.data[i]=61;grains.data[i+1]=55;grains.data[i+2]=47;grains.data[i+3]=Math.floor(speck()**4*38)
 }
 pen.putImageData(grains,0,0)
 const grain=ctx.createPattern(paper,'repeat')

 function view([x,y,d]:WorldPoint):ViewPoint{
  const dx=x-xCamera,dz=d-z
  return [dx*cosine-dz*sine,y-eye,dx*sine+dz*cosine]
 }
 function screen(p:ViewPoint):ScreenPoint{return [cx+p[0]*focal/p[2],cy-p[1]*focal/p[2]]}
 function cut(a:ViewPoint,b:ViewPoint):ViewPoint{
  const t=(near-a[2])/(b[2]-a[2])
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,near]
 }
 function projected(points:WorldPoint[]){
  const data=points.map(view),front:ViewPoint[]=[]
  for(let i=0;i<data.length;i++){
   const a=data[i],b=data[(i+1)%data.length]
   if(a[2]>=near)front.push(a)
   if((a[2]>=near)!==(b[2]>=near))front.push(cut(a,b))
  }
  return front.map(screen)
 }
 function outline(points:ScreenPoint[]){
  ctx!.beginPath()
  ctx!.moveTo(...points[0])
  for(let i=1;i<points.length;i++)ctx!.lineTo(...points[i])
  ctx!.closePath()
 }
 function shape(points:WorldPoint[],fill:string,alpha=1){
  const projectedPoints=projected(points)
  if(projectedPoints.length<3)return
  outline(projectedPoints)
  ctx!.globalAlpha=alpha;ctx!.fillStyle=fill;ctx!.fill();ctx!.globalAlpha=1
 }
 function stroke(points:WorldPoint[],color=colors.lines,alpha=1,size=1){
  if(points.length<2)return
  ctx!.beginPath()
  ctx!.globalAlpha=alpha
  ctx!.strokeStyle=color
  ctx!.lineWidth=size
  for(let i=1;i<points.length;i++){
   let a=view(points[i-1]),b=view(points[i])
   if(a[2]<near&&b[2]<near)continue
   if(a[2]<near)a=cut(a,b)
   else if(b[2]<near)b=cut(a,b)
   ctx!.moveTo(...screen(a));ctx!.lineTo(...screen(b))
  }
  ctx!.stroke();ctx!.globalAlpha=1
 }
 function pencil(a:WorldPoint,b:WorldPoint,seed:number,depth:number,strong=false){
  const random=prng(seed)
  const line:WorldPoint[]=[a]
  for(let i=1;i<6;i++){
   const t=i/6,slip=strong?.062:.035
   const point:WorldPoint=[a[0]+(b[0]-a[0])*t+(random()-.5)*slip,a[1]+(b[1]-a[1])*t+(random()-.5)*slip,a[2]+(b[2]-a[2])*t+(random()-.5)*slip]
   if(tier>0||i%2===0||strong)line.push(point)
  }
  line.push(b)
  const opacity=bound(1-depth/92,.13,.88)
  stroke(line,strong?colors.graphite:colors.lines,opacity,bound(focal/(depth+5)*.031,.35,strong?2.1:1.3))
  if(strong&&depth<26&&tier>0){
   const echo=line.map(([x,y,z])=>[x+.022,y-.028,z+.015] as WorldPoint)
   stroke(echo,colors.graphite,opacity*.3,.72)
  }
 }

 function panel(n:number){
  const pattern=bayPhase(n)
  const a=n*span,b=a+span
  const d=bound((a+b)/2-z,0,90)
  if(b<z-4)return
  const rand=prng(pattern*131+7787)
  const gx=-width,rx=width
  shape([[gx,ground,a],[rx,ground,a],[rx,ground,b],[gx,ground,b]],pattern%2?colors.warm:colors.paper)
  shape([[gx,ground,a],[gx,roof,a],[gx,roof,b],[gx,ground,b]],colors.paper)
  shape([[rx,ground,a],[rx,ground,b],[rx,roof,b],[rx,roof,a]],colors.wall)
  shape([[gx,roof,a],[rx,roof,a],[rx,roof,b],[gx,roof,b]],pattern%2?colors.warm:colors.cold)
  shape([[gx,ground,a],[gx+1.4,ground,a],[gx+.5,ground,b],[gx,ground,b]],colors.shade,.09)
  shape([[rx,ground,a],[rx-1.92,ground,a],[rx-.78,ground,b],[rx,ground,b]],colors.shade,.12)
  shape([[rx,roof,a],[rx-1.5,roof,a],[rx-.85,roof,b],[rx,roof,b]],colors.shade,.075)
  for(let i=0;i<23;i++){
   const xx=-4.85+i*.43+rand()*.1
   const zz=a+rand()*span
   const end:WorldPoint=[xx+(rand()-.48)*2.1,ground+.016,zz+rand()*5+1]
   if(tier>0||i%2===0)pencil([xx,ground+.012,zz],end,pattern*95+i,d)
  }
  for(let i=0;i<11;i++){
   const zz=a+rand()*span
   const yy=ground+rand()*1.23
   const sx=i%2?gx:rx
   pencil([sx,yy,zz],[sx,yy+rand()*.8,zz+rand()*2.2],pattern*150+i,d)
  }
  for(let i=0;i<17;i++){
   const t=i/17,az=a+t*span
   pencil([rx-1.48,ground+.018,az],[rx-.06,ground+.018,az-.36],pattern+i*5,d)
   if(i%2)pencil([gx,roof-.46,az],[gx,roof-.02,az+1.1],pattern+i,d)
  }
  for(const px of [-3.45,-1.98,1.98,3.45])pencil([px,ground+.022,a],[px,ground+.022,b],pattern*20+px*100,d)
  pencil([gx,ground,a],[gx,ground,b],pattern*23,d,true)
  pencil([rx,ground,a],[rx,ground,b],pattern*31,d,true)
  pencil([gx,roof,a],[gx,roof,b],pattern*41,d,true)
  pencil([rx,roof,a],[rx,roof,b],pattern*51,d,true)
  if(pattern===sections.length){
   // The final bay is the folded lead-in to the entrance on each pass.
   const start=b-7.1,end=b+.8
   shape([[2.82,ground+.019,start],[3.27,ground+.019,start+.7],[1.47,ground+.019,end],[1.16,ground+.019,end]],colors.awning,.56)
   pencil([3.27,ground+.028,start+.7],[1.47,ground+.028,end],713,d,true)
   stroke([[2.97,ground+.026,start+.34],[2.53,ground+.026,start+2.2]],colors.red,.54,1.25)
   stroke([[2.34,ground+.026,start+3.01],[1.34,ground+.026,end-.30]],colors.blue,.58,1.45)
  }
  const joist=a+2.7
  const seam:WorldPoint[]=[[gx,ground,joist],[gx+.42,roof-.4,joist+.18],[-1.45,roof-.42,joist+.57],[2.3,roof-.54,joist+.37],[rx-.22,roof-.15,joist],[rx,ground,joist-.09]]
  if(joist>=z-.35){
   shape([[gx,roof,joist-.28],[rx,roof,joist+.12],[rx-.22,roof-.16,joist],[2.3,roof-.54,joist+.37],[-1.45,roof-.42,joist+.57],[gx+.42,roof-.4,joist+.18]],colors.awning,d<35?.72:.43)
   for(let i=1;i<seam.length;i++)pencil(seam[i-1],seam[i],pattern*39+i,d*.68,true)
   for(let i=0;i<11;i++){
    const x=gx+.6+i*.37
    pencil([x,roof-.29,joist+.18],[x+.38,roof-.12,joist+.09],i+pattern,d)
   }
  }
 }

 function diagram(n:number){
  const pattern=bayPhase(n)
  const depth=anchor(n)+3.85,rand=prng(814+pattern*81)
  const pos=(pattern%2?2.9:-2.1)
  if(depth-z<.5||depth-z>52)return
  const y=1.4+rand()*1.28
  if(pattern===sections.length){
   // Movement powers the escapement. At rest the graphite dial holds still.
   const centerX=2.68,centerY=2.24,radius=1.12
   const at=(angle:number,r:number,depthOffset=0):WorldPoint=>[
    centerX+Math.cos(angle)*r,centerY+Math.sin(angle)*r*.88,depth+depthOffset+Math.cos(angle)*.48
   ]
   for(const [r,offset] of [[radius,.10],[radius*.91,0],[radius*.53,-.025]]){
    const circle=Array.from({length:41},(_,i)=>at(i*Math.PI/20,r,offset))
    stroke(circle,colors.graphite,r===radius?.52:.26,r===radius?1.25:.8)
   }
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    stroke([at(a,radius*.69),at(a,radius*.87)],colors.graphite,.51,.98)
   }
   const hand=(depth-z)*.115
   stroke([at(hand+Math.PI,.18),at(hand,radius*.79)],colors.red,.78,1.45)
   stroke([at(hand*.42+1.9,.08),at(hand*.42+1.9,radius*.57)],colors.blue,.78,1.4)
   return
  }
  for(let strand=0;strand<(tier?5:3);strand++){
   const path:WorldPoint[]=[]
   const sl=1.05+strand*.082
   const samples=tier?43:22
   for(let i=0;i<=samples;i++){
    const a=i/samples*Math.PI*2
    path.push([pos+Math.cos(a)*sl,y+Math.sin(a)*(.64+strand*.045)+Math.cos(a)*.24,depth+Math.sin(a+.3)*.53])
   }
   stroke(path,colors.graphite,.17,.66)
  }
  for(let i=0;i<8;i++){
   const x=pos+(rand()-.5)*2.8,dy=y+(rand()-.5)*1.7
   stroke([[x-.05,dy,depth],[x+.06,dy,depth]],colors.graphite,.32,.75)
   if(i%2)stroke([[x,dy-.055,depth],[x,dy+.055,depth]],colors.graphite,.32,.75)
  }
 }

 function mapTriangle(image:CanvasImageSource,src:ScreenPoint[],dst:ScreenPoint[]){
  const [a,b,c]=src,[p,q,r]=dst, u=b[0]-a[0],v=b[1]-a[1],s=c[0]-a[0],t=c[1]-a[1]
  const determinant=u*t-v*s
  if(Math.abs(determinant)<.0001)return
  const aa=((q[0]-p[0])*t-(r[0]-p[0])*v)/determinant
  const bb=((q[1]-p[1])*t-(r[1]-p[1])*v)/determinant
  const cc=((r[0]-p[0])*u-(q[0]-p[0])*s)/determinant
  const dd=((r[1]-p[1])*u-(q[1]-p[1])*s)/determinant
  ctx!.save()
  const mid=[(p[0]+q[0]+r[0])/3,(p[1]+q[1]+r[1])/3]
  outline(dst.map(([x,y])=>[x+(x-mid[0])*.015,y+(y-mid[1])*.015]))
  ctx!.clip()
  ctx!.transform(aa,bb,cc,dd,p[0]-aa*a[0]-cc*a[1],p[1]-bb*a[0]-dd*a[1])
  ctx!.drawImage(image,0,0)
  ctx!.restore()
 }

 function board(index:number){
  const pattern=bayPhase(index)
  const kind=sections[pattern]
  if(!kind)return null
  const sign=pattern%2===0?1:-1,d=anchor(index),dist=d-z
  if(dist<1.18||dist>60)return null
  const isOpen=selection?.portal.index===index
  const unfold=isOpen?ease(bound((selection!.age-.20)/.62,0,1)):0
  const inner=sign*(kind==='work'?1.13:1.30),outer=sign*4.40
  const baseline=kind==='work'?-.97:-1.22
  const top=kind==='work'?3.16:3.09
  function framePoint(u:number,v:number,front=0):WorldPoint{
   const x=inner+(outer-inner)*u
   return [x,top+(baseline-top)*v+(u-.5)*.15,d+(u-.5)*(kind==='work'?1.20:-1.12)+Math.sin(v*Math.PI)*.10-front]
  }
  function pos(u:number,v:number,front=0):WorldPoint{
   const [x,y,z]=framePoint(u,v,front)
   if(kind==='work'||!unfold)return [x,y,z]
   const hinge=unfold*.72
   return [outer+(x-outer)*Math.cos(hinge),y,z+(x-outer)*Math.sin(hinge)]
  }
  const rectangle=(a:number,b:number,c:number,e:number,f=0)=>[pos(a,b,f),pos(c,b,f),pos(c,e,f),pos(a,e,f)]
  const quad=rectangle(0,0,1,1)
  if(quad.map(view).some(i=>i[2]<.34))return null
  const silhouette=projected(quad)
  if(Math.max(...silhouette.map(p=>p[0]))<0||Math.min(...silhouette.map(p=>p[0]))>w)return null
  if(kind==='studio'){
   const cutout=[framePoint(-.08,-.056,-.13),framePoint(1.09,-.040,-.13),framePoint(1.08,1.075,-.13),framePoint(-.07,1.07,-.13)]
   const backing=[framePoint(-.026,-.004,-.10),framePoint(1.027,.015,-.10),framePoint(1.028,1.01,-.10),framePoint(-.021,1.02,-.10)]
   shape(cutout,colors.wall)
   shape(backing,colors.graphite,.90)
   for(let i=0;i<4;i++)pencil(cutout[i],cutout[(i+1)%4],pattern*90+i,dist,true)
   for(let i=0;i<13;i++){
    const v=.09+i*.062
    pencil(framePoint(-.071,v,-.095),framePoint(-.018,v+.048,-.092),pattern*31+i,dist)
   }
  }
  shape(rectangle(.022,.034,1.06,1.07,-.095),colors.shade,bound(.27-dist*.005,.10,.24))
  shape(quad,colors.paper)
  shape(rectangle(.044,.046,.95,.939,.011),colors.warm,.47)
  const inset=rectangle(.078,.061,.921,.866,.024)
  shape(inset,colors.warm)
  const amount=paint.get(index)??0
  // Decode nearby artwork first; distant drafting sheets retain their paper frame.
  const artwork=dist<34?face(kind)(Math.max(amount,unfold)):null
  if(amount>.015&&tier>0){
   // The construction marks grow out of the sheet as its ink develops.
   const extension=.18*amount
   for(const [u,v,x,y] of [[0,0,-1,-1],[1,0,1,-1],[1,1,1,1],[0,1,-1,1]]){
    const color=(index%2===0?colors.blue:colors.red)
    stroke([pos(u+x*extension,v,.046),pos(u,v,.046),pos(u,v+y*extension,.046)],color,amount*.56,.85)
   }
  }

  if(artwork){
   const point=(u:number,v:number)=>screen(view(pos(.078+.843*(kind==='work'?u:1-u),.061+.805*v,.028)))
   const columns=dist<14?(tier?5:3):2,rows=dist<14?(tier===2?6:4):2
   const sizeX=artwork.width,sizeY=artwork.height
   for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
    const u=x/columns,v=y/rows,s=(x+1)/columns,t=(y+1)/rows
    const a=point(u,v),b=point(s,v),c=point(s,t),e=point(u,t)
    mapTriangle(artwork,[[u*sizeX,v*sizeY],[s*sizeX,v*sizeY],[s*sizeX,t*sizeY]],[a,b,c])
    mapTriangle(artwork,[[u*sizeX,v*sizeY],[s*sizeX,t*sizeY],[u*sizeX,t*sizeY]],[a,c,e])
   }
  }
  for(const [loop,i] of [[quad,0],[inset,1]] as const){
   for(let j=0;j<4;j++)pencil(loop[j],loop[(j+1)%4],pattern*75+i*16+j,dist*.8,i===0)
  }
  const tape=sign===1?colors.blue:colors.red
  shape([pos(.10,-.04,.06),pos(.37,-.06,.05),pos(.35,.027,.065),pos(.09,.039,.06)],tape,.78)
  shape([pos(.78,.91,.067),pos(.94,.85,.067),pos(.985,.914,.066),pos(.82,.954,.06)],colors.tape,.80)
  pencil(pos(.12,.912,.053),pos(.63,.920,.053),pattern*26,dist)
  if(kind==='studio'){
   shape(rectangle(.043,.52,.070,.589,.10),colors.graphite)
   pencil(pos(.052,.552,.12),pos(.105,.550,.12),pattern*95,dist,true)
  }
  if(unfold>0&&kind==='work'){
   const fold=rectangle(0,0,1,1,-.02).map(([x,y,z],i)=>[x+(i===1||i===2?sign*.68*unfold:0),y,z-(i===1||i===2?1.02*unfold:0)] as WorldPoint)
   shape(fold,colors.paper,unfold*.18)
   pencil(fold[0],fold[3],pattern*39,dist*.8,true)
  }
  const [labelX,labelY]=screen(view(pos(.47,.946,.06)))
  return {index,kind,x:labelX,y:labelY,quad:silhouette,dist}
 }


 function room(portal:Portal,progress:number){
  if(progress<=0)return
  const kind=portal.kind
  const memory={cx,cy,z,xCamera,yaw,eye,focal}
  const settings:Record<PortalKind,{ink:string;profile:number;floor:number;lean:number}>={
   about:{ink:colors.blue,profile:0,floor:4,lean:.21},
   skills:{ink:colors.red,profile:1,floor:9,lean:-.27},
   work:{ink:colors.blue,profile:2,floor:7,lean:.10},
   studio:{ink:colors.red,profile:3,floor:5,lean:-.36},
   bevhub:{ink:colors.blue,profile:4,floor:10,lean:.37},
   services:{ink:colors.blue,profile:5,floor:6,lean:-.18},
   contact:{ink:colors.red,profile:6,floor:3,lean:.29}
  }
  const config=settings[kind]
  ctx!.save()
  if(kind==='bevhub'){
   const radius=Math.hypot(w,h)*progress
   ctx!.beginPath()
   ctx!.arc(w*.69,h*.48,radius,0,Math.PI*2)
  }else if(kind==='skills'||kind==='services'){
   const bands=kind==='skills'?5:3
   ctx!.beginPath()
   for(let i=0;i<bands;i++){
    const t=bound(progress*1.28-i*.28/(bands-1),0,1)
    if(kind==='skills')ctx!.rect(w*(1-t),i*h/bands,w*t,h/bands+1)
    else ctx!.rect(i*w/bands,h*(1-t),w/bands+1,h*t)
   }
  }else if(kind==='about'){
   const half=w*.66*progress,center=w*.54,curl=(1-progress)*w*.17
   outline([[center-half-curl,0],[center+half,0],[center+half+curl,h],[center-half,h]])
  }else if(kind==='studio'){
   const center=w*.57,opening=w*.62*progress,fold=h*.17*(1-progress)
   outline([[center-opening,0],[center+opening,0],[center+opening+fold,h],[center-opening-fold,h]])
  }else if(kind==='contact'){
   const rise=h*progress,flap=(1-progress)*h*.32
   outline([[0,h-rise],[w,h-rise-flap],[w,h],[0,h]])
  }else{
   const cutX=w*(1-progress)-h*.22
   outline([[cutX+h*.22,0],[w,0],[w,h],[cutX,h]])
  }
  ctx!.clip()
  ctx!.fillStyle=colors.paper;ctx!.fillRect(0,0,w,h)
  cx=w*(small?.48:.70)
  cy=h*(small?.39:.51)
  z=anchor(portal.index)
  yaw=config.lean*.18;cameraAngle();eye=.44;xCamera=-.16
  focal=small?Math.min(w*.91,h*.67):Math.min(w*.73,h*.76)

  const from=z+1.45,to=z+32,wall=7.8
  shape([[-wall,-1.83,from],[wall,-1.83,from],[wall,-1.83,to],[-wall,-1.83,to]],colors.warm,.77)
  shape([[-wall,4.78,from],[wall,4.78,from],[wall,4.78,to],[-wall,4.78,to]],colors.cold,.9)
  shape([[wall,-1.83,from],[wall,4.78,from],[wall,4.78,to],[wall,-1.83,to]],colors.wall,.63)
  shape([[-wall,-1.83,from],[-wall,4.78,from],[-wall,4.78,to],[-wall,-1.83,to]],colors.paper)
  shape([[-wall,-1.83,to],[wall,-1.83,to],[wall,4.78,to],[-wall,4.78,to]],colors.warm,.9)
  const rows=Array.from({length:5},(_,i)=>z+6.3+4.6*i).reverse()
  for(let j=0;j<rows.length;j++){
   const at=rows[j],dd=at-z,k=config.profile
   const opening=2.45+j*.16
   const ribs:WorldPoint[]=k===4
    ?[[-opening,-1.83,at],[-opening-1.08,1.1,at],[-opening*.72,3.6,at],[opening*.72,3.6,at],[opening+1.08,1.1,at],[opening,-1.83,at]]
    :k===0
     ?[[-opening,-1.83,at],[-opening,3.06,at],[.6,4.28,at],[opening+.8,3.61,at],[opening+.8,-1.83,at]]
     :[[-opening-k*.22,-1.83,at],[-opening-k*.22,3.27+k*.15,at],[opening+k*.11,3.64-k*.11,at],[opening+k*.11,-1.83,at]]
   for(let i=1;i<ribs.length;i++){
    shape([ribs[i-1],ribs[i],ribs[i].map((v,axis)=>axis===2?v+.34:v) as WorldPoint,ribs[i-1].map((v,axis)=>axis===2?v+.34:v) as WorldPoint],colors.awning,.58)
    pencil(ribs[i-1],ribs[i],j*340+i,dd,true)
   }
  }
  for(let i=-config.floor;i<=config.floor;i++){
   const px=i*1.12
   pencil([px,-1.811,from],[px*(config.profile%2===0?.66:1.12),-1.811,to],i*323,9)
  }
  for(let i=0;i<12;i++){
   const at=z+3.7+i*2.07
   pencil([-wall,-1.81,at],[wall,-1.81,at+config.lean],i*79,at-z)
  }
  const detail=prng(430+config.profile*283)
  for(let i=0;i<36;i++){
   const sideX=detail()*13-6.5,at=z+3+detail()*27,dy=detail()*3.3
   if(config.profile===4||config.profile===1){
    stroke([[sideX,-1.81,at],[sideX+config.lean,-1.81+dy,at+.32],[sideX+1.1,-1.81+dy,at+1.18]],config.ink,.23,.86)
   }else{
    pencil([sideX,-1.794,at],[sideX+.4+detail()*1.2,-1.794,at+.25],i*27,at-z)
   }
  }

  const placements:Record<PortalKind,readonly [number,number,number,number,number,number]>={
   about:[6.18,-1.95,2.55,3.03,-1.40,.45],
   skills:[6.02,-1.30,2.73,3.27,-1.32,-.22],
   work:[5.52,-1.58,2.42,3.04,-1.36,.10],
   studio:[6.12,-1.77,2.85,3.33,-1.40,-.60],
   bevhub:[6.43,-2.18,2.92,3.47,-1.62,.43],
   services:[6.40,-2.17,2.96,2.71,-1.64,-.42],
   contact:[6.28,-1.30,2.30,2.80,-1.17,.60]
  }
  const [distance,left,right,top,bottom,skew]=placements[kind]
  const d=z+distance,x0=small?-1.65:left,x1=small?1.35:right
  function artPoint(u:number,v:number):WorldPoint{return [x0+(x1-x0)*u,top+(bottom-top)*v,d+skew*(u-.5)]}
  const artCorners=[artPoint(0,0),artPoint(1,0),artPoint(1,1),artPoint(0,1)]
  const mount=artCorners.map(([x,y,z],i)=>[x+(i===0||i===3?-.16:.16),y+(i<2?.19:-.24),z+.04] as WorldPoint)
  shape(mount.map(([x,y,z])=>[x+.11,y-.12,z+.16] as WorldPoint),colors.shade,.18)
  if(kind==='contact'){
   shape([[x0-.53,top+.21,d+.28],[x1+.53,top+.21,d+.28],[x1+.49,bottom-.39,d+.32],[x0-.50,bottom-.39,d+.32]],colors.awning)
   stroke([[x0-.54,top+.18,d+.26],[(x0+x1)/2,bottom-.13,d+.24],[x1+.54,top+.17,d+.26]],colors.red,.66,1)
  }
  if(kind==='studio'){
   for(const x of [x0-.34,x1+.28])pencil([x,ground,d+.2],[x,roof+.54,d+.2],Math.round(x*87),distance,true)
  }
  if(kind==='about'){
   shape([[x0-.30,top+.21,d+.15],[x1+.27,top+.11,d+.15],[x1+.22,bottom-.25,d+.15],[x0-.25,bottom-.37,d+.15]],colors.wall)
  }
  shape(mount,colors.paper)
  if(kind==='studio'&&!studioFace)studioFace=texture(studioInterior,invalidate)
  if(kind==='work'&&!opaqueRoom&&!exhibitFaces.has(currentExhibit)){
   exhibitFaces.set(currentExhibit,texture(exhibits[currentExhibit],invalidate))
  }
  const image=(kind==='work'?exhibitFaces.get(currentExhibit):kind==='studio'?studioFace:face(kind))?.(interiorPaint)
  if(image){
   const cols=tier?6:4,rows=tier?6:4,sizeX=image.width,sizeY=image.height
   for(let gy=0;gy<rows;gy++)for(let gx=0;gx<cols;gx++){
    const u=gx/cols,v=gy/rows,s=(gx+1)/cols,t=(gy+1)/rows
    const a=screen(view(artPoint(u,v))),b=screen(view(artPoint(s,v))),c=screen(view(artPoint(s,t))),e=screen(view(artPoint(u,t)))
    mapTriangle(image,[[u*sizeX,v*sizeY],[s*sizeX,v*sizeY],[s*sizeX,t*sizeY]],[a,b,c])
    mapTriangle(image,[[u*sizeX,v*sizeY],[s*sizeX,t*sizeY],[u*sizeX,t*sizeY]],[a,c,e])
   }
  }
  for(let i=0;i<4;i++)pencil(mount[i],mount[(i+1)%4],i*5,4,true)
  shape([[x0+.18,top+.25,d-.04],[x0+.87,top+.30,d-.044],[x0+.84,top-.03,d-.04],[x0+.15,top-.055,d-.041]],config.ink,.78)
  if(kind==='bevhub'){
   for(let j=0;j<3;j++){
    const orbit:WorldPoint[]=[]
    for(let i=0;i<=40;i++){
     const angle=i/40*Math.PI*2
     orbit.push([Math.cos(angle)*(2.6+j*.57),3.44+j*.20+Math.sin(angle)*.34,d+Math.sin(angle)*(1.9+j*.27)])
    }
    stroke(orbit,config.ink,.27,.85)
   }
  }
  if(grain){ctx!.fillStyle=grain;ctx!.globalAlpha=.39;ctx!.fillRect(0,0,w,h);ctx!.globalAlpha=1}
  ctx!.restore()
  ;({cx,cy,z,xCamera,yaw,eye,focal}=memory)
  cameraAngle()
 }

 function draw(){
  cameraAngle()
  ctx!.setTransform(pixel,0,0,pixel,0,0)
  ctx!.globalAlpha=1
  ctx!.fillStyle=colors.paper
  ctx!.fillRect(0,0,w,h)
  const start=Math.floor((z+span*.5)/span)-2,items:ReturnType<typeof board>[]=[]
  const end=start+(tier===0?6:8)
  for(let n=end;n>=start;n--)panel(n)
  for(let n=end;n>=start;n--){
   diagram(n)
   const item=board(n)
   if(item)items.push(item)
  }
  buttons=[]
  const positions:PortalPosition[]=[]
  for(const item of items.reverse()){
   if(!item)continue
   const {index,kind,quad,x,y,dist}=item
   buttons.push({portal:{index,kind},quad})
   if(dist<29&&x>50&&x<w-50&&y>65&&y<h-82)positions.push({index,kind,x,y})
  }
  const onScreen=new Set(buttons.map(({portal})=>portal.index))
  if(hovering!==null&&!onScreen.has(hovering))hovering=null
  for(const key of paint.keys()){
   if(key!==pinned&&!onScreen.has(key))paint.delete(key)
  }
  const wash=ctx!.createLinearGradient(0,0,w,0)
  wash.addColorStop(0,small?colors.washMobile:colors.washDesktop)
  wash.addColorStop(.55,colors.clear)
  wash.addColorStop(1,colors.clear)
  ctx!.fillStyle=wash;ctx!.fillRect(0,0,w,h)
  if(grain){ctx!.fillStyle=grain;ctx!.globalAlpha=tier?.48:.32;ctx!.fillRect(0,0,w,h);ctx!.globalAlpha=1}
  if(selection&&selection.age>.72&&(!opaqueRoom||!selection.arrived))room(selection.portal,ease(bound((selection.age-.72)/.28,0,1)))
  else if(departure&&!opaqueRoom)room(departure.portal,ease(departure.progress))
  events.positions(positions.slice(0,4))
 }

 function backing(){
  const megapixels=[900_000,1_950_000,3_500_000][tier]
  pixel=Math.min(devicePixelRatio||1,tier===2?1.8:tier===1?1.35:1.05,Math.sqrt(megapixels/(w*h)))
  const wide=Math.max(1,Math.round(w*pixel)),high=Math.max(1,Math.round(h*pixel))
  if(canvas.width!==wide||canvas.height!==high){canvas.width=wide;canvas.height=high}
  canvas.dataset.quality=['economy','balanced','detail'][tier]
 }
 function size(){
  const width=canvas.clientWidth||1,height=canvas.clientHeight||1
  if(width===w&&height===h)return
  w=width;h=height;small=w<700||(w<1000&&h<500)
  const tablet=!small&&w<1100
  opaqueRoom=small||tablet&&h>w
  const panoramic=w/h>=2.1
  const ceiling=tv?0:small&&coarse.matches?1:2
  if(canvas.dataset.quality===undefined)tier=tv||small&&coarse.matches?0:small||tablet||h<790?1:2
  else tier=Math.min(tier,ceiling)
  maxTier=ceiling
  backing()
  focal=small?Math.min(w*.88,h*.69):tablet?Math.min(w*.65,h*.69):Math.min(w*.84,h*(panoramic?.89:.76))
  cx=w*(small?.35:tablet?.49:panoramic?.56:.57);cy=h*(small?.405:.49)
  invalidate()
 }
 const observer=new ResizeObserver(size)
 observer.observe(canvas)
 function visibility(){
  if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0}
  else invalidate()
 }
 document.addEventListener('visibilitychange',visibility)
 reduced.addEventListener('change',invalidate)
 function tune(cost:number,dt:number){
  if(reduced.matches||tv)return
  budget+=Math.max(cost,cost>7?dt*1000-8:0)
  if(++budgetFrames<30)return
  const mean=budget/budgetFrames
  budget=0;budgetFrames=0
  slow=mean>13?slow+1:0
  fast=mean<5?fast+1:0
  const next=slow>=1&&tier>0?tier-1:fast>=4&&tier<maxTier?tier+1:tier
  if(next!==tier){tier=next;slow=0;fast=0;backing();invalidate()}
 }
 function rebase(){
  if(Math.abs(z)<lapLength*3)return
  // Move the entire camera reference frame together so no vertex moves on screen.
  const laps=Math.trunc(z/lapLength)
  const shift=laps*lapLength,bays=laps*baysPerLap
  z-=shift
  requested-=shift
  lastDepth-=shift
  if(back)back.z-=shift
  if(departure)departure.portal={...departure.portal,index:departure.portal.index-bays}
  if(selection){
   selection.start-=shift
   selection.end-=shift
   selection.portal={...selection.portal,index:selection.portal.index-bays}
  }
  if(hovering!==null)hovering-=bays
  if(pinned!==null)pinned-=bays
  const threads=[...paint.entries()]
  paint.clear()
  for(const [index,value] of threads)paint.set(index-bays,value)
  dirty=true
 }

 function tick(now:number){
  frame=0
  if(disposed||document.hidden)return
  const dt=Math.min(.055,Math.max(.001,(now-(last||now-16))/1000))
  last=now
  const instant=reduced.matches||tv
  const lag=instant?1:1-Math.exp(-7.9*dt)
  if(selection){
   const open=selection
   const previousAge=open.age
   open.age=instant?1:Math.min(1,open.age+dt)
   const k=instant?1:ease(bound(open.age/.74,0,1))
   z=open.start+(open.end-open.start)*k
   yaw=open.startYaw+(open.endYaw-open.startYaw)*k
   if(open.age!==previousAge)dirty=true
   if(open.arrived&&!opaqueRoom&&interiorPaint<.999){
    interiorPaint=instant?1:Math.min(1,interiorPaint+dt*2.4)
    dirty=true
   }
   if(k>=1&&!open.arrived){open.arrived=true;events.open(open.portal)}
  }else{
   const dz=requested-z,ds=targetLook-look
   if(dz||ds){
    z=Math.abs(dz)<=.001?requested:z+dz*lag
    look=Math.abs(ds)<=.0002?targetLook:look+ds*lag
    yaw=look;dirty=true
   }
  }
  if(departure){
   departure.progress=instant?0:Math.max(0,departure.progress-dt*1.8)
   if(!departure.progress)departure=null
   dirty=true
  }
  rebase()
  for(const index of new Set([...paint.keys(),...(hovering===null?[]:[hovering]),...(pinned===null?[]:[pinned])] )){
   const current=paint.get(index)??0,goal=index===hovering||index===pinned?1:0
   const next=instant||Math.abs(goal-current)<.008?goal:current+(goal-current)*(1-Math.exp(-(goal?8.1:5.2)*dt))
   if(next!==current){if(next)paint.set(index,next);else paint.delete(index);dirty=true}
  }
  const cameraX=(small?-.20:-.56)+(selection?0:side*.08)
  if(Math.abs(cameraX-xCamera)>.002){xCamera+=(cameraX-xCamera)*lag;dirty=true}
  if(dirty){
   dirty=false
   if(lastDepth!==z){lastDepth=z;events.move(z)}
   const started=performance.now()
   draw()
   tune(performance.now()-started,dt)
  }
  const paintPending=(hovering!==null&&!paint.has(hovering))||(pinned!==null&&!paint.has(pinned))
  const painting=paintPending||Array.from(paint,([index,value])=>value!==(index===hovering||index===pinned?1:0)).some(Boolean)
  if(dirty||painting||selection&&(!selection.arrived||!opaqueRoom&&(selection.age<1||interiorPaint<.999))||departure||!selection&&(requested!==z||targetLook!==look||Math.abs(cameraX-xCamera)>.002)){
   schedule()
  }else last=0
 }
 function choose(portal:Portal){
  if(selection)return
  departure=null
  back={z:requested,look:targetLook,side}
  const turn=(bayPhase(portal.index)%2===0?1:-1)*(small?.365:.31)
  pinned=portal.index
  selection={portal,age:0,start:z,startYaw:yaw,end:anchor(portal.index)-(small?4.35:5.55),endYaw:turn,arrived:false}
  invalidate()
 }
 function hit(clientX:number,clientY:number){
  const rect=canvas.getBoundingClientRect(),x=clientX-rect.left,y=clientY-rect.top
  for(const {quad,portal} of buttons){
   let inside=false
   for(let i=0,j=quad.length-1;i<quad.length;j=i++){
    const a=quad[i],b=quad[j]
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
   }
   if(inside)return portal
  }
  return null
 }
 size();schedule()
 return {
  push(amount:number){if(!selection){requested+=amount;invalidate()}},
  look(dx:number){if(!selection){targetLook=bound(targetLook+dx,-.28,.28);invalidate()}},
  exhibit(index:number){
   if(index<0||index>=exhibits.length)return
   currentExhibit=index
   if(opaqueRoom){interiorPaint=1;return}
   const cached=exhibitFaces.get(index)
   if(cached)exhibitFaces.delete(index)
   exhibitFaces.set(index,cached??texture(exhibits[index],invalidate))
   if(exhibitFaces.size>3){
    const oldest=exhibitFaces.keys().next().value!
    exhibitFaces.get(oldest)?.dispose()
    exhibitFaces.delete(oldest)
   }
   interiorPaint=reduced.matches||tv?1:0
   invalidate()
  },
  chapterAt(depth:number):PortalKind|null{
   const withinLap=depth-Math.floor((depth+homeHalfWidth)/lapLength)*lapLength
   if(withinLap<homeHalfWidth)return null
   return sections[Math.min(Math.floor((withinLap-homeHalfWidth)/span),sections.length-1)]
  },
  hover(portal:Portal|null){const index=portal?.index??null;if(index!==hovering){hovering=index;invalidate()}},
  hit,
  choose,
  destination(kind:PortalKind):Portal{
   const index=sections.indexOf(kind)
   const approach=anchor(index)-(small?4.35:5.55)
   const laps=Math.round((requested-approach)/lapLength)
   return {kind,index:index+laps*baysPerLap}
  },
  resume(){
   if(!back)return
   selection=null;pinned=null;hovering=null
   requested=back.z;targetLook=back.look;look=yaw;side=back.side;back=null;invalidate()
  },
  continueHome(){
   if(selection?.portal.kind!=='contact')return
   const portal=selection.portal
   const nextLap=Math.floor(anchor(portal.index)/lapLength)+1
   departure={portal,progress:1}
   selection=null;back=null;pinned=hovering=null
   requested=nextLap*lapLength
   look=yaw;targetLook=0
   invalidate()
  },
  reset(){selection=null;departure=null;back=null;pinned=hovering=null;requested=Math.round(requested/lapLength)*lapLength;targetLook=0;side=0;invalidate()},
  jump(kind:PortalKind|null){
   if(selection)return
   if(!kind){requested=Math.round(requested/lapLength)*lapLength}
   else {
    const index=sections.indexOf(kind)
    const at=span*index+homeHalfWidth+span*.45
    requested=at+Math.round((requested-at)/lapLength)*lapLength
   }
   invalidate()
  },
  dispose(){
   disposed=true
   cancelAnimationFrame(frame)
   observer.disconnect()
   document.removeEventListener('visibilitychange',visibility)
   reduced.removeEventListener('change',invalidate)
   for(const asset of [...faces.values(),...exhibitFaces.values(),studioFace])asset?.dispose()
  }
 }
}
export type Draft=NonNullable<ReturnType<typeof mountDraft>>
