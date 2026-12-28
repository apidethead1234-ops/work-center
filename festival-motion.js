/* Kru Apidet | Festival motion 1.0 — rendered locally, no requests */
(function(){
'use strict';
const doc=document,root=doc.documentElement;
const palette={newyear:['#fff1cb','#604015','#d9aa49'],chinese:['#ffebe9','#8a2226','#d95b50'],songkran:['#dcf5f8','#135570','#42b7d1'],loy:['#f3e8ff','#513478','#b58bdc'],christmas:['#e6f3e8','#285c38','#6d9c78']};
const loy={2026:24,2027:13,2028:1,2029:20,2030:9,2031:28,2032:17,2033:6,2034:25,2035:15,2036:3};
const lunar={2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8],2036:[1,28]};
function occasion(now){
 const date=new Date(now+25200000),y=date.getUTCFullYear(),m=date.getUTCMonth()+1,d=date.getUTCDate(),md=m*100+d;
 if(md>=1228||md<=110)return 'newyear';
 if(md>=1223&&md<=1225)return 'christmas';
 if(md>=411&&md<=416)return 'songkran';
 if(loy[y]&&Math.abs(Date.UTC(y,m-1,d)-Date.UTC(y,10,loy[y]))<=86400000)return 'loy';
 if(lunar[y]){const a=(Date.UTC(y,m-1,d)-Date.UTC(y,lunar[y][0]-1,lunar[y][1]))/86400000;if(a>=-1&&a<=2)return 'chinese'}
 return '';
}
function mount(){
 if(doc.getElementById('ka-motion-style'))return;
 const style=doc.createElement('style');style.id='ka-motion-style';
 style.textContent='#ka-motion{position:fixed!important;inset:0 0 auto!important;pointer-events:none!important;user-select:none!important;z-index:9998!important;background:transparent!important;border:0!important;margin:0!important;padding:0!important;max-width:100vw!important;max-height:100vh!important;box-shadow:none!important;transform:none!important} .ka-ny-line{display:none!important}html[data-ka-festival=newyear] .ka-ny-line{display:block!important;width:fit-content!important;max-width:100%!important;height:auto!important;pointer-events:none!important;white-space:normal!important;overflow-wrap:normal!important;font:italic 700 clamp(14px,2vw,22px)/1.15 Georgia,serif!important;letter-spacing:.01em!important;text-transform:none!important;color:#ffe39b!important;-webkit-text-stroke:.3px #88410b;text-shadow:0 1px 1px #572008,0 0 3px #552509,0 0 8px #f1aa4266!important;background:transparent!important;border:0!important;margin:2px 0!important;padding:0!important;flex:none} @media print{#ka-motion,html[data-ka-festival=newyear] .ka-ny-line{display:none!important}}';
 doc.head.appendChild(style);
 let line=doc.querySelector('.ka-ny-line');
 if(!line){const host=doc.querySelector('#heading,header h1');if(host){line=doc.createElement('span');line.className='ka-ny-line';if(host.id==='heading')host.after(line);else host.appendChild(line)}}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),tau=Math.PI*2;
 let kind=null,c=null,g=null,w=0,h=0,raf=0,start=0,last=-100;
 const sin=Math.sin,cos=Math.cos;
 function fit(){
  if(!c)return;
  w=Math.max(1,root.clientWidth);h=Math.max(1,kind==='newyear'?Math.min(innerHeight,285):innerHeight);
  const px=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2100000/(w*h)));
  c.width=Math.round(w*px);c.height=Math.round(h*px);
  c.style.setProperty('width',w+'px','important');c.style.setProperty('height',h+'px','important');g.setTransform(px,0,0,px,0,0);
 }
 function oval(x,y,rx,ry,fill,angle=0){
  g.beginPath();g.ellipse(x,y,rx,ry,angle,0,tau);g.fillStyle=fill;g.fill();
 }
 function stroke(x,y,X,Y,color,width){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=color;g.lineWidth=width;g.stroke();
 }
 function burst(t,n){
  const duration=5.8,cycle=Math.floor(t/duration),a=t-duration*cycle;
  if(a>2.35)return;
  const rad=Math.min(92,w*.176)*(n===2?.63:1),x=n===2?w*.55:n?w-rad*.96:rad*.96,y=(n===2?52:rad+20)+10*sin(cycle*4+n);
  const colors=['#ffbd28','#f25c79','#27c8e4','#f99d37','#a986ff'];
  const color=colors[(cycle+n)%5];
  if(a<.45){const z=y+155*(1-a/.45);stroke(x,z,x,z+21,'#ec9436',1.6);oval(x,z,2,3,'#ffe886');return}
  const u=(a-.45)/1.9;
  g.save();g.lineCap='round';g.shadowColor=color;g.shadowBlur=3;
  for(let i=0;i<42;i++){
   const angle=i*tau/42+cycle*.7,spread=rad*(i%3===0?.61:1)*(.96+.04*sin(16*i));
   const r=spread*(1-Math.pow(1-u,3)),dx=cos(angle),dy=sin(angle);
   const X=x+r*dx,Y=y+r*dy+u*u*36,L=spread*(.2-.175*u);
   g.globalAlpha=Math.max(0,(1-u*u)*(.82+.16*sin(i+t*17)));
   stroke(X-L*dx,Y-L*dy-u*4,X,Y,i%4?color:'#fff3a5',i%3?1.8:1.2);
   if(i%2===0)oval(X,Y,1.7,1.7,'#fffad5');
  }
  g.restore();
 }
 function snow(t){
  for(let i=0;i<Math.min(85,Math.max(32,w/13));i++){
   const r=1.1+(i*17%9)*.28,x=((i*.61803)%1)*w+14*sin(t*.65+i),y=((i*.4142%1)*(h+22)+t*(13+r*9))%(h+22)-10;
   g.globalAlpha=.45+(i%4)*.12;oval(x,y,r+.75,r+.75,'#789ec76b');oval(x,y,r,r,'#fff');
   if(i%7===0)for(let j=0;j<3;j++){const a=t*.35+j*tau/6,dx=cos(a)*6,dy=sin(a)*6;stroke(x-dx,y-dy,x+dx,y+dy,'#90accf',2.4);stroke(x-dx,y-dy,x+dx,y+dy,'#fff',1.4)}
  }
 }
 function lanterns(t){
  for(let i=0;i<4;i++){
   g.save();const side=i%2,x=side?w-21:21,y=i<2?51:133;
   g.translate(x,0);g.rotate(.075*sin(t*1.5+i));g.scale(i<2?1:.76,i<2?1:.76);g.globalAlpha=.84;
   stroke(0,0,0,y+27,'#bf3c1a',1.3);stroke(0,y+15,0,y+31,'#eba126',3);
   oval(0,y,18,15,'#b91820');oval(0,y,13,15,'#e63323');oval(0,y,7,14,'#fa5541');
   for(const j of [-1,1])stroke(-7,y+14*j,7,y+14*j,'#ffcb55',3);
   g.restore();
  }
 }
 function drops(t){
  for(let i=0;i<30;i++){
   const f=(t*.52+i*.354)%1,x=5+f*(26+i%6*10),y=h-3-4*f*(1-f)*(65+(i%7)*17),r=2+i%5;
   g.globalAlpha=.77*(1-f*f);const xx=i%2?x:w-x;
   oval(xx,y,r,r*1.38,'#17aeec',sin(i+t));oval(xx-1,y-2,r*.45,r*.55,'#c7fcff');
  }
 }
 function floating(t){
  for(let i=0;i<3;i++){
   const x=((.11+.36*i)*(w+90)+t*10)%(w+90)-45,y=h-24+3*sin(t*1.7+i);
   g.save();g.globalAlpha=.85;g.translate(x,y);
   for(let j=1;j<=3;j++)stroke(-27+j*4,6+j*3,25-j*4,6+j*3,'#71ccee',1.3);
   oval(0,3,25,5,'#197a62');stroke(0,-4,0,-22,'#fbd67c',4);
   g.shadowColor='#ffa616';g.shadowBlur=9;oval(0,-26,3,5+sin(t*6),'#ffad2e');g.shadowBlur=0;
   for(let j=-2;j<=2;j++)oval(j*8,-4,4.8,10,j%2?'#ed639c':'#ffb5d1',j*.43);
   oval(0,1,22,3,'#56ba7c');g.restore();
  }
 }
 function draw(t){
  g.clearRect(0,0,w,h);g.globalAlpha=1;
  if(kind==='newyear'){burst(t+.72,0);burst(t+.54,1);if(w>620)burst(t+3.85,2)}
  if(kind==='christmas')snow(t);
  if(kind==='chinese')lanterns(t);
  if(kind==='songkran')drops(t);
  if(kind==='loy')floating(t);
 }
 function frame(now){
  if(!g||doc.hidden||reduce.matches)return;
  if(now-last>=38){draw((now-start)/1000);last=now}
  raf=requestAnimationFrame(frame);
 }
 function sync(){
  cancelAnimationFrame(raf);
  const k=occasion(Date.now());
  if(k!==kind){
   kind=k;root.classList.toggle('ka-festival',!!k);
   if(k)root.dataset.kaFestival=k;else delete root.dataset.kaFestival;
   ['bg','ink','accent'].forEach((key,i)=>{const prop='--ka-festival-'+key;if(k)root.style.setProperty(prop,palette[k][i]);else root.style.removeProperty(prop)});
   if(line)line.textContent=k==='newyear'?'Happy New Year':'';
   if(c)c.remove();c=null;g=null;
   if(k){c=doc.createElement('canvas');c.id='ka-motion';c.setAttribute('aria-hidden','true');doc.body.appendChild(c);g=c.getContext('2d');if(!g){c.remove();c=null;return}fit()}
   start=performance.now();last=-100;
  }
  if(!g||doc.hidden)return;
  if(reduce.matches)draw(.25);else frame(performance.now());
 }
 addEventListener('resize',()=>{if(g){fit();sync()}});
 doc.addEventListener('visibilitychange',sync);
 addEventListener('pageshow',sync);
 if(reduce.addEventListener)reduce.addEventListener('change',sync);
 setInterval(sync,60000);sync();
}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
