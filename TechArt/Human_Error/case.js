(() => {
  'use strict'
  const models = document.getElementById('models')
  const views = document.querySelectorAll('[data-view]')
  const suffix = {solid:'.png', edges:'-edges.png', uv:'-uv.svg', unity:'-unity.jpg'}
  const note = document.getElementById('view-note')
  const originalNote = note.textContent
  const captions = {
    uv: 'The scanner uses one UV layout. The other two stations use tiled textures. Each panel shows a selected part’s UVs scaled to fit its own frame.',
    unity: 'Close-ups from the team’s Unity scene. I modeled all three stations. The team’s version of the scanner differs slightly from my original Maya model.'
  }
  for (const button of views) button.onclick = () => {
    const mode = button.dataset.view
    for (const item of views) item.setAttribute('aria-pressed', item === button)
    models.dataset.mode = mode
    note.textContent = captions[mode] || originalNote
    for (const card of models.children) {
      const img = card.querySelector('img')
      img.width = mode === 'unity' ? 960 : 880
      img.height = mode === 'unity' ? 540 : 880
      img.alt = card.querySelector('figcaption').firstChild.textContent + button.textContent
      img.src = 'assets/' + card.dataset.model + suffix[mode]
    }
  }
  for (const layer of document.querySelectorAll('.layers input')) {
    layer.onchange = () => {
      document.getElementById(layer.getAttribute('aria-controls')).hidden = !layer.checked
    }
    layer.onchange()
  }
  const video = document.querySelector('#failure video')
  const scanner = document.querySelector('video[data-proof]')
  const stages = document.querySelectorAll('[data-stage]')
  const caption = document.getElementById('stage-caption')
  const detail = {
    obj: 'First OBJ · My Blender export from February 3. The lower ledge slopes down from the screen.',
    maya: 'Maya · My February 4 model. You can inspect its wireframe and UV layout in the first section.',
    team: 'Team mesh · A studio render of the shared MetaScanner.blend file. The lower ledge is flatter and the screen sits deeper inside the hood.',
    play: caption.textContent
  }
  for (const button of stages) button.onclick = () => {
    const stage = button.dataset.stage
    for (const item of stages) item.setAttribute('aria-pressed',item === button)
    if (stage !== 'play') ChapterVideo.cancel(scanner)
    for (const media of document.querySelectorAll('[data-proof]')) media.hidden = media.dataset.proof !== stage
    caption.textContent = detail[stage]
  }
  video.addEventListener('play', () => scanner.pause())
  // Native controls may finish starting playback after the view has changed.
  function checkScannerPlayback() {
    if (scanner.hidden) ChapterVideo.cancel(scanner)
    else video.pause()
  }
  scanner.addEventListener('play', checkScannerPlayback)
  scanner.addEventListener('playing', checkScannerPlayback)
  const chapters = [...document.querySelectorAll('button[data-time]')]
  document.getElementById('play').onclick = () => ChapterVideo.go(video, 0)
  for (const button of chapters) button.onclick = () => ChapterVideo.go(video, Number(button.dataset.time))
  function update() {
    const active = chapters.filter(item => Number(item.dataset.time) <= video.currentTime).pop()
    for (const button of chapters) button.setAttribute('aria-current', button === active)
  }
  video.addEventListener('timeupdate', update)
  update()
})()
