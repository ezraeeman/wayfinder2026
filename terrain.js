// Orthographic samples of a folded, illuminated surface. Story and edition
// markers live in the same coordinate system as the terrain.
const landscape=(()=>{
const {sin,cos,exp,abs,pow,PI}=Math, clamp=(n,l=0,h=1)=>Math.min(h,Math.max(l,n))
function rand(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function mountain(x,z){
 const bump=(a,b)=>exp(-a*a/(b*b))
 const w=x+.018*sin(9*z+12*x)+.028*(z-.5)+.011*sin(21*x-7*z)
 const a=.39*bump(w-.225,.098)*bump(z-.39,.237)
 const b=.405*bump(w-.536,.106)*bump(z-.52-.092*sin(15*w),.205)
 const c=.47*bump(w-.865,.112)*bump(z-.39,.228)
 const d=.105*sin(x*14+z*6+.4)*sin(z*4.5-2*x)+.064*cos(26*x-5.8*z+2.7*sin(x*8+z*2))+.037*sin(29*x+10*z+.4)
 const y=.43+.53*z-a-b-c+d+.013*sin(58*x-12*z+sin(z*9))+ .009*cos(117*x-9*z+sin(25*x))
 return y
}
const palette=[[0,255,43,9],[.16,255,79,22],[.274,255,144,43],[.337,238,167,83],[.391,41,219,158],[.492,61,242,160],[.593,20,211,206],[.667,47,146,255],[.793,121,140,255],[.912,161,161,255],[1,106,108,255]]
function col(x){
 let i=1;while(i<palette.length-1&&x>palette[i][0])i++
 const a=palette[i-1],b=palette[i],t=clamp((x-a[0])/(b[0]-a[0]))
 return [1,2,3].map(j=>Math.round(a[j]+(b[j]-a[j])*t))
}
let motes=[],raf,last=0;
function draw(canvas,fx,width,height){
 const scale=Math.min(2.1,Math.max(1.45,devicePixelRatio),3500/width),W=Math.round(width*scale),H=Math.round(height*scale)
 canvas.width=fx.width=W;canvas.height=fx.height=H
 const g=canvas.getContext('2d',{alpha:false}),f=fx.getContext('2d'),random=rand(12312)
 g.fillStyle='#06080d';g.fillRect(0,0,W,H)
 const field=document.createElement('canvas');field.width=W;field.height=H
 let ctx=field.getContext('2d')
 const mx=(x,z)=>clamp(x+.036*sin(z*5.2+x*15)+.018*sin(z*9+x*3))
 const coords=[],N=Math.ceil(width/3.15),D=133
 for(let j=0;j<=D;j++){
   const row=[],z=j/D;
   for(let i=0;i<=N;i++){
    const u=i/N,x=u+.012*sin(9*u+z*7)*sin(PI*u)
    let y=mountain(x,z)
    row.push([x,y])
   }
   coords.push(row)
 }
 // Thin, broken contour lines and transparent occlusion in the folds.
 for(let j=0;j<=D;j++){
  const z=j/D,row=coords[j],fade=clamp(z*7)*clamp((1-z)*4)
  if(j%2===0){
   ctx.beginPath();ctx.moveTo(-2,H*2);for(let [x,y] of row)ctx.lineTo(x*W,y*H)
   ctx.lineTo(W+2,H*2);ctx.closePath();ctx.fillStyle='rgba(3,5,11,.048)';ctx.fill()
  }
  if(j%3===0){
   const ramp=ctx.createLinearGradient(0,0,W,0)
   for(let i=0;i<=30;i++)ramp.addColorStop(i/30,'rgba('+col(mx(i/30,z))+','+(.07+.13*pow(sin(j*.3),4))*fade+')')
   ctx.beginPath();for(let [x,y] of row)ctx.lineTo(x*W,y*H);ctx.strokeStyle=ramp;ctx.lineWidth=.52*scale;ctx.stroke()
  }
  ctx.globalCompositeOperation='lighter'
  for(let i=0;i<=N;i++){
   let [x,y]=row[i],slope=abs((coords[Math.min(D,j+1)][i][1]-coords[Math.max(0,j-1)][i][1])*D/2)
   let hot=exp(-slope*slope*3),shine=.29+.58*hot+.23*pow(.5+.5*cos(z*46+x*16),3)
   let lum=fade*clamp((1.04-y)*5)*shine*(.5+random()*.78)
   let size=(.48+random()*.53+.4*z+.36*hot)*scale
   const c=col(mx(x,z))
   const xx=x*W+(random()-.5)*scale*.52,yy=y*H+(random()-.5)*scale*.62
   ctx.fillStyle='rgb('+c+')';ctx.globalAlpha=clamp(lum*1.17)
   ctx.beginPath();ctx.arc(xx,yy,size*.69,0,PI*2);ctx.fill()
   if(random()<.18){
    const t=random(),dy=(random()-.74)*(.01+.27*t*t)*H
    ctx.globalAlpha=clamp((.14+random()*.66)*fade*(1-.64*t))
    ctx.fillRect(xx,yy+dy,size*.85,size*.85)
   }
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
 }
 motes=[]
 for(let i=0;i<3800;i++){
   const x=random(),y=random(),r=(.24+random()*.96)*scale
   const a=random()*.48*clamp(y*6)*clamp((1-y)*8)
   g.fillStyle='rgba('+col(x)+','+a+')';g.fillRect(x*W,y*H,r,r)
   if(i%6===0)motes.push([x*W,y*H,r*1.45,random()*7,col(x)])
 }
 g.globalCompositeOperation='lighter'
 for(let [blur,opacity] of [[29,.88],[7,.59],[0,1]]){
  g.filter=blur?'blur('+Math.round(blur*scale)+'px)':'none';g.globalAlpha=opacity;g.drawImage(field,0,0)
 }
 g.filter='none';g.globalAlpha=1;g.globalCompositeOperation='source-over'
 const fog=g.createLinearGradient(0,0,0,H);fog.addColorStop(0,'#06080d');fog.addColorStop(.12,'#06080d00');fog.addColorStop(.77,'#06080d00');fog.addColorStop(1,'#06080d');g.fillStyle=fog;g.fillRect(0,0,W,H)
 cancelAnimationFrame(raf)
 function twinkle(t){
  if(t-last>50&&fx.offsetWidth){f.clearRect(0,0,W,H);last=t
   for(let [x,y,r,p,c] of motes){
    let u=(t/9500+p)%1;f.fillStyle='rgba('+c+','+(.72*pow(sin(PI*u),3)*clamp(y/H*5)*clamp((1-y/H)*7))+')'
    f.beginPath();f.arc(x+sin(6*u+p)*scale*7,y-u*scale*19,r*.65,0,PI*2);f.fill()
   }}
  raf=requestAnimationFrame(twinkle)
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)twinkle(0)
}
return {draw,mountain,col}
})()
