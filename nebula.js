(()=>{const c=document.getElementById('nebulaCanvas'),ctx=c.getContext('2d'),panel=document.getElementById('game-space');if(!ctx)return;
let t=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,rx=0,ry=0,tx=0,ty=0;
const pts=Array.from({length:950},(_,i)=>{const y=1-2*(i+.5)/950,a=i*2.399963,r=Math.sqrt(1-y*y);return [r*Math.cos(a),y,r*Math.sin(a),i];});
const stars=Array.from({length:130},()=>[Math.random(),Math.random(),Math.random()]);
c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5;});c.addEventListener('pointerleave',()=>{tx=ty=0;});
document.getElementById('nebulaPause').onclick=()=>{paused=!paused;};
function frame(){requestAnimationFrame(frame);if(!gameVisible('space'))return;
const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);}ctx.setTransform(d,0,0,d,0,0);
if(!paused){t+=.009;rx+=(tx-rx)*.04;ry+=(ty-ry)*.04;}
const cx=w/2,cy=h/2,R=Math.min(w,h)*.28;
const bg=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.7);bg.addColorStop(0,'#25134d');bg.addColorStop(.45,'#10152d');bg.addColorStop(1,'#030510');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
for(const [x,y,k] of stars){ctx.fillStyle='rgba(200,220,255,'+(.15+.65*k)+')';ctx.fillRect(x*w,y*h,1+k,1+k);}
const a=t+rx*1.8,b=.35+ry;const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
function project(x,y,z){let X=x*ca-z*sa,Z=x*sa+z*ca,Y=y*cb-Z*sb;Z=y*sb+Z*cb;let p=3.8/(3.8-Z);return [cx+X*R*p,cy+Y*R*p,Z,p];}
ctx.globalCompositeOperation='lighter';
for(let j=0;j<3;j++){ctx.beginPath();for(let i=0;i<=160;i++){let q=i*Math.PI/80,k=1.45+j*.17;let p=project(k*Math.cos(q),.28*Math.sin(q+j)*Math.cos(j),k*Math.sin(q));if(i===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);}ctx.strokeStyle=['#4378b9','#65368c','#236d80'][j];ctx.lineWidth=1;ctx.stroke();}
const arr=pts.map(([x,y,z,i])=>{let k=1+.12*Math.sin(7*y+t*2+4*x);return [...project(x*k,y*k,z*k),i];}).sort((a,b)=>a[2]-b[2]);
for(const [x,y,z,p,i] of arr){let hue=195+75*(.5+.5*Math.sin(i*.025+t));ctx.fillStyle='hsla('+hue+',95%,70%,'+(.3+.25*(z+1))+')';ctx.beginPath();ctx.arc(x,y,Math.max(.65,1.55*p),0,Math.PI*2);ctx.fill();}
ctx.globalCompositeOperation='source-over';}
frame();
})();
