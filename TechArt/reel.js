(() => {
  if (!window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'preview-film';
  dialog.setAttribute('aria-labelledby', 'film-heading');
  dialog.innerHTML = '<div><strong id="film-heading"></strong><button type="button" aria-label="Close video">Close &nbsp;×</button></div><video playsinline controls muted></video><div><a>View project →</a><a target="_blank" rel="noopener">Open MP4 ↗</a></div>';
  document.body.append(dialog);
  const video = dialog.querySelector('video');
  const [project, mp4] = dialog.querySelectorAll('a');
  for (const trigger of document.querySelectorAll('[data-reel]')) {
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      for (const other of document.querySelectorAll('video')) other.pause();
      dialog.querySelector('strong').textContent = trigger.dataset.reel;
      mp4.href = video.src = trigger.href;
      project.href = new URL(trigger.href.includes('/assets/') ? '../' : './', trigger.href);
      project.hidden = document.body.dataset.work === 'UE_Tools';
      dialog.showModal();
      video.play().catch(() => {});
    });
  }
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
})();
