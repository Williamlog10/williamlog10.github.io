// Seek only after the requested time is available. Some hosts answer range
// requests with the entire file. Cache one local copy per requested clip.
const ChapterVideo = (() => {
  // The published Pages host serves 206 responses. Use the native media
  // pipeline there so playback can start before the full clip downloads.
  const supportsRanges = location.hostname === 'williamlog10.github.io'
  const copies = new Map(), jobs = new WeakMap()
  function trim() {
    // Retain active sources and at most two reusable clips per page.
    const active = new Set([...document.querySelectorAll('video')].map(v => v.dataset.original))
    const stale = [...copies.keys()].filter(url => !active.has(url))
    while (stale.length > 2) {
      const url = stale.shift()
      copies.get(url).then(blob => URL.revokeObjectURL(blob), () => {})
      copies.delete(url)
    }
  }
  function copy(url) {
    if (!copies.has(url)) {
      copies.set(url, fetch(url).then(async response => {
        if (!response.ok || response.status === 206) throw new Error('Video unavailable')
        const blob = await response.blob()
        if (!blob.size) throw new Error('Empty clip')
        return URL.createObjectURL(blob.type === 'video/mp4' ? blob : blob.slice(0,blob.size,'video/mp4'))
      }).catch(error => { copies.delete(url); throw error }))
    }
    return copies.get(url)
  }
  function cancel(video) {
    jobs.get(video)?.abort()
    jobs.delete(video)
    video.removeAttribute('aria-busy')
    video.pause()
  }
  function metadata(video, signal) {
    if (video.readyState >= 1) return Promise.resolve()
    return new Promise((resolve, reject) => {
      function done(event) {
        video.removeEventListener('loadedmetadata', done)
        video.removeEventListener('error', done)
        signal.removeEventListener('abort', done)
        if (event.type === 'loadedmetadata') resolve()
        else reject(new Error('Video not ready'))
      }
      signal.addEventListener('abort', done)
      video.addEventListener('loadedmetadata', done)
      video.addEventListener('error', done)
      video.preload = 'auto'
    })
  }
  function available(video, time) {
    const ranges = video.seekable
    for (let i = 0; i < ranges.length; i++) {
      if (ranges.start(i) <= time && ranges.end(i) >= time) return true
    }
    return false
  }
  async function go(video, time, play = true, src = video.dataset.original || video.src) {
    cancel(video)
    const request = new AbortController(), {signal} = request
    jobs.set(video, request)
    video.dataset.original = src
    video.setAttribute('aria-busy', 'true')
    try {
      let target = src
      if (location.protocol !== 'file:' &&
          (copies.has(src) || (!supportsRanges && (video.src !== src || !available(video, time))))) {
        trim()
        target = await copy(src).catch(() => src)
        if (signal.aborted) return
      }
      if (video.src !== target) {
        video.src = target
        video.load()
      }
      if (time > 0) {
        await metadata(video, signal)
        if (signal.aborted) return
      }
      if (video.readyState >= 1) video.currentTime = time
      if (play) await video.play()
    } catch (error) {
      if (signal.aborted) return
      if (!video.src || video.error) video.src = src
      video.controls = true
      if (error.name !== 'AbortError') video.dispatchEvent(new Event('chaptererror'))
    } finally {
      if (!signal.aborted) video.removeAttribute('aria-busy')
    }
  }
  // Native controls on inline videos can also encounter a host with no Range.
  // Retry from a fetched copy once, only on playback, never on page load.
  const attempted = new WeakSet()
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  function retry(event) {
    const v = event.target
    if (!(v instanceof HTMLVideoElement) || !v.hasAttribute('src') ||
        v.hasAttribute('aria-busy') || !/^https?:/.test(v.src) || attempted.has(v)) return
    if (event.type === 'play' && (supportsRanges || !appleMobile)) return
    if (event.type === 'error' && !v.dataset.started && v.preload !== 'none') return
    attempted.add(v)
    const src = v.src, t = v.currentTime || 0
    v.pause()
    // Mark the requested source before starting so go() selects a local copy.
    copy(src).catch(() => {})
    go(v,t,true,src)
  }
  document.addEventListener('play', event => {
    if (event.target instanceof HTMLVideoElement) event.target.dataset.started = '1'
    retry(event)
  }, true)
  document.addEventListener('error', retry, true)
  return {go, cancel}
})()
