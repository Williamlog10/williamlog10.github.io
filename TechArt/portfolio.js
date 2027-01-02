(() => {
  const stage = document.querySelector('.stage');
  const demo = document.querySelector('#demo');
  const transport = document.querySelector('.transport');
  const toggle = document.querySelector('#toggle');
  const seek = transport.querySelector('input');
  const clock = transport.querySelector('.clock');
  const shot = transport.querySelector('.shot');
  const enlarge = document.querySelector('#enlarge');
  const inspector = document.querySelector('.inspect');
  const switches = document.querySelector('.switch');
  const compact = matchMedia('(max-width:680px)');
  const auto = !matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData;
  const labels = ['FK arm swing','IK reach','Finger curl','Knee pole vector'];
  const update = () => {
    const t = demo.currentTime;
    const name = labels[Math.min(3,Math.floor(t/3))];
    shot.textContent = name;
    clock.textContent = '0:' + String(Math.floor(t)).padStart(2,'0') + ' / 0:12';
    seek.value = t;
    seek.style.setProperty('--played',100*t/12+'%');
    seek.setAttribute('aria-valuetext',name + ', ' + t.toFixed(1) + ' seconds');
  };
  const sync = () => {
    const paused = demo.paused;
    toggle.setAttribute('aria-label',paused ? 'Play rig test' : 'Pause rig test');
    toggle.querySelector('path').setAttribute('d',paused?'M3 1v14l11-7z':'M3 1h3v14H3zM10 1h3v14h-3z');
    update();
  };
  let resume = auto;
  let visible = false;
  function play() {
    demo.play().catch(() => { if(demo.paused) sync(); });
  }
  toggle.onclick = () => {
    resume = demo.paused;
    if (demo.paused) play();
    else demo.pause();
  };
  demo.addEventListener('pause',sync);
  demo.addEventListener('play',sync);
  demo.addEventListener('timeupdate',update);
  demo.addEventListener('ended',() => {
    resume=false;
    demo.currentTime=0;
    sync();
  });
  seek.oninput = () => { demo.currentTime = +seek.value; update(); };
  seek.onkeydown = e => {
    if (['ArrowRight','ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      demo.currentTime = Math.max(0,Math.min(12,demo.currentTime+(e.key==='ArrowLeft'?-.25:.25)));
    }
  };
  enlarge.hidden = !(document.fullscreenEnabled || demo.webkitEnterFullscreen);
  enlarge.onclick = () => {
    if (document.fullscreenEnabled) demo.requestFullscreen().catch(()=>{});
    else demo.webkitEnterFullscreen();
  };
  document.addEventListener('fullscreenchange',()=>{demo.controls=document.fullscreenElement===demo;});
  demo.addEventListener('error',()=>{transport.hidden=true;demo.controls=true;});
  function playback() {
    const obscured = document.hidden || document.querySelector('dialog[open]') ||
      (compact.matches && stage.dataset.mode!=='test');
    if (!visible || obscured) demo.pause();
    else if (resume && demo.paused && !demo.ended) play();
  }
  function display(mode) {
    if (mode !== 'test') inspector.dataset.layer = mode;
    stage.dataset.mode = mode;
    const selected = compact.matches ? mode : inspector.dataset.layer;
    for (const button of switches.children) button.setAttribute('aria-pressed', String(button.dataset.show===selected));
    playback();
  }
  for (const button of switches.children) button.onclick = () => display(button.dataset.show);
  compact.addEventListener('change',()=>display('test'));
  document.addEventListener('visibilitychange', playback);
  const modal = document.querySelector('.preview-film');
  if (modal) new MutationObserver(playback).observe(modal,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    playback();
  },{threshold:.3}).observe(stage);
  demo.controls=false;
  transport.hidden=switches.hidden=false;
  display('test');
  sync();
})();
