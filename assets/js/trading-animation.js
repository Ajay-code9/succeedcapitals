const stage = document.querySelector('.platform-spline-stage');
if (stage) {
  let frame;
  let visible = false;
  let scrolling = false;
  let scrollTimer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const syncPlayback = () => frame?.contentWindow?.postMessage({ type: 'spike-spline-playback', playing: visible && !scrolling && !document.hidden && !reducedMotion.matches }, location.origin);
  const fit = () => { if (frame) frame.style.transform = `scale(${stage.clientWidth * 2.65 / 2400}) translateY(-50%)`; };
  const resize = new ResizeObserver(fit);
  resize.observe(stage);
  const onMessage = event => {
    if (event.origin !== location.origin || event.source !== frame?.contentWindow) return;
    if (event.data?.type === 'spike-spline-ready') { stage.dataset.state = 'ready'; syncPlayback(); }
    if (event.data?.type === 'spike-spline-error') { stage.dataset.state = 'fallback'; stage.querySelector('.platform-scene-status-text').textContent = '3D preview unavailable. Explore our platforms below.'; }
  };
  window.addEventListener('message', onMessage);
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncPlayback(); }, { threshold: 0 });
  visibility.observe(stage);
  const loader = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    loader.disconnect();
    if (reducedMotion.matches) { stage.dataset.state = 'fallback'; stage.querySelector('.platform-scene-status-text').textContent = '3D motion is disabled by your device preference.'; return; }
    stage.dataset.state = 'loading';
    frame = document.createElement('iframe');
    frame.className = 'platform-spline-frame';
    frame.title = 'Interactive 3D trading animation';
    frame.src = 'assets/spline-scene.html';
    frame.width = '2400'; frame.height = '1500';
    fit(); stage.append(frame);
  }, { rootMargin: '500px' });
  loader.observe(stage);
  const onScroll = () => {
    if (!scrolling) { scrolling = true; syncPlayback(); }
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { scrolling = false; syncPlayback(); }, 160);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
  window.addEventListener('pagehide', event => {
    if (!event.persisted) { clearTimeout(scrollTimer); window.removeEventListener('scroll', onScroll); loader.disconnect(); visibility.disconnect(); resize.disconnect(); window.removeEventListener('message', onMessage); document.removeEventListener('visibilitychange', syncPlayback); reducedMotion.removeEventListener('change', syncPlayback); }
  });
}