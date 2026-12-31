(() => {
'use strict'
const mail = 'maofeiyu066@gmail.com'
const projects = [
 {dir:'Chen_Shading',title:'Chen Qianyu',film:'assets/Chen_Qianyu_Reel_25s.mp4'},
 {dir:'Grass_Land',title:'Grass Land',film:'assets/Grass_Land_Reel_27s.mp4'},
 {dir:'Shield_Case',title:'Energy Shield',film:'assets/controller.mp4'},
 {dir:'Materials',title:'Materials &amp; Shaders',film:'Materials_Reel_26s.mp4'},
 {dir:'UE_Tools',title:'UE Tools',film:'UE_Tools_30s.mp4'},
 {dir:'Environment_Art',title:'The Floating Island',film:'Floating_Island_20s.mp4'},
 {dir:'Human_Error',title:'Human Error',film:'assets/station.mp4'}
]
const hairTest = {dir:'Chen_Shading',title:'Hair highlights in motion',film:'assets/Hair_Axes_8s.mp4'}
const current=document.body.dataset.work, home=current==='home', base=home?'':'../'
const here=home?'':'../index.html'
const one=s=>document.querySelector(s)
const url=p=>base+p.dir+'/index.html'
const arrow='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M4.8 4H16v11.2"/></svg>'
const chevron='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>'
const name='William Mao'
const mark='<img width="34" height="27" src="'+base+'mark.svg" alt="">'
const toolDetail=['Art_Tools','Box_Arranger'].includes(current)
const currentIndex=projects.findIndex(p=>p.dir===(toolDetail?'UE_Tools':current))
const menu=projects.map((p,i)=>'<a href="'+url(p)+'" '+(i===currentIndex?'aria-current="page"':'')+'><small>0'+(i+1)+'</small>'+p.title+arrow+'</a>').join('')
const header = `
<div class="wm-bar" id="start">
 <div class="wm-inner">
 <a class="wm-logo" aria-label="William Mao — Portfolio home" href="${here}#start">${mark}<strong>${name}</strong><span>Rendering Technical Artist</span></a>
 ${home?'<div class="availability"><span>RPI · Class of 2028</span><strong>Seeking a Summer 2027 internship</strong></div>':''}
 <button type="button" class="wm-toggle" aria-expanded="false" aria-label="Toggle navigation" aria-controls="wm-links"><svg viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button>
 <div class="wm-links" aria-label="Portfolio" role="navigation" id="wm-links">
  <a href="${here}#start" class="wm-home" ${home?'aria-current="page"':''}>Home</a>
  <div class="wm-picker"><button type="button" aria-expanded="false" aria-controls="wm-choices" class="wm-projects ${home?'':'is-current'}">Projects ${chevron}</button>
   <div id="wm-choices" hidden><a href="${here}#work">Selected work ${arrow}</a>${menu}</div>
  </div>
  <a href="${here}#about" class="wm-about">About</a>
  <a class="wm-resume" href="${base}William-Mao-Resume.pdf" target="_blank" rel="noopener" aria-label="Resume (PDF)">Resume</a>
  <a href="mailto:${mail}" class="wm-contact">Contact ${arrow}</a>
 </div>
 </div>
</div>`
const skip=one('.skip')
if(skip)skip.insertAdjacentHTML('afterend',header)
else document.body.insertAdjacentHTML('afterbegin',header)
const picker=one('.wm-projects'), choices=one('#wm-choices'), toggle=one('.wm-toggle'), links=one('.wm-links')
function expand(yes){picker.setAttribute('aria-expanded',yes);choices.hidden=!yes}
function mobile(yes){toggle.setAttribute('aria-expanded',yes);links.classList.toggle('wm-open',yes);if(!yes)expand(false)}
picker.onclick=()=>expand(choices.hidden)
toggle.onclick=()=>mobile(!links.classList.contains('wm-open'))
document.addEventListener('click',e=>{
 if(!e.target.closest('.wm-picker'))expand(false)
 if(!e.target.closest('.wm-bar')||e.target.closest('a'))mobile(false)
})
window.matchMedia('(max-width:720px)').addEventListener('change',()=>mobile(false))
one('.wm-bar').addEventListener('focusout',e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))mobile(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){
 if(!choices.hidden){expand(false);picker.focus()}
 else if(links.classList.contains('wm-open')){mobile(false);toggle.focus()}
}})
const next=current==="Art_Tools"?{dir:"Box_Arranger",title:"Box Stacker"}:projects[(currentIndex+1)%projects.length]
document.body.insertAdjacentHTML('beforeend',`
 <div class="wm-end">
 ${home?'':'<div class="wm-other wm-inner"><a href="../index.html#work">← &nbsp; Selected work</a><a href="'+url(next)+'"><span>Next project</span><b>'+next.title+'</b>'+arrow+'</a></div>'}
 <div class="wm-inner wm-bottom"><a href="${here}#start">${mark}${name}</a>${home?"":`<a href="mailto:${mail}">${mail}</a>`}<a href="#start" aria-label="Back to top">Back to top ↑</a></div>
 </div>`)
if(!home && current!=='UE_Tools')return
document.body.insertAdjacentHTML('beforeend',`
<dialog class="cinema" aria-labelledby="now">
  <div class="film-head"><strong id="now" aria-live="polite"></strong><button type="button" class="close-film" aria-label="Close video">Close &nbsp; ×</button></div>
  <section class="guide" hidden aria-label="Hair comparison">
    <p id="cue">Watch the bright streak above Chen’s eye as she lifts her head.</p>
    <div class="sides"><span>Left · World space</span><span>Right · Head space</span></div>
  </section>
  <video preload="none" controls playsinline muted aria-labelledby="now"></video>
  <section class="stills" hidden aria-label="Highlight close-up">
    <div class="still-choices" role="group" aria-label="Highlight reference frame">
      <button type="button" data-axis="world" aria-pressed="false">World space</button>
      <button type="button" data-axis="local" aria-pressed="true">Head space</button>
    </div>
    <div class="still-images"></div>
    <p class="explanation" aria-live="polite"></p>
  </section>
  <div class="film-links"><button type="button" class="switch-view" hidden>View close-up</button><a class="film-case">View case study →</a><a class="film-file" target="_blank" rel="noopener">Open MP4 ↗</a></div>
</dialog>`)
const dialog=one('.cinema'),v=one('.cinema video'),guide=one('.guide'),stills=one('.stills')
const switchView=one('.switch-view'), axisButtons=[...stills.querySelectorAll('button')]
let wasPlaying=false
function showAxis(axis){
 for(const button of axisButtons){
  const selected=button.dataset.axis===axis
  button.setAttribute('aria-pressed',selected)
  one('#still-'+button.dataset.axis).hidden=!selected
 }
 one('.explanation').textContent=axis==='local'
   ? 'The bright streak follows the turn of the fringe.'
   : 'The streak fades above the open eye.'
}
function loadStills(){
 if(one('#still-world'))return
 for(const button of axisButtons){
  const axis=button.dataset.axis
  const img=new Image(528,440)
  img.id='still-'+axis
  img.alt=button.textContent+' highlight on Chen’s fringe in the same pose'
  img.src=base+'Chen_Shading/assets/skill-'+axis+'-final.png'
  one('.still-images').append(img)
  button.onclick=()=>showAxis(axis)
 }
}
switchView.onclick=()=>{
 const closeUp=stills.hidden
 if(closeUp){
  wasPlaying=!v.paused||v.hasAttribute('aria-busy')
  ChapterVideo.cancel(v)
  one('#now').textContent=hairTest.title
  loadStills()
  showAxis('local')
 }
 v.hidden=guide.hidden=closeUp
 stills.hidden=!closeUp
 switchView.textContent=closeUp?'Back to video':'View close-up'
 dialog.scrollTop=0
 if(closeUp)axisButtons[1].focus({preventScroll:true})
 else if(wasPlaying)v.play().catch(()=>{})
}
for(const btn of document.querySelectorAll('[data-watch]')){
 btn.setAttribute('aria-haspopup','dialog')
 btn.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const p=btn.dataset.watch==='hair'?hairTest:projects[Number(btn.dataset.watch)]
  const file=new URL(base+p.dir+'/'+p.film,document.baseURI).href
  const hair=p===hairTest
  guide.hidden=switchView.hidden=!hair
  one('.film-file').hidden=hair
  if(hair)v.setAttribute('aria-describedby','cue')
  else v.removeAttribute('aria-describedby')
  switchView.textContent='View close-up'
  stills.hidden=true
  v.hidden=false
  one('#now').innerHTML=p.title+' · Loading…'
  v.onplaying=()=>{one('#now').innerHTML=p.title}
  one('.film-file').href=file
  one('.film-case').href=url(p)+(hair?'#hair':'')
  one('.film-case').hidden=!home
  dialog.showModal()
  ChapterVideo.go(v,0,true,file)
 }
}
one('.close-film').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
v.addEventListener('chaptererror',()=>{
 one('#now').textContent='Press play or open the MP4.'
 one('.film-file').hidden=false
})
dialog.onclose=()=>{v.onplaying=null;ChapterVideo.cancel(v);v.removeAttribute('src');v.load()}
})()
