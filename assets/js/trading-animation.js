const stage = document.querySelector('.platform-spline-stage');
if (stage) {
  let frame;
  const resize = new ResizeObserver(() => { if (frame) frame.style.transform = `scale(${stage.clientWidth * 2.65 / 2400}) translateY(-50%)`; });
  resize.observe(stage);
  const onMessage = event => {
    if (event.origin !== location.origin || event.source !== frame?.contentWindow) return;
    if (event.data?.type === 'spike-spline-ready') stage.dataset.state = 'ready';
    if (event.data?.type === 'spike-spline-error') stage.dataset.state = 'fallback';
  };
  window.addEventListener('message', onMessage);
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    stage.dataset.state = 'loading';
    frame = document.createElement('iframe');
    frame.className = 'platform-spline-frame';
    frame.title = 'Interactive 3D trading animation';
    frame.src = 'assets/spline-scene.html';
    frame.width = '2400'; frame.height = '1500';
    frame.style.transform = `scale(${stage.clientWidth * 2.65 / 2400}) translateY(-50%)`;
    stage.append(frame);
  }, { rootMargin: '1400px' });
  observer.observe(stage);
  window.addEventListener('pagehide', () => { observer.disconnect(); resize.disconnect(); window.removeEventListener('message', onMessage); }, { once: true });
}