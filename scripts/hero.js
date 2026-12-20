(() => {
  const intro = document.querySelector('.intro');
  const stage = intro.querySelector('.intro-stage');
  const art = intro.querySelector('.intro-art');
  const video = intro.querySelector('video');
  const copy = intro.querySelector('.hero-copy');
  const header = document.querySelector('.site-header');
  const menu = header.querySelector('.menu-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(width >= 961px) and (aspect-ratio > 1/1)');
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const specialties = document.querySelector('.specialties');
  const about = document.querySelector('#about');
  const pageColor = getComputedStyle(document.documentElement).getPropertyValue('--page').trim();
  canvas.className = 'intro-pixels';
  art.append(canvas);

  let pending = false;
  let playing = false;
  let pixels;
  let thresholds;
  let lastProgress = -1;
  const clamp = value => Math.min(1, Math.max(0, value));

  const pet = intro.querySelector('.pet-cats');
  const purr = new Audio();
  purr.loop = true;
  let audio, gain, drag;
  let purring = false;
  let startY = 0;
  let fadeStart;

  function setLevel(value) {
    if (gain) gain.gain.setTargetAtTime(value, audio.currentTime, .04);
    else purr.volume = value;
  }

  function stopPurr() {
    purring = false;
    pet.classList.remove('is-purring');
    purr.pause();
  }

  function stroke() {
    if (purring) return;
    if (!purr.src) purr.src = 'assets/intro/purr.m4a';
    if (!audio && window.AudioContext) {
      audio = new AudioContext();
      gain = audio.createGain();
      audio.createMediaElementSource(purr).connect(gain).connect(audio.destination);
    }
    audio?.resume();
    startY = scrollY;
    fadeStart = undefined;
    purring = true;
    pet.classList.add('is-purring');
    setLevel(.75);
    purr.play().catch(stopPurr);
  }

  pet.addEventListener('click', stroke);
  pet.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pet.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX };
  });
  pet.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const limit = pet.offsetWidth * .3;
    pet.style.setProperty('--stroke', Math.max(-limit, Math.min(limit, dx)) + 'px');
    if (Math.abs(dx) > 8) pet.classList.add('is-stroking');
  });
  pet.addEventListener('pointerup', () => {
    if (pet.classList.contains('is-stroking')) stroke();
  });
  pet.addEventListener('lostpointercapture', () => {
    drag = null;
    pet.classList.remove('is-stroking');
    pet.style.removeProperty('--stroke');
  });

  function positionCats() {
    // Match the 16:9 video's object-fit: cover and bottom alignment.
    const w = art.clientWidth;
    const h = art.clientHeight;
    const width = Math.max(w, h * 16 / 9);
    const height = width * 9 / 16;
    const align = parseFloat(getComputedStyle(video).objectPosition) / 100;
    const x = width * .61 + (w - width) * align;
    const y = h - height * .55;
    pet.style.left = x + 'px';
    pet.style.top = art.offsetTop + Math.max(66, y) + 'px';
    pet.style.width = Math.min(width * .23, 260) + 'px';
    pet.hidden = false;
  }
  new ResizeObserver(positionCats).observe(art);
  positionCats();

  function setPlayback(shouldPlay) {
    if (shouldPlay === playing) return;
    playing = shouldPlay;
    if (!shouldPlay) {
      video.pause();
      return;
    }
    // Pick once so rotating or resizing never downloads a second rendition.
    if (!video.hasAttribute('src')) {
      const mobile = matchMedia('(max-width: 960px), (pointer: coarse)').matches;
      const limited = navigator.connection?.saveData || ['slow-2g', '2g', '3g'].includes(navigator.connection?.effectiveType);
      video.src = mobile || limited ? 'assets/intro/desk-1080.mp4' : 'assets/intro/desk-4k.mp4';
    }
    video.play().catch(() => { playing = false; });
  }

  function dissolve(progress) {
    if (lastProgress === progress) return;
    if (!pixels) {
      canvas.width = 78;
      canvas.height = Math.max(1, Math.round(78 * stage.clientHeight / stage.clientWidth));
      context.fillStyle = pageColor;
      context.fillRect(0, 0, canvas.width, canvas.height);
      pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      thresholds = Float32Array.from({ length: canvas.width * canvas.height }, (_, i) => {
        const row = Math.floor(i / canvas.width);
        const noise = ((i * 2654435761) >>> 0) / 4294967296;
        return .78 * (1 - (row + .5) / canvas.height) + .14 * noise;
      });
    }
    for (let i = 0; i < thresholds.length; i++) {
      pixels.data[i * 4 + 3] = 255 * clamp((progress - thresholds[i]) / .08);
    }
    context.putImageData(pixels, 0, 0);
    lastProgress = progress;
  }

  function render() {
    pending = false;
    const motion = !reducedMotion.matches;
    const pin = Boolean(motion && context && desktop.matches && stage.offsetHeight <= innerHeight + 1);
    intro.classList.toggle('is-pinned', pin);
    const bounds = intro.getBoundingClientRect();
    const progress = pin ? clamp(-bounds.top / (bounds.height - stage.offsetHeight)) : 0;
    const rect = art.getBoundingClientRect();
    const scroll = pin ? progress : clamp(-rect.top / Math.max(1, rect.height));
    const visibility = 1 - scroll * scroll * (3 - 2 * scroll);
    if (purring) {
      if (scrollY > startY + 4) fadeStart ??= performance.now();
      const remaining = fadeStart === undefined ? 1 : 1 - clamp((performance.now() - fadeStart) / 450);
      if (fadeStart !== undefined && remaining > 0) schedule();
      if (!remaining || !visibility || document.hidden) stopPurr();
      else setLevel(.75 * remaining * visibility);
    }
    pet.style.opacity = visibility;
    pet.inert = visibility < .5;
    art.style.opacity = motion ? visibility : 1;
    const stageVisible = stage.getBoundingClientRect().bottom > 0 && bounds.top < innerHeight;
    const breaking = pin && progress > 0 && !stage.querySelector(':focus-visible');
    intro.classList.toggle('is-breaking', breaking);
    if (breaking) dissolve(progress);
    const reveal = pin ? clamp((progress - .22) / .65) : 1;
    specialties.style.opacity = reveal;
    about.style.opacity = reveal;

    const fade = breaking ? clamp(1 - progress * 4) : 1;
    copy.style.opacity = fade;
    copy.inert = fade === 0;

    const clear = pin ? progress < .77 : bounds.bottom > header.offsetHeight;
    header.classList.toggle('is-clear', desktop.matches && clear && menu.getAttribute('aria-expanded') !== 'true');
    setPlayback(document.readyState === 'complete' && motion && stageVisible && (!breaking || progress < 1) && !document.hidden);
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(render);
  }

  new MutationObserver(schedule).observe(menu, { attributeFilter: ['aria-expanded'] });
  addEventListener('load', schedule, { once: true });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => {
    pixels = null;
    lastProgress = -1;
    schedule();
  });
  stage.addEventListener('focusin', schedule);
  stage.addEventListener('focusout', schedule);
  reducedMotion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  render();
})();
