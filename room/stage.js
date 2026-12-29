window.mountSalon=function(MoonAvatar){const $=s=>document.querySelector(s);
const Stage=(()=>{
 const hall=$('#hall'),person=$('#reader'),table=$('#desk'),veil=$('#veil'),night=$('#night'),bg=$('#dais');
 const actor=MoonAvatar.mount($('#face'),$('#poster'));
 const dust=$('#dust'),ctx=dust.getContext('2d');
 const stars=Array.from({length:104},()=>[Math.random(),Math.random(),.38+Math.random()*1.04,Math.random()*6,.15+Math.random()*.55]);
 const candles=[[.07,.459],[.105,.522],[.126,.565],[.15,.668],[.854,.667],[.876,.556],[.899,.525],[.938,.46]];
 $('#lights').innerHTML=candles.map(([x,y],i)=>`<i style="left:${x*100}%;top:${y*100}%;animation-delay:${-i*.41}s;animation-duration:${1+i%3*.275}s"></i>`).join('');
 let W,H,small,a=0,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,still=false;
 let pose,target,at,ms,first,px=0,py=0,tx=0,ty=0,t=0,lastDust=0,prev=0,raf=0;
 // x, top, actor height, lens scale, hall height offset, table blend, table tilt, scrim
 // [horizontal center, top, actor height, zoom, background Y, table blend, tilt, scrim]
function key(){
 const compact=W<=850,portrait=W/H<.85, short=H<640,widePhone=compact&&H<=560&&W>H
 const homeY=compact?(short?.105:.113):.118
 const homeSize=compact?(short?.477:Math.min(.501,W/H*1.017)):.565
 if(a===7){
   if(widePhone)return [.202,.156,Math.min(.728,.411*W/H),1.08,-.024,0,60,.93]
   return compact?[.5,.084,Math.min(.408,W/H*1.015),1.05,-.01,0,64,.17]:[.263,.146,Math.min(.704,W/H*.44),1.09,-.02,0,60,.92]
 }
 if(widePhone&&[1,2,5,6].includes(a))return [.173,.158,Math.min(.76,.415*W/H),1.1,-.08,0,60,.97]
 return [
  [.5,homeY,homeSize,1,.008,0,65,0],
  compact?[.5,.072,short?.413:.514,1.2,-.07,0,65,.28]:[.254,.115,.89,1.18,-.068,0,66,.97],
  compact?[.5,.058,.46,1.11,-.062,0,63,.55]:[.245,.142,.74,1.13,-.011,0,61,.93],
  [.5,-.81,.98,1.04,-.9,1,10,0],
  [.5,-1.08,1.13,1.15,-1.17,1,1,0],
  compact?[.30,.085,portrait?.41:.59,.88,-.074,0,53,.37]:[.187,.192,Math.min(.65,W/H*.423),1.03,-.038,0,55,.96],
  compact?[.5,.04,.52,1.18,-.01,0,64,.57]:[.228,.135,.749,1.16,-.031,0,64,.97]
 ][a]
}

function apply(){
 const [x,y,size,z,offset,down,angle,dark]=pose;
 const aspect=1672/941;
 const hw=Math.max(W*(1.023+Math.abs(x-.5)*1.77),Math.max(W*1.023,H*(small?1.29:1.49))*z);
 const width=H*size;
 const deviation=(x-.5)*W;
 const hh=hw/aspect,by=H*offset - Math.max(0,hh-H*1.14)*.145;
 const xc=W*.5+deviation*.88;
 hall.style.transform=`translate3d(${xc-hw/2-px*6}px,${by-py*3}px,0) scale(${hw/1672})`;
 const sy=y*H+py*2;
 const depth=Math.max(0,Math.min(1,down));
 const screenCenter=H*(y+size*.902);
 bg.style.transform=`translateY(${screenCenter}px)`;
 // Move the table along a perspective arc as the camera descends and tilts to the cloth.
 const tw=Math.max(W*(1.57-.55*depth),H*(aspect+.09));
 const th=tw/aspect,rad=angle*Math.PI/180;
 const dist=th*2.45;
 const end=H*.5+H*.02*(1-depth);
 const edge=screenCenter+th*.5*Math.cos(rad)/(1+Math.sin(rad)*.5/2.45);
 const travel=Math.max(0,(depth-.36)/.64);
 const center=edge+(end-edge)*(travel*travel*(3-2*travel));
 table.style.transform=`translate3d(${px*4}px,${center-H/2+py*3}px,0) perspective(${dist}px) rotateX(${angle}deg) scale(${tw/1672})`;
 const recede=H*.19*Math.pow(depth,4);
 person.style.transform=`translate3d(${W*x-width/2+px*4}px,${sy+center-edge-recede}px,0) scale(${width/800})`;
 person.style.opacity=String(1-Math.min(1,Math.max(0,(depth-.84)*6.25)));
 table.style.zIndex='1';
 veil.style.opacity=String(dark);
 night.style.opacity=String(depth);
 }
 function tick(now){
 raf=0;
 if(document.hidden)return;
 let d=Math.min(.05,(now-prev)/1000||.016);prev=now;
 const lock=reduce||still;
 const m=lock||!first?1:Math.min(1,Math.max(0,(now-at)/ms));
 const ease=m*m*m*(10+m*(-15+6*m));
 const drift=(Math.abs(px-tx)+Math.abs(py-ty))>.007;
 px+=(tx-px)*(1-Math.exp(-d*4));
 py+=(ty-py)*(1-Math.exp(-d*4));
 if(first||drift||m<1||pose!==target){
  pose=m===1?target:target.map((v,i)=>first[i]+(v-first[i])*ease);
  if(m===1)first=null;
  apply();
 }
 if(!lock&&!lastDust){
   t+=Math.min(.08,(now-lastDust)/1000);lastDust=now||1;
   ctx.clearRect(0,0,W,H);ctx.fillStyle='#ffe5a4';
   for(let i=0;i<(small?52:94);i++){
    const [x,y,r,k,vel]=stars[i];
    const u=W*x+12*Math.sin(t*.34+k),v=H*((y+2-(t*.019*vel)%1)%1);
    const power=(.53+.44*Math.sin(t*1.08+k))*(1-pose[5]*.62);
    ctx.globalAlpha=power*.18;ctx.beginPath();ctx.arc(u,v,r*2.25,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=power*.76;ctx.beginPath();ctx.arc(u,v,r,0,Math.PI*2);ctx.fill();
   }
 }
 if(!lock&&(first||drift)&&!document.body.classList.contains("suspended"))raf=requestAnimationFrame(tick);
 }
 function wake(){if(!raf)raf=requestAnimationFrame(tick)}
 function resize(){
 W=innerWidth;H=innerHeight;small=W<730&&W/H<1.03;
 lastDust=0;const dpi=1;
 dust.width=W*dpi;dust.height=H*dpi;ctx.setTransform(dpi,0,0,dpi,0,0);
 target=pose=key();first=null;at=0;ms=1;apply();wake();
 }
 function move(act){
 const big=(a<3||a>4)!==(act<3||act>4);a=act;first=pose;target=key();at=performance.now();ms=big?1060:780;
 actor.aim(act>=3&&act<=5?'cards':'user');wake();
 }
 function motion(off){lastDust=0;still=off;tx=ty=0;document.body.classList.toggle('still',still||reduce);ctx.clearRect(0,0,W,H);wake()}
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',wake);
 window.addEventListener('pointermove',e=>{if(small||still||reduce||e.pointerType==='touch')return;tx=e.clientX/W*2-1;ty=e.clientY/H*2-1},{passive:true});
 resize();motion(false);
 if(!reduce){first=[.50,.159,small?.505:.51,.95,.018,0,58,0];at=performance.now();ms=1870;pose=first;apply()}
 return {move,motion,actor,quiet:()=>still||reduce};
})();

return Stage;}