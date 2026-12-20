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
  const context = canvas.getContext('2d');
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

  let audio;
  let gain;
  let level = .75;
  let attempt = 0;

  function setLevel(value) {
    level = value;
    if (gain) gain.gain.setTargetAtTime(value, audio.currentTime, .04);
    else video.volume = value;
  }

  function startVideo() {
    const id = ++attempt;
    video.play().catch(error => {
      if (id !== attempt || !playing) return;
      if (error.name === 'NotAllowedError' && !video.muted) {
        video.muted = true;
        startVideo();
      } else {
        playing = false;
      }
    });
  }

  function enableSound(event) {
    if (!event.isTrusted || !playing || !level) return;
    // Some mobile browsers ignore volume changes on the media element.
    if (!audio && window.AudioContext && Math.abs(video.volume - level) > .001) {
      audio = new AudioContext();
      gain = audio.createGain();
      gain.gain.value = level;
      audio.createMediaElementSource(video).connect(gain).connect(audio.destination);
      audio.resume();
    }
    if (video.muted) {
      video.muted = false;
      startVideo();
    }
  }
  document.addEventListener('click', enableSound, true);
  document.addEventListener('keydown', enableSound, true);

  function setPlayback(shouldPlay) {
    if (shouldPlay === playing) return;
    playing = shouldPlay;
    if (!shouldPlay) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) video.src = 'assets/intro/desk.mp4?v=2';
    startVideo();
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
    setLevel(.75 * visibility);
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
    setPlayback(motion && stageVisible && (!breaking || progress < 1) && !document.hidden);
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(render);
  }

  new MutationObserver(schedule).observe(menu, { attributeFilter: ['aria-expanded'] });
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
