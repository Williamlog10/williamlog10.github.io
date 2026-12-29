const el=id=>document.getElementById(id)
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

setup('shapes',[['5 × 4','54','20','1 layer'],['4 × 4','44','16 + 4','2 layers'],['4 × 3','43','12 + 6 + 2','3 layers']],2,(label,key,split,h)=>{
 el('stack').src='assets/bay'+key+'.jpg'
 el('stack').alt='Twenty cartons with a '+label+' base across '+h
 el('result').textContent=label+' base / '+h+' / '+split
})
const records=[
 [16,[16,0,0,0],'The floor is full. The next carton starts a new layer.'],
 [17,[16,1,0,0],'The first carton on layer two sits half a cell inward.'],
 [25,[16,9,0,0],'The second layer fills all nine positions.'],
 [26,[16,9,1,0],'Carton 26 starts a third layer with room for three more.'],
 [30,[16,9,4,1],'One carton caps the stack. All four layers are full.'],
 [31,[16,9,4,1],'All 30 positions stay filled. One carton remains unplaced.']
]
setup('counts',records,5,(n,levels,note)=>{
 const count=levels.reduce((a,b)=>a+b,0)
 el('test').src='assets/n'+n+'.jpg'
 el('test').alt=n+' requested, '+count+' cartons in the loading bay'
 el('numbers').textContent=n+' requested / '+count+' placed / '+(n-count)+' unplaced'
 el('summary').textContent=note
 const maps=el('maps')
 maps.replaceChildren()
 maps.setAttribute('aria-label','Boxes per layer, starting at floor level: '+levels.join(', '))
 levels.forEach((used,i)=>{
  const row=document.createElement('div'),grid=document.createElement('div')
  const n=4-i
  grid.className='cells'
  grid.style.gridTemplateColumns='repeat('+n+',1fr)'
  grid.style.width=n*25+'%'
  for(let k=0;k<n*n;k++){
   const s=document.createElement('i')
   if(k<used)s.className='on'
   grid.append(s)
  }
  const holder=document.createElement('div')
  holder.append(grid)
  row.append(holder)
  const label=document.createElement('span')
  label.textContent='L'+(i+1)+' · '+used+'/'+n**2
  row.append(label)
  maps.append(row)
 })
})

setup('moisture',[['Water off','dry'],['Water on','wet']],1,(label,key)=>{
 const photo=el('wick')
 photo.src='assets/'+key+'.jpg'
 photo.alt=key==='dry'?'Dry cardboard on the floor':'An uneven band of damp fibers rises from the base of each carton'
 el('wickLabel').textContent=key==='dry'?'Water damage off':'Water damage on'
})

