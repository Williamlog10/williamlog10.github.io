const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const info={
 rgb:['Packed RGB','Three signals in one texture','Red keeps the gaps dark. Green sets the order in which cells light up. Blue makes the glow spread from each center to its rim.'],
 r:['R  /  Edge distance','Keep the gaps dark','A narrow gradient rises from black at the seams to white inside each cell. Two thresholds isolate the bright rim and cut away the gaps.'],
 g:['G  /  Cell order','Light the cells in sequence','Flood Fill assigns a single random value to each cell. Darker cells start earlier. A black cell can be valid, so the red channel still defines the gaps.'],
 b:['B  /  Radial fill','Sweep from center to rim','Each cell has a dark center and a bright edge. As the charge rises, the threshold reaches the center first and the perimeter last.'],
 cracks:['Separate grayscale map','Keep fine cracks local','This map holds the fine lines inside each cell. Unreal varies their orientation and brightness, then adds longer cracks from the hit point.']
}
all('[data-map]').forEach(btn=>btn.onclick=()=>{
 const k=btn.dataset.map, [label,name,use]=info[k]
 all('[data-map]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('#map').src=$('#fullMap').href='assets/'+k+'.png'
 $('#map').alt=$('#mapLabel').textContent=label
 $('#mapName').textContent=name
 $('#mapUse').textContent=use
})
const v=$('#player'),d=$('#designer'),buttons=all('[data-f]')
const num=x=>x.toFixed(3)
function display(time){
 const n=Math.max(0,Math.min(254,Math.floor(time*30+0.0001)))
 const [mode,phase,restore,u,w]=trace[n]
 const active=n<15||n>=246||(n>38&&n<58)||(n>105&&n<123)?-1:n<58?0:n<123?1:n<209?2:3
 $('#state').textContent=active<0?'Ready':n>=204&&n<209?'Broken':['Light hit','Heavy hit','Break','Restore'][active]
 $('#frame').textContent='Frame '+String(n).padStart(3,'0')
 $('#uv').textContent=mode<0?'UV —':'UV '+num(u)+' / '+num(w)
 $('#phase').textContent=mode<0?'Phase —':n>=209?'Restore '+num(restore):'Phase '+num(phase)
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
}
function listen(_,meta){display(meta.mediaTime);v.requestVideoFrameCallback(listen)}
if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(listen)
else v.ontimeupdate=()=>display(v.currentTime)
v.onseeked=()=>display(v.currentTime)
v.onended=()=>display(v.duration)
const slow=$('#close')
v.onplay=()=>{slow.pause();d.pause()}
d.onplay=()=>{slow.pause();v.pause()}
slow.onplay=()=>{v.pause();d.pause()}
$('.closeup').ontoggle=()=>{if(!$('.closeup').open)slow.pause()}
function playFrom(n){ChapterVideo.go(v,n/30)}
buttons.forEach(b=>b.onclick=()=>playFrom(+b.dataset.f))
$('#watch').onclick=e=>{e.preventDefault();$('.monitor').scrollIntoView({behavior:'instant',block:'center'});v.focus({preventScroll:true});playFrom(0)}

const scrub=$('#scrub'),toggle=$('#toggle')
d.controls=false
$('.transport').hidden=false
function toggleClip(){if(d.paused){ChapterVideo.go(d,d.ended||d.currentTime>=4.96?0:d.currentTime)}else d.pause()}
toggle.onclick=d.onclick=toggleClip
d.style.cursor='pointer'
scrub.oninput=()=>{ChapterVideo.go(d,Number(scrub.value)/30,false)}
function dsStatus(){
 toggle.textContent=d.ended?'↻ Replay':d.paused?'▶ Play':'Ⅱ Pause'
 scrub.value=Math.min(149,Math.round(d.currentTime*30))
 $('#time').textContent=d.currentTime.toFixed(1)+' s'
}
for(let e of ['play','pause','ended','timeupdate','seeked'])d.addEventListener(e,dsStatus)

const widthMovie=$('#widthVideo'),widthPlay=$('#widthPlay'),seek=$('#widthSeek')
for(const movie of [d,v,slow,widthMovie])movie.addEventListener('play',()=>{for(const alt of [d,v,slow,widthMovie])if(alt!==movie)alt.pause()})
widthMovie.controls=false
$('#widthBar').hidden=false
widthMovie.style.cursor='pointer'
widthPlay.onclick=widthMovie.onclick=()=>{
 if(!widthMovie.paused)return widthMovie.pause()
 ChapterVideo.go(widthMovie,widthMovie.ended||widthMovie.currentTime>4.96?0:widthMovie.currentTime)
}
function seekTo(n){
 ChapterVideo.go(widthMovie,(Number(n)+.1)/30,false)
}
seek.oninput=()=>seekTo(seek.value)
for(const b of all('[data-width]'))b.onclick=()=>seekTo(b.dataset.width)
function widthUI(){
 const n=Math.min(149,Math.floor(widthMovie.currentTime*30+.0001))
 widthPlay.textContent=widthMovie.ended?'↻ Replay':widthMovie.paused?'▶ Play':'Ⅱ Pause'
 seek.value=n
 $('#widthTime').textContent=widthMovie.currentTime.toFixed(1)+' s'
 all('[data-width]').forEach((b,i)=>b.setAttribute('aria-pressed',[n<=20,n>=50&&n<=78,n>=116][i]))
}
for(const e of ['play','pause','timeupdate','seeked','ended'])widthMovie.addEventListener(e,widthUI)

