(() => {
'use strict'
const mail = 'maofeiyu066@gmail.com'
const projects = [
 {dir:'Chen_Shading',result:'Head-relative highlights follow the fringe. Removing duplicate shading brings out the skirt folds.',title:'Chen Qianyu',headline:'Stylized Hair & Cloth Shading',category:'Character shading',group:'render',tools:'Unreal Engine 5.7 · HLSL',art:'assets/skill-local-final.png',thumb:'assets/portrait.jpg',film:'assets/Chen_Qianyu_Reel_25s.mp4',length:'0:25',copy:'Recreating Chen Qianyu’s hair highlights and fabric folds from Arknights: Endfield in Unreal Engine 5.7.'},
 {dir:'Grass_Land',result:'Median frame time fell from 1.229 to 0.525 ms with batched draws in the dense scene.',title:'Grass Land',category:'Rendering optimization',group:'render',tools:'OpenGL 4.3 · C++ · GLSL',art:'assets/r2-7.jpg',film:'assets/Grass_Land_Reel_27s.mp4',length:'0:27',copy:'Rendering 260,302 grass instances in OpenGL. See how batching, density LOD and shadows affect frame time.'},
 {dir:'Shield_Case',result:'A packed RGB mask controls the cells. A separate crack map adds fine fractures on impact.',title:'Energy Shield',category:'Procedural materials',group:'material',tools:'Substance 3D Designer · Unreal Engine',art:'assets/cover.png',thumb:'assets/action149.jpg',film:'assets/controller.mp4',length:'0:09',copy:'From a procedural honeycomb in Substance 3D Designer to a shield that ripples, fractures and recharges in Unreal.'},
 {dir:'Materials',result:'Normal maps create machined bevels and embossed lettering on two flat surfaces.',title:'Materials &amp; Shaders',category:'Shader studies',group:'material',tools:'Unreal Engine · Substance 3D Designer',art:'assets/scope.jpg',film:'Materials_Reel_26s.mp4',length:'0:26'},
 {dir:'UE_Tools',result:'Generate ridges, lakes and forests or fit carton stacks to a loading platform.',title:'UE Tools',category:'Artist tools',group:'tool',tools:'Auto Terrain · Box Stacker',art:'../Art_Tools/assets/overview.jpg',film:'UE_Tools_30s.mp4',length:'0:30'},
 {dir:'Environment_Art',result:'Follow a floating island from graybox to a finished scene with three color grades.',title:'Environment Art',category:'Environment art',group:'art',tools:'The Floating Island · Unreal Engine 5.6',art:'island-wide.jpg',film:'Floating_Island_20s.mp4',length:'0:20'},
 {dir:'Human_Error',result:'I modeled every 3D asset, laid out the UVs and created selected textures and the smoke effect for our inspection game.',title:'Human Error',category:'Team project',group:'team',tools:'Unity 6 · Maya · Perforce',art:'assets/office.jpg',film:'assets/station.mp4',length:'0:14'}
]
const current=document.body.dataset.work, home=current==='home', base=home?'':'../'
const here=home?'':'../index.html'
const one=s=>document.querySelector(s)
const url=p=>base+p.dir+'/index.html'
const arrow='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M4.8 4H16v11.2"/></svg>'
const play='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8Z" fill="currentColor"/></svg>'
const chevron='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>'
const name='William Mao'
const mark='<img width="34" height="27" src="'+base+'mark.svg" alt="">'
const toolDetail=['Art_Tools','Box_Arranger'].includes(current)
const currentIndex=projects.findIndex(p=>p.dir===(toolDetail?'UE_Tools':current))
const menu=projects.map((p,i)=>'<a href="'+url(p)+'" '+(i===currentIndex?'aria-current="page"':'')+'><small>0'+(i+1)+'</small>'+p.title+arrow+'</a>').join('')
document.body.insertAdjacentHTML('afterbegin',`
<div class="wm-bar" id="start">
 <div class="wm-inner">
 <a class="wm-logo" aria-label="William Mao — Portfolio home" href="${here}#start">${mark}<strong>${name}</strong><span>Rendering Technical Artist</span></a>
 <div class="wm-links" aria-label="Portfolio" role="navigation" id="wm-links">
  <a href="${here}#start" class="wm-home" ${home?'aria-current="page"':''}>Home</a>
  <div class="wm-picker"><button type="button" aria-expanded="false" aria-controls="wm-choices" class="wm-projects ${home?'':'is-current'}">Projects ${chevron}</button>
   <div id="wm-choices" hidden><a href="${here}#work">All projects ${arrow}</a>${menu}</div>
  </div>
  <a href="${here}#about" class="wm-about">About</a>
  <a class="wm-resume" href="${base}William-Mao-Resume.pdf" target="_blank" rel="noopener" aria-label="Resume (PDF)">Resume</a>
  <a href="mailto:${mail}" class="wm-contact">Contact ${arrow}</a>
 </div>
 <button type="button" class="wm-toggle" aria-expanded="false" aria-label="Toggle navigation" aria-controls="wm-links"><svg viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button>
 </div>
</div>`)
const picker=one('.wm-projects'), choices=one('#wm-choices'), toggle=one('.wm-toggle'), links=one('.wm-links')
function expand(yes){picker.setAttribute('aria-expanded',yes);choices.hidden=!yes}
function mobile(yes){toggle.setAttribute('aria-expanded',yes);links.classList.toggle('wm-open',yes);if(!yes)expand(false)}
picker.onclick=()=>expand(choices.hidden)
toggle.onclick=()=>mobile(!links.classList.contains('wm-open'))
document.addEventListener('click',e=>{
 if(!e.target.closest('.wm-picker'))expand(false)
 if(!e.target.closest('.wm-bar')||e.target.closest('a'))mobile(false)
})
one('.wm-bar').addEventListener('focusout',e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))mobile(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){
 if(!choices.hidden){expand(false);picker.focus()}
 else if(links.classList.contains('wm-open')){mobile(false);toggle.focus()}
}})
const next=current==="Art_Tools"?{dir:"Box_Arranger",title:"Box Stacker"}:projects[(currentIndex+1)%projects.length]
document.body.insertAdjacentHTML('beforeend',`
 <div class="wm-end">
 ${home?'':'<div class="wm-other wm-inner"><a href="../index.html#work">← &nbsp; All projects</a><a href="'+url(next)+'"><span>Next project</span><b>'+next.title+'</b>'+arrow+'</a></div>'}
 <div class="wm-inner wm-bottom"><a href="${here}#start">${mark}${name}</a><a href="mailto:${mail}">${mail}</a><a href="#start" aria-label="Back to top">Back to top ↑</a></div>
 </div>`)
if(home){
const grid=one('#work-grid')
grid.innerHTML=projects.map((p,i)=>`
<article class="tile" data-kind="${p.group}">
 <a href="${url(p)}"><div class="art"><img loading="lazy" alt="" src="${p.dir}/${p.art}">${p.group==='tool'?'<img loading="lazy" alt="" src="Box_Arranger/assets/cover.jpg">':''}</div>
 <div class="tile-caption"><div>${p.group==='team'?'<span class="kicker">Game Dev 2 · Spring 2026 · Team of 7</span>':''}<h3>${p.title}</h3><p class="result">${p.result}</p><p>${p.tools}</p></div>${arrow}</div></a>
 <button aria-label="Play ${p.title} video" data-watch="${i}">${play}${p.length}</button>
</article>`).join('')
const filters=[...document.querySelectorAll('.filters button')]
for(const btn of filters)btn.onclick=()=>{
 for (const b of filters)b.setAttribute('aria-pressed',b===btn)
 for (const tile of grid.children)tile.hidden=btn.dataset.group!=='all'&&tile.dataset.kind!==btn.dataset.group
}
const featured=projects.slice(0,3),thumbs=one('.thumbs'),feature=one('#feature')
thumbs.innerHTML=featured.map((p,i)=>`<button aria-pressed="${i===0}" aria-label="Show ${p.title}"><img alt="" src="${p.dir}/${p.thumb||p.art}"></button>`).join('')
let selected=0
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function show(index){
 selected=(index+featured.length)%featured.length
 const item=featured[selected]
 for(const [i,thumb] of [...thumbs.children].entries()){
  thumb.setAttribute('aria-pressed',i===selected)
  const pane=one('[data-scene="'+i+'"]'),img=pane.querySelector('img')
  if(i===selected&&img.dataset.src){img.src=img.dataset.src;delete img.dataset.src}
  pane.hidden=i!==selected
  if(!pane.hidden&&!motion.matches)pane.animate([{opacity:.5},{opacity:1}],{duration:300})
 }
 one('.count b').textContent='0'+(selected+1)
 one('.count i').style.setProperty('--progress',selected*100/3+'%')
 one('#feature h1').textContent=item.headline||item.title
 feature.dataset.slide=selected
 one('#feature .kicker span').textContent=item.category
 one('#feature p').textContent=item.copy
 one('#feature .explore').href=url(item)
 const cta=one('#feature .primary')
 cta.href=item.dir+'/'+item.film;cta.dataset.watch=selected
 cta.querySelector('span').textContent=item.length
 if(!motion.matches)feature.animate([{opacity:.2,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:250})
}
for (const [i,btn] of [...thumbs.children].entries())btn.onclick=()=>show(i)
one('.prev').onclick=()=>show(selected-1)
one('.next').onclick=()=>show(selected+1)
const carousel=one('.showcase')
carousel.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(selected+(e.key==='ArrowRight'?1:-1))}
})
let down
carousel.addEventListener('touchstart',e=>{down=e.touches[0]},{passive:true})
carousel.addEventListener('touchend',e=>{
 if(!down)return
 const dx=e.changedTouches[0].clientX-down.clientX,dy=e.changedTouches[0].clientY-down.clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8)show(selected+(dx<0?1:-1))
 down=null
},{passive:true})
}
if(!home && current!=='UE_Tools')return
document.body.insertAdjacentHTML('beforeend',`
<dialog class="cinema" aria-labelledby="now"><div><strong id="now"></strong><button aria-label="Close video">Close &nbsp; ×</button></div>
<video preload="none" controls playsinline muted></video><div><a class="film-case">View case study →</a><a class="film-file" target="_blank" rel="noopener">Open MP4 ↗</a></div></dialog>`)
const dialog=one('.cinema'),v=one('.cinema video')
for(const btn of document.querySelectorAll('[data-watch]'))btn.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 const p=projects[Number(btn.dataset.watch)]
 const file=new URL(base+p.dir+'/'+p.film,document.baseURI).href
 one('#now').innerHTML=p.title+' · Loading…'
 v.onplaying=()=>{one('#now').innerHTML=p.title}
 one('.film-file').href=file;one('.film-case').href=url(p);one('.film-case').hidden=!home
 dialog.showModal()
 ChapterVideo.go(v,0,true,file)
}
one('.cinema button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
v.addEventListener('chaptererror',()=>{one('#now').textContent='Press play or open the MP4.'})
dialog.onclose=()=>{v.onplaying=null;ChapterVideo.cancel(v);v.removeAttribute('src');v.load()}
})()

