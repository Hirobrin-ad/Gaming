(()=>{
const c=document.getElementById('parkourCanvas'),ctx=c.getContext('2d'),screen=document.getElementById('game-parkour'),status=document.getElementById('pkStatus');
const platforms=[[0,280,230,40],[300,280,200,40],[565,280,190,40],[825,280,240,40],[1130,280,230,40],[1430,280,370,40],[155,220,85,15],[380,205,85,15],[650,215,90,15],[920,205,85,15],[1210,215,85,15],[1510,210,90,15]];
const coins=[[190,190],[340,250],[420,175],[600,250],[690,185],[870,250],[960,175],[1170,250],[1250,185],[1550,180],[1690,250]];
let p,got,won,keys={},jumpBuffer=0,coyote=0,last=0,acc=0,finishUntil=0;
const held=new Map();
function clearInput(){keys={};held.clear();jumpBuffer=0;}
function spawn(){p={x:35,y:252,vx:0,vy:0,ground:true};coyote=6;clearInput();}
function reset(){spawn();got=new Set();won=false;acc=0;finishUntil=0;}
reset();
function active(){return gameVisible('parkour');}
const map={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump'};
window.addEventListener('keydown',e=>{if(!active()||!keyboardGame('parkour')||!map[e.code]||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;e.preventDefault();if(map[e.code]==='jump'){if(!e.repeat)jumpBuffer=8;}else keys[e.code]=true;});
window.addEventListener('keyup',e=>{delete keys[e.code];});
window.addEventListener('blur',clearInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInput();acc=0;}});
for(const [id,key] of [['pkLeft','left'],['pkRight','right'],['pkJump','jump']]){const b=document.getElementById(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(!active())return;b.setPointerCapture(e.pointerId);if(key==='jump')jumpBuffer=8;else held.set(e.pointerId,key);});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>held.delete(e.pointerId));b.addEventListener('contextmenu',e=>e.preventDefault());}
document.getElementById('pkRestart').onclick=reset;
function step(){if(won)return;const old=p.y+28;const left=keys.ArrowLeft||keys.KeyA||[...held.values()].includes('left'),right=keys.ArrowRight||keys.KeyD||[...held.values()].includes('right');p.vx=(Number(!!right)-Number(!!left))*4.3;
if(p.ground)coyote=6;else coyote=Math.max(0,coyote-1);
if(jumpBuffer>0&&coyote>0){p.vy=-11.5;p.ground=false;coyote=0;jumpBuffer=0;}else jumpBuffer=Math.max(0,jumpBuffer-1);
p.x=Math.max(0,Math.min(1775,p.x+p.vx));p.vy=Math.min(15,p.vy+.48);p.y+=p.vy;p.ground=false;
if(p.vy>=0){let landing=Infinity;for(const [x,y,w,h] of platforms){if(old<=y+.1&&p.y+28>=y&&p.x+22>x&&p.x<x+w)landing=Math.min(landing,y);}if(landing!==Infinity){p.y=landing-28;p.vy=0;p.ground=true;}}
if(p.y>350){reset();return;}
coins.forEach(([x,y],i)=>{if(!got.has(i)&&Math.hypot(p.x+11-x,p.y+14-y)<25){got.add(i);awardPoints(5);}});
if(p.x>1730&&p.ground){awardPoints(50);reset();finishUntil=performance.now()+2500;}}
function draw(){const cam=Math.max(0,Math.min(1160,p.x-220));ctx.fillStyle='#a6d9ff';ctx.fillRect(0,0,640,320);ctx.fillStyle='#fff9';for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(i*260-cam*.25,55+(i%2)*30,45,15,0,0,Math.PI*2);ctx.fill();}ctx.save();ctx.translate(-cam,0);for(const [x,y,w,h] of platforms){ctx.fillStyle='#a46c49';ctx.fillRect(x,y,w,h);ctx.fillStyle='#43a65d';ctx.fillRect(x,y,w,7);}coins.forEach(([x,y],i)=>{if(got.has(i))return;ctx.fillStyle='#ffc72c';ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#b97c10';ctx.stroke();});ctx.fillStyle='#eee';ctx.fillRect(1750,160,4,120);ctx.fillStyle='#ed5353';ctx.fillRect(1754,160,35,22);ctx.fillStyle='#2856a5';ctx.fillRect(p.x,p.y+10,22,18);ctx.fillStyle='#ffcb9c';ctx.fillRect(p.x+3,p.y,16,12);ctx.fillStyle='#7c4cba';ctx.fillRect(p.x,p.y,22,5);ctx.restore();const lang=document.documentElement.lang;status.textContent=(performance.now()<finishUntil?(lang==='en'?'Finish! +50 points · ':lang==='uk'?'Фініш! +50 балів · ':'Финиш! +50 баллов · '):'')+'🪙 '+got.size+'/'+coins.length;}
function frame(t){const dt=Math.min(50,t-last||16);last=t;if(active()){acc+=dt;while(acc>=1000/60){acc-=1000/60;step();}draw();}else{clearInput();acc=0;}requestAnimationFrame(frame);}requestAnimationFrame(frame);
})();
