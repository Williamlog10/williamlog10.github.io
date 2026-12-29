const one=s=>document.querySelector(s);
const views=['Level','Weapon','Equipment','Skill'];
const notes=['Look at the width of the fringe highlights and the hem below the apron.','Compare the narrow shadow on the thigh and the small catchlight in the near eye.','The sword is still darker in UE. The score excludes it so the difference is easy to miss.','The upper face kept more of its shading after the top light was reduced.'];
const hair=[['Weapon','0.708','0.975'],['Skill','0.720','0.979']];
const shot=(src,desc,caption)=>'<figure><img src="assets/'+src+'" alt="'+desc+'"><figcaption>'+caption+'</figcaption></figure>';
for(const [name,first,last] of hair){
 const id=name.toLowerCase();
 one('#hairsets').insertAdjacentHTML('beforeend','<div class="hairset" id="'+id+'">'+
 shot(id+'-target.jpg',name+' view in the original game',name+' / Game reference')+
 shot(id+'-world-final.png',name+' test using world axes','World axes <b>'+first+'</b>')+
 shot(id+'-local-final.png',name+' test using head axes','Head axes <b>'+last+'</b>')+'</div>');
}
const buttons=[...document.querySelectorAll('[data-pose]')];
function setPose(id){buttons.forEach(b=>{const on=b.dataset.pose===id;b.setAttribute('aria-pressed',on);one('#'+b.dataset.pose).classList.toggle('inactive',!on)})}
buttons.forEach(b=>b.onclick=()=>setPose(b.dataset.pose));setPose('weapon');
const range=one('.wipe input');
const updateRange=()=>{one('.wipe').style.setProperty('--position',range.value+'%');range.setAttribute('aria-valuetext',range.value+'% game, '+(100-range.value)+'% Unreal')};
range.oninput=updateRange;updateRange();
views.forEach((name,i)=>{
 const id=name.toLowerCase(), btn=document.createElement('button');
 btn.textContent=name;btn.onclick=()=>{
  for(const part of ['game','ue']){const node=one('#'+part);node.src='assets/'+id+'-'+part+'.jpg';node.alt=name+(part==='ue'?' in Unreal Engine':' game reference')}
  for(const b of one('#views').children)b.setAttribute('aria-pressed',b===btn);
  one('#look').textContent='Drag to compare. '+notes[i];
 };
 one('#views').append(btn);
 one('#allviews').insertAdjacentHTML('beforeend','<div><em>'+name+'</em><img src="assets/'+id+'-game.jpg" alt=""><img src="assets/'+id+'-ue.jpg" alt=""></div>');
});
one('#views button').click();

for (const choice of document.querySelectorAll('[data-ao]')) {
  choice.onclick = () => {
    const mode = choice.dataset.ao
    one('.clothgrid').classList.toggle('focused', mode !== 'both')
    for (const button of choice.parentElement.children) button.setAttribute('aria-pressed', button === choice)
    for (const figure of document.querySelectorAll('.clothgrid figure')) figure.hidden = mode !== 'both' && mode !== figure.dataset.state
  }
}

// Each link also works as a direct MP4 link without JavaScript.
const viewer = document.querySelector('.player')
const media = viewer.querySelector('video')
const openFile = viewer.querySelector('a')
const statusText = viewer.querySelector('.under span')
if (viewer.showModal) {
  for (const link of document.querySelectorAll('[data-clip]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
      event.preventDefault()
      viewer.querySelector('b').textContent = link.dataset.clip
      const start = Number(link.dataset.start || 0)
      statusText.textContent = start ? 'Loading chapter…' : link.dataset.info
      media.onplaying = () => { statusText.textContent = link.dataset.info }
      openFile.href = link.href
      media.setAttribute('aria-label', link.dataset.clip)
      viewer.showModal()
      ChapterVideo.go(media, start, true, link.href)
    })
  }
  viewer.querySelector('button').onclick = () => viewer.close()
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close()
  }
  media.addEventListener('chaptererror', () => {
    if (viewer.open) statusText.textContent = 'Press play or open the MP4.'
  })
  viewer.onclose = () => {
    ChapterVideo.cancel(media)
    media.removeAttribute('src')
    media.load()
  }
}


media.addEventListener('play', () => document.querySelector('.axis-motion video')?.pause())

const motionClip = one('.axis-motion video')
const motionButtons = [...document.querySelectorAll('[data-motion]')]
one('.motion-cues').hidden = false
for (const b of motionButtons) b.onclick = () => ChapterVideo.go(motionClip, Number(b.dataset.motion))
function markMotion() {
  const selected = motionClip.currentTime < 4 ? 0 : 1
  motionButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)))
}
for (const event of ['seeked', 'timeupdate']) motionClip.addEventListener(event, markMotion)
