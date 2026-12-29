const el=id=>document.getElementById(id)
const firCounts=[5628, 5513, 5547, 5521, 5573, 5569, 5445, 5519, 5628, 5774, 5745, 5762, 5752, 5877, 5610, 5754, 5700]
const grounds={"73": "2112121112221222221122222212221111222221212212121122121221221212", "19": "1211112212111112212111222212221112212222112221222222212112111112", "91": "1212111212212122122111212212111111222121211221122121112211122211"}
const layouts={"42": "0000000002203000000030000020000030000000000000000000000000000000", "48": "0000100000000000000000000002330011000000000000000000000000000000", "90": "0010000000000000222000001000000000000000100000210000000000000000"}
function setup(id,items,initial,show){
 const group=el(id)
 function select(i){
  Array.from(group.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  show(...items[i])
 }
 items.forEach(([label],i)=>{
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=()=>select(i)
  group.append(b)
 })
 select(initial)
 return select
}
let ground=73, layout=42
function drawGrid(){
 const tiles=grounds[ground],cells=layouts[layout],map=el('map')
 const description='Ground '+ground+' / Layout '+layout+' / '+cells.replaceAll('0','').length+' mountains'
 el('result').src='assets/top-'+ground+'-'+layout+'.jpg'
 el('result').alt=description+' from above'
 el('readout').textContent=description+' / '+firCounts[8+[73,19,91].indexOf(ground)*3+[42,48,90].indexOf(layout)].toLocaleString('en-US')+' firs'
 map.setAttribute('aria-label',description)
 map.replaceChildren()
 Array.from(tiles).forEach((n,i)=>{
  const cell=document.createElement('span'),occupied=cells[i]!=='0'
  cell.className=n==='1'?'a':'b'
  cell.textContent=occupied?'▲':''
  cell.title='('+i%8+', '+Math.floor(i/8)+') Tile '+(n==='1'?'A':'B')+(occupied?', mountain '+cells[i]:'')
  map.append(cell)
 })
}
setup('ground',[[73],[19],[91]],0,n=>{ground=n;drawGrid()})
setup('runs',[[42],[48],[90]],0,n=>{layout=n;drawGrid()})
Array.from(layouts[42]).forEach(n=>{
 const cell=document.createElement('span')
 cell.className='v'+n
 cell.textContent=n==='0'?'·':n
 el('states').append(cell)
})
for(const v of document.querySelectorAll('video'))v.addEventListener('play',()=>{
 for(const other of document.querySelectorAll('video'))if(other!==v)other.pause()
})
setup('split',[['−600','grass42'],['1000','pass42'],['2500','sand42']],1,(label,img)=>{
 const msg='Biome Split X / '+label
 el('value').textContent=msg
 el('scene').src='assets/'+img+'.jpg'
 el('scene').alt='Seed 42 with '+msg
})

setup('mode',[
 ['Original',0,'The original Blueprint placed six mountains in five attempts.'],
 ['Noise',1,'Noise alone puts most of the distant peaks on the right. The center of the foreground stays clear.'],
 ['Pass',2,'The pass guide favors both sides of the valley. A 120 cm half-width keeps the middle open between the ridges.'],
 ['Basin',3,'A ring of peaks wraps around a low center. The peaks at the back close part of the view.'],
 ['Diagonal',4,'A diagonal band carries the eye across the valley.'],
 ['Wide pass',5,'Increasing the half-width to 330 cm pushes both ridgelines away from the center.'],
 ['Offset pass',6,'The far end of the gap shifts 395 cm to the right. The lakes and trees rebuild around the shifted ridges.'],
 ['Seed 91',7,'Keeping the pass guide and changing only the mountain seed changes both the skyline and the shore.']
],2,(label,i,detail)=>{
 for(const [j,id] of ['above','driver'].entries()){
  el(id).src='assets/layout-'+i+'.jpg'
  el(id).alt=label+(j?' across the valley':' from above')
 }
 el('placed').textContent='Seed '+(i===7?91:42)+' / '+(i?14:6)+' peaks / '+firCounts[i].toLocaleString('en-US')+' firs'
 el('method').textContent=detail
})

const reel=el('build-film')
const jumps=[...document.querySelectorAll('.jumpbar [data-cue]')]
function markChapter(){
 const active=reel.currentTime<8?0:reel.currentTime<16?1:2
 jumps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
}
jumps.forEach(b=>b.addEventListener('click',()=>{
 reel.scrollIntoView({block:'center',behavior:'instant'})
 ChapterVideo.go(reel,Number(b.dataset.cue))
}))
reel.addEventListener('timeupdate',markChapter)
markChapter()
