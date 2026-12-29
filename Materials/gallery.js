const qs=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reel=qs('#reel'),cover=qs('.poster')
for(const video of all('video'))video.addEventListener('play',()=>{for(const v of all('video'))if(v!==video)v.pause()})
const play=(v,t)=>ChapterVideo.go(v,t)
cover.onclick=()=>{cover.hidden=true;play(reel,0)}
reel.onplay=()=>cover.hidden=true
reel.onended=()=>cover.hidden=false
const buttons=all('[data-start]')
for(const b of buttons)b.onclick=()=>{cover.hidden=true;play(reel,+b.dataset.start);reel.scrollIntoView({block:'center'})}
reel.ontimeupdate=()=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',reel.currentTime>=+b.dataset.start&&(!buttons[i+1]||reel.currentTime<+buttons[i+1].dataset.start)))
function group(selector,cb){const a=all(selector);for(const b of a)b.onclick=()=>{a.forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b)}}
group('[data-view]',b=>{const img=qs('[data-target]');img.src='assets/'+b.dataset.view+'.jpg';img.alt=b.textContent})
qs('#magnify').onclick=function(){const z=qs('.frame').classList.toggle('zoom');this.setAttribute('aria-pressed',z);this.textContent=z?'Full view':'2× detail'}
