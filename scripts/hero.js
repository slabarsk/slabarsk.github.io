(() => {
  const intro = document.querySelector('.intro');
  const stage = intro.querySelector('.intro-stage');
  const art = intro.querySelector('.intro-art');
  const video = intro.querySelector('video');
  const copy = intro.querySelector('.hero-copy');
  const header = document.querySelector('.site-header');
  const menu = header.querySelector('.menu-toggle');
  const toggle = intro.querySelector('.motion-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(width >= 961px) and (aspect-ratio > 1/1)');
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const snapshot = document.createElement('canvas');
  const frame = snapshot.getContext('2d');
  canvas.className = 'intro-pixels';
  art.append(canvas);

  const poster = new Image();
  poster.src = video.poster;

  let paused = false;
  let pending = false;
  let playing = false;
  let captured = false;
  const clamp = value => Math.min(1, Math.max(0, value));

  function setPlayback(shouldPlay) {
    if (shouldPlay === playing) return;
    playing = shouldPlay;
    if (!shouldPlay) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) video.src = 'assets/intro/desk.mp4';
    video.play().catch(() => { playing = false; });
  }

  function capture() {
    const width = Math.min(stage.clientWidth, 1280);
    const height = Math.round(stage.clientHeight * width / stage.clientWidth);
    const source = video.readyState >= 2 ? video : poster;
    const sourceWidth = source.videoWidth || source.naturalWidth;
    const sourceHeight = source.videoHeight || source.naturalHeight;
    if (!sourceWidth || !width || !height) return false;

    canvas.width = snapshot.width = width;
    canvas.height = snapshot.height = height;
    const scale = Math.max(width / sourceWidth, height / sourceHeight);
    frame.drawImage(source, (width - sourceWidth * scale) * .4, height - sourceHeight * scale,
      sourceWidth * scale, sourceHeight * scale);

    const shade = frame.createLinearGradient(0, 0, width * .68, 0);
    shade.addColorStop(0, 'rgb(25 17 12 / 82%)');
    shade.addColorStop(.53, 'rgb(25 17 12 / 67%)');
    shade.addColorStop(1, 'transparent');
    frame.fillStyle = shade;
    frame.fillRect(0, 0, width, height);

    const topShade = frame.createLinearGradient(0, 0, 0, height * .24);
    topShade.addColorStop(0, 'rgb(25 17 12 / 66%)');
    topShade.addColorStop(1, 'transparent');
    frame.fillStyle = topShade;
    frame.fillRect(0, 0, width, height * .24);
    return true;
  }

  function dissolve(progress) {
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    const size = Math.max(10, Math.ceil(width / 78));
    const edge = height * Math.max(0, 1 - progress * 1.65);
    const solid = Math.floor(edge / size) * size;
    if (solid > 0) context.drawImage(snapshot, 0, 0, width, solid, 0, 0, width, solid);
    for (let y = solid; y < height; y += size) {
      for (let x = 0; x < width; x += size) {
        const noise = ((x * 17 ^ y * 29) % 101) / 101;
        const amount = clamp((y - edge) / (height * .32) - noise * .65);
        if (amount >= 1) continue;
        const tileWidth = Math.min(size, width - x);
        const tileHeight = Math.min(size, height - y);
        context.globalAlpha = 1 - amount;
        context.drawImage(snapshot, x, y, tileWidth, tileHeight,
          x + (noise - .5) * size * amount, y + size * 5 * amount ** 2,
          tileWidth * (1 - amount / 2), tileHeight * (1 - amount / 2));
      }
    }
    context.globalAlpha = 1;
  }

  function render() {
    pending = false;
    const motion = !reducedMotion.matches && !paused;
    const pin = Boolean(motion && context && frame && desktop.matches && stage.offsetHeight <= innerHeight + 1);
    intro.classList.toggle('is-pinned', pin);
    const bounds = intro.getBoundingClientRect();
    const progress = pin ? clamp(-bounds.top / (bounds.height - stage.offsetHeight)) : 0;
    const stageVisible = stage.getBoundingClientRect().bottom > 0 && bounds.top < innerHeight;
    if (progress > 0 && progress < 1 && !captured) captured = capture();
    const focused = stage.querySelector(':focus-visible');
    const breaking = !focused && progress > 0 && (captured || progress === 1);
    intro.classList.toggle('is-breaking', breaking);
    if (breaking && progress < 1) dissolve(progress);
    if (progress === 1) context.clearRect(0, 0, canvas.width, canvas.height);
    if (progress === 0) captured = false;

    const fade = breaking ? clamp(1 - progress * 4) : 1;
    copy.style.opacity = fade;
    copy.inert = fade === 0;
    toggle.hidden = reducedMotion.matches || (fade === 0 && document.activeElement !== toggle);

    const clear = breaking ? progress < .22 : bounds.top >= -16;
    header.classList.toggle('is-clear', desktop.matches && clear && menu.getAttribute('aria-expanded') !== 'true');
    setPlayback(motion && stageVisible && progress === 0 && !document.hidden);
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(render);
  }

  // Keep the label in the active language after a language switch or playback change.
  const labels = {
    en: ['Pause background animation', 'Play background animation'],
    tr: ['Arka plan animasyonunu duraklat', 'Arka plan animasyonunu oynat']
  };
  function updateLabel() {
    toggle.textContent = labels[document.documentElement.lang][Number(paused)];
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    updateLabel();
    schedule();
  });
  new MutationObserver(updateLabel).observe(document.documentElement, { attributeFilter: ['lang'] });
  new MutationObserver(schedule).observe(menu, { attributeFilter: ['aria-expanded'] });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => {
    captured = false;
    schedule();
  });
  stage.addEventListener('focusin', schedule);
  stage.addEventListener('focusout', schedule);
  reducedMotion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  poster.addEventListener('load', schedule);
  render();
})();
