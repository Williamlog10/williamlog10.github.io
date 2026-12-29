const el=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const names=['CPU direct','CPU indirect','GPU indirect'];
const main=el('#finding').textContent;
const three=n=>n.toFixed(3);
function choose(btn){for(const b of btn.parentNode.children)b.setAttribute('aria-pressed',String(b===btn))}
function display(key){
 el('#call-title').textContent=key==='dense'?'From about 2,637 calls to two':'From 65 calls to two';
 const rows=['lod','cpu-indirect','gpu-lod'].map(m=>measurements[key+'-'+m]);
 const max=key==='dense'?1.3:.4;
 el('#bars').innerHTML=rows.map((r,i)=>'<div class="row"><span>'+names[i]+'</span><div><i style="width:'+100*r.frame_ms_median/max+'%"></i></div><b>'+three(r.frame_ms_median)+' ms</b></div>').join('');
 el('#metrics tbody').innerHTML=rows.map((r,i)=>'<tr><td>'+names[i]+'</td><td>'+r.api_draw_calls_median.toLocaleString('en-US')+'</td><td>'+three(r.draw_cpu_ms_median)+'</td><td>'+three(r.gpu_render_ms_median)+'</td><td>'+three(r.frame_ms_p95)+'</td></tr>').join('');
 const s=rows[0];
 el('#scene-label').textContent=Number(s.nonempty_chunks).toLocaleString('en-US')+' chunks  /  '+s.instances.toLocaleString('en-US')+' instances  /  '+s.submitted_instances_median.toLocaleString('en-US')+' submitted at the median';
 el('#finding').textContent=key==='dense'?main:'In the smaller scene, 65 calls fell to two. CPU batching saved about 0.010 ms per frame. With fewer chunks, the advantage seen in the dense test nearly disappeared.';
 el('.smallcase').hidden=key!=='dense';
}
function scene(b){choose(b);display(b.dataset.case)}
all('#scenes button').forEach(b=>b.onclick=()=>scene(b));display('dense');
window.addEventListener('beforeprint',()=>{window.oldTab=el('#scenes [aria-pressed=true]');scene(el('#scenes button'))});
window.addEventListener('afterprint',()=>{if(window.oldTab)scene(window.oldTab)});
const labels=['Full · 2,048 px','Full · 1,024 px','Terrain only','Shadows off'];
const ids=['full','shadow1024','terrain-shadow','no-shadows'];
el('#shadow-table').innerHTML=ids.map((id,i)=>{const r=measurements['visual1920-'+id];return '<tr data-name="'+id+'"><td>'+labels[i]+'</td><td>'+three(r.gpu_shadow_ms_median)+'</td><td>'+three(r.gpu_render_ms_median)+'</td></tr>'}).join('');
const slider=el('#slide'),wipe=el('.wipe');
function move(){wipe.style.setProperty('--pos',slider.value+'%');slider.setAttribute('aria-valuetext',slider.value+'% '+el('#left').textContent+', '+(100-slider.value)+'% full shadows')}
slider.oninput=move;
function select(btn){
 choose(btn);const id=btn.dataset.shadow,r=measurements['visual1920-'+id];
 const img=el('#comparison');img.src='assets/visual1920-'+id+'.png';img.alt=labels[ids.indexOf(id)];
 el('#left').textContent=img.alt;
 el('#observation').textContent='Drag the divider to compare the same frame. The left setting took '+three(r.gpu_render_ms_median)+' ms of GPU render time, versus 0.647 ms on the right.';
 all('#shadow-table tr').forEach(t=>t.classList.toggle('selected',t.dataset.name===id));move()
}
all('#variants button').forEach(b=>b.onclick=()=>select(b));select(el('#variants button'));
el('#zoom').onclick=function(){const zoom=wipe.classList.toggle('zoom');this.textContent=zoom?'Show full frame':'Zoom in';this.setAttribute('aria-pressed',zoom)};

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

