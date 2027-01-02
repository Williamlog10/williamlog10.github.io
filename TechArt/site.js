(() => {
'use strict'
const mail = 'maofeiyu066@gmail.com'
const projects = [
 {dir:'Rigging_Mocap',title:'Rigging &amp; Mocap'},
 {dir:'UE_Tools',title:'UE Tools'},
 {dir:'Human_Error',title:'Human Error'},
 {dir:'Grass_Land',title:'Grass Land'}
]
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
 <a class="wm-logo" aria-label="William Mao — Portfolio home" href="${here}#start">${mark}<strong>${name}</strong><span>Technical Artist</span></a>
 ${home?'<div class="availability"><span>RPI · Class of 2028</span><strong>Seeking a Summer 2027 internship</strong></div>':''}
 <button type="button" class="wm-toggle" aria-expanded="false" aria-label="Toggle navigation" aria-controls="wm-links"><svg viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button>
 <div class="wm-links" aria-label="Portfolio" role="navigation" id="wm-links">
  <a href="${here}#start" class="wm-home" ${home?'aria-current="page"':''}>Home</a>
  <div class="wm-picker"><button type="button" aria-expanded="false" aria-controls="wm-choices" class="wm-projects ${home?'':'is-current'}">Projects ${chevron}</button>
   <div id="wm-choices" hidden><a href="${here}#work">Selected work ${arrow}</a>${menu}</div>
  </div>
  <a href="${here}#about" class="wm-about">About</a>
  <a class="wm-resume" href="${base}William-Mao-TechArt.pdf" target="_blank" rel="noopener" aria-label="Resume (PDF)">Resume</a>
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
})()
