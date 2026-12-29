(() => {
  'use strict'
  const models = document.getElementById('models')
  const views = document.querySelectorAll('[data-view]')
  const suffix = {solid:'.png', edges:'-edges.png', uv:'-uv.svg'}
  for (const button of views) button.onclick = () => {
    const mode = button.dataset.view
    for (const item of views) item.setAttribute('aria-pressed', item === button)
    models.dataset.mode = mode
    for (const card of models.children) {
      const img = card.querySelector('img')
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
  const video = document.querySelector('video')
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
