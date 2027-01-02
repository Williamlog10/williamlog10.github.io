'use strict';
const $ = (s,p=document) => p.querySelector(s);
const $$ = (s,p=document) => [...p.querySelectorAll(s)];
const setActive = b => $$('button',b.parentElement).forEach(x=>x.setAttribute('aria-pressed',x===b));
for (const button of $$('button[data-layer]')) button.onclick=()=>{
  button.closest('.inspector').dataset.layer=button.dataset.layer;
  setActive(button);
};
const detailsText={
 torso:['Arm controls','The rings rotate the shoulder and elbow in FK. In IK, I move the box at the wrist and use the elbow pole vector to set the bend.'],
 full:['Knees and torso','Each knee has its own pole vector. The rings around the torso let me turn the chest without turning the hips.'],
 hand:['Finger controls','The hand has 15 controls, three per finger including the thumb. I can curl each fingertip separately and leave a little space between the fingers as the hand comes up.']
};
for(const button of $$('button[data-view]')) button.onclick=()=>{
 const view=button.dataset.view;
 $('.inspector').dataset.view=view;
 setActive(button);
 $('#detail-title').textContent=detailsText[view][0];
 $('#detail-copy').textContent=detailsText[view][1];
};
const scrub=$('#scrub'),run=$('#run'),movie=$('#movie'),seek=$('#seek'),watch=$('#watch');
const canvases=$$('.pair canvas');
const players=$$('video');
let targetStage=1,angle=-56,frame=33,animation=0,startTime=0;
function draw(){
 const theta=angle*Math.PI/180;
 canvases.forEach((canvas,i)=>{
  const {width:w,height:h}=canvas.getBoundingClientRect();
  if(w<1||h<1)return;
  const dpr=Math.min(window.devicePixelRatio||1,2.5);
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  const ctx=canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  const track=motionTracks[i?targetStage:0],xy=track.frames[frame-2];
  $$('.distance')[i].textContent=track.distance[frame-2].toFixed(1)+' cm';
  const s=Math.min(h/(w<430?2220:2390),w/1810);
  const floor=h*.885;
  const color=i?'#ffdc46':'#68e7f7';
  const project=([x,y,z])=>{
   const depth=z*Math.cos(theta)+x*Math.sin(theta);
   return [w/2+(x*Math.cos(theta)-z*Math.sin(theta))*s,floor+(-y+depth*.142)*s/Math.hypot(1,.142),depth];
  };
  function line(p,q,t,c){
   ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.strokeStyle=c;ctx.lineWidth=t;ctx.stroke()
  }
  for(let j=-9;j<=9;j++){
   const g=j*250,ink=j===0?'#c8dfed44':'#c8dfed17';
   line(project([g,0,-2050]),project([g,0,2050]),.85,ink);
   line(project([-2050,0,g]),project([2050,0,g]),.85,ink)
  }
  const pts=xy.map(project);
  const size=Math.max(1.3,Math.min(3.1,w/155));
  ctx.lineCap='round';
  for(const [a,b] of track.edges){
   let A=pts[a],B=pts[b];
   const d=(A[2]+B[2])/2;
   line(A,B,size*2.7,'#08172590');
   line(A,B,size*1.45,d< -60?color+'a8':color);
  }
  pts.forEach(([x,y,z])=>{
   ctx.beginPath();ctx.arc(x,y,size*1.35,0,2*Math.PI);
   ctx.fillStyle='#14202a';ctx.fill();ctx.strokeStyle=z< -60?color+'c0':color;
   ctx.lineWidth=size*.65;ctx.stroke()
  })
  const [wrist,knee]=track.joints;
  const wr=pts[wrist],kn=pts[knee];
  line(wr,kn,2.5,'#080d12');ctx.setLineDash([4,3]);
  line(wr,kn,1.6,'#ff967a');ctx.setLineDash([]);
  for(const pt of [wr,kn]){
   ctx.beginPath();ctx.arc(pt[0],pt[1],size*1.75,0,Math.PI*2);
   ctx.fillStyle='#ff8873';ctx.strokeStyle='#111925';ctx.lineWidth=1.3;ctx.fill();ctx.stroke()
  }
 });
 scrub.value=frame;
 $('#counter').value=String(frame).padStart(3,'0')+' / 216';
 $('#prev').disabled=frame<=2;$('#next').disabled=frame>=216;
 $$('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.frame===frame))
}
function state(b,on,what){
 b.classList.toggle('playing',on);
 b.setAttribute('aria-label',(on?'Pause ':'Play ')+what)
}
function stop(){
 cancelAnimationFrame(animation);animation=0;state(run,false,'motion')
}
function jump(n){stop();frame=Math.max(2,Math.min(216,n));draw()}
function tick(t){
 const n=2+Math.floor((t-startTime)*.024);
 if(n>216){jump(216);return}
 if(frame!==n){frame=Math.max(2,n);draw()}
 animation=requestAnimationFrame(tick)
}
run.onclick=()=>{
 if(animation){stop();return}
 players.forEach(p=>p.pause());
 if(frame===216)frame=2;
 startTime=performance.now()-(frame-2)*1000/24;
 state(run,true,'motion');draw();animation=requestAnimationFrame(tick)
};
scrub.oninput=()=>jump(+scrub.value);
$('#prev').onclick=()=>jump(frame-1);
$('#next').onclick=()=>jump(frame+1);
for(const b of $$('[data-frame]'))b.onclick=()=>jump(+b.dataset.frame);
for(const b of $$('[data-angle]'))b.onclick=()=>{angle=+b.dataset.angle;setActive(b);draw()};
const resize=new ResizeObserver(draw);canvases.forEach(c=>resize.observe(c));draw();
function selectFilm(b){$('.filmview').dataset.film=b.dataset.film;setActive(b)}
for(const b of $$('button[data-film]'))b.onclick=()=>selectFilm(b);
if(matchMedia('(max-width:720px)').matches)selectFilm($('button[data-film="lab"]'));
movie.controls=false;
function playFilm(){
 movie.play().catch(e=>{if(e.name!=='AbortError'){movie.controls=true;$('.moviebar').hidden=true;selectFilm($('button[data-film="both"]'))}})
}
const toggleFilm=()=>movie.paused?playFilm():movie.pause();
watch.onclick=toggleFilm;movie.onclick=toggleFilm;
function time(t){return '0:'+String(Math.floor(t)).padStart(2,'0')}
function update(){
 seek.value=movie.currentTime;
 $('#clock').value=time(movie.currentTime)+' / '+time(movie.duration||20)
}
movie.ontimeupdate=update;
movie.onloadedmetadata=()=>{seek.max=movie.duration;update()};
seek.oninput=()=>{movie.currentTime=+seek.value;update()};
movie.onplay=()=>state(watch,true,'film');
movie.onpause=()=>state(watch,false,'film');
const visibility=new IntersectionObserver(entries=>{
 for(const entry of entries)if(!entry.isIntersecting){
  if(entry.target.tagName==='VIDEO')entry.target.pause();else stop()
 }
});
visibility.observe($('.viewer'));
players.forEach(video=>{
 visibility.observe(video);
 video.addEventListener('play',()=>{stop();players.forEach(p=>{if(p!==video)p.pause()})})
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();players.forEach(p=>p.pause())}});
$('.play').onclick=e=>{
 e.preventDefault();
 history.replaceState(null,'','#film');
 $('#film').scrollIntoView({behavior:'instant',block:'start'});
 movie.currentTime=0;playFilm()
};


const demo=$('#demo');
const tests=$$('.tests button');
function testPointer(){
 const k=Math.min(3,Math.floor(demo.currentTime/3));
 setActive(tests[k])
}
for (const b of tests)b.onclick=()=>{
 demo.currentTime=Number(b.dataset.t);
 setActive(b);
 demo.play().catch(()=>{demo.controls=true});
 if(matchMedia('(max-width:850px)').matches)demo.scrollIntoView({block:'center',behavior:'instant'});
};
demo.addEventListener('timeupdate',testPointer);
demo.addEventListener('seeked',testPointer);
for (const b of $$('[data-stage]')) b.onclick=()=>{
 targetStage=+b.dataset.stage;
 $('#target-name').textContent=b.textContent;
 canvases[1].setAttribute('aria-label','Character skeleton after '+b.textContent);
 setActive(b);draw()
};
for(const a of $$('.pose,.review'))a.onclick=()=>{
 $('button[data-stage="2"]').click();
 $('button[data-angle="-56"]').click();
 jump(Number(a.dataset.pose || 33))
};
for(const b of $$('[data-cam]'))b.onclick=()=>{
 setActive(b);
 const views=$$('.proof img');
 ['solve','pose'].forEach((name,i)=>{views[i].src='assets/'+name+b.dataset.cam+'.webp'})
};
const viewNodes=[
 [113,30,'FBX Animation','The skeleton on the left comes straight from the mocap FBX, before any edits in Houdini.'],
 [307,30,'FBX Character','I sent the character skeleton to Rig Match Pose and kept the original mesh and bind pose for Bone Deform.'],
 [113,94,'Stabilize Joint','I ran the captured joints and motion clip through Stabilize Joint before matching poses. The player still shows the raw capture on the left.'],
 [210,94+64,'Rig Match Pose','I matched the poses without changing bone lengths. The character’s right forearm is about 51% longer than the one on the mocap skeleton.'],
 [210,204,'Map Points','The joint names differ between the two rigs. For the right wrist, I mapped RightHand on the mocap skeleton to RIGHT_WRIST on the character.'],
 [210,249,'Full Body IK','Full Body IK fits the character to the mapped targets. At frame 33, that puts the right wrist just 2.9 cm from the knee joint.'],
 [210,294,'Rig Pose','I added a −8.8° offset to the Y rotation of RIGHT_ELBOW. At frame 33, the wrist moves up and forward while the elbow stays put.'],
 [210,354,'Bone Deform','Bone Deform uses the original bind pose to deform the mesh. For the comparison at frame 33, I ran it once with Rig Pose and once with the IK output alone.']
];
const chart=$('.flow'),links=$('.links');
const byName=new Map(shotNodes.map((n,i)=>[n.name,i]));
for(const [i,node] of shotNodes.entries()){
 const [x,y,title,copy]=viewNodes[i];
 const b=document.createElement('button');
 b.textContent=title;b.style.left=x/420*100+'%';b.style.top=y/388*100+'%';
 b.title=node.name;
 for(const parent of node.inputs){
  const j=byName.get(parent);
  const [a,h]=viewNodes[j];
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const mid=(h+y)*.5;
  path.setAttribute('d',i===7&&j===1?'M307 30 V65 Q307 71 313 71 H372 Q379 71 379 78 V315 Q379 324 370 324 H227 Q210 324 210 339 V354':
   j===1&&i===3?'M307 30 V115 Q307 126 297 126 H220 Q210 126 210 136 V158':
   'M'+a+' '+h+' C'+a+' '+mid+' '+x+' '+mid+' '+x+' '+y);
  path.dataset.inlet=i;links.append(path)
 }
 b.onclick=()=>{
  setActive(b);$('#nodename').textContent=node.name;$('#nodeinfo').textContent=copy;
  $$('path',links).forEach(p=>p.classList.toggle('live',+p.dataset.inlet===i));
 };
 chart.append(b)
}
$$('button',chart)[4].click();
