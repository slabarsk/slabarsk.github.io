(() => {
  const mini = document.querySelector('.mini');
  const body = mini.querySelector('.mini-body');
  const sprite = mini.querySelector('.mini-sprite');
  const bubble = mini.querySelector('.mini-bubbles');
  const greeting = [...bubble.children];
  const close = mini.querySelector('.mini-close');
  const intro = document.querySelector('.intro');
  const stage = intro.querySelector('.intro-stage');
  const header = document.querySelector('.site-header');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;
  const appearanceInterval = 3 * 60 * 1000;
  const appearanceDuration = 30 * 1000;

  const row = (index, ...columns) => columns.map(column => [column, index]);
  const idle = row(0, 0, 1, 2, 3, 4, 5);
  const left = row(2, 0, 1, 2, 3, 4, 5, 6, 7);
  const right = row(1, 0, 1, 2, 3, 4, 5, 6, 7);
  const wave = row(3, 0, 1, 2, 3, 1, 2, 3, 1, 2, 3, 0);
  const jump = row(4, 0, 1, 2, 3, 4);
  const laptop = [
    ...row(7, 5, 5, 4, 4, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3),
    ...row(8, 2, 2, 2, 3),
    ...row(7, 0, 1, 2, 3, 0, 1, 2, 3),
    ...row(8, 4, 4, 5, 5)
  ];
  const present = row(6, 0, 1, 2, 3, 3, 4, 5);
  const tricks = [
    now => startAnimation(laptop, 6, now),
    now => startAnimation(jump, 9, now),
    now => startAnimation(present, 5, now)
  ];
  const greetingTimers = [];

  let animation = { frames: idle, fps: 3, started: 0 };
  let frameTimeout = 0;
  let visibilityFrame = 0;
  let visibilityTimeout = 0;
  let nextAppearanceAt = 0;
  let hideAt = 0;
  let nextActionAt = Infinity;
  let gesture = 0;
  let habit = 0;
  let position;
  let target;
  let pointer;
  let drag;
  let suppressClick = false;
  let width, height, viewport;
  let lastFrame;

  function draw([column, frameRow]) {
    const frame = `${-column * width}px ${-frameRow * height}px`;
    if (frame === lastFrame) return;
    lastFrame = frame;
    sprite.style.backgroundPosition = frame;
  }

  function place(x) {
    position = Math.max(6, Math.min(viewport - width - 6, x));
    mini.style.transform = `translateX(${position}px)`;
    const center = position + width / 2;
    const bubbleCenter = Math.max(96, Math.min(viewport - 96, center));
    bubble.style.marginLeft = `${bubbleCenter - center}px`;
  }

  function measure() {
    ({ width, height } = mini.getBoundingClientRect());
    viewport = document.documentElement.clientWidth;
    place(position ?? viewport - width - 18);
    draw(idle[0]);
  }

  function startAnimation(frames, fps, now) {
    if (animation.frames !== frames) animation = { frames, fps, started: now };
  }

  function closeGreeting() {
    greetingTimers.splice(0).forEach(timer => clearTimeout(timer));
    bubble.hidden = true;
    body.setAttribute('aria-expanded', 'false');
  }

  function sayHello(now, manual = false) {
    closeGreeting();
    greeting.forEach((line, index) => { line.hidden = index !== 0; });
    bubble.hidden = false;
    body.setAttribute('aria-expanded', 'true');
    greetingTimers.push(setTimeout(() => {
      greeting[1].hidden = false;
      if (!reducedMotion.matches && animation.frames === idle) startAnimation(wave, 6, performance.now());
    }, 900));
    greetingTimers.push(setTimeout(() => { greeting[2].hidden = false; }, 1800));
    if (!manual) {
      greetingTimers.push(setTimeout(() => {
        if (!bubble.matches(':hover') && !bubble.contains(document.activeElement)) closeGreeting();
      }, 8500));
    }
    nextActionAt = now + 8500;
  }

  function updateWalk(now) {
    if (target === undefined) return;
    const distance = target - position;
    const step = Math.sign(distance) * Math.min(Math.abs(distance), width / 14);
    place(position + step);
    if (position === target) {
      target = undefined;
      startAnimation(idle, 3, now);
      nextActionAt = now + 4200;
    } else {
      startAnimation(distance > 0 ? right : left, 10, now);
    }
  }

  function followPointer(now) {
    if (animation.frames !== idle || !pointer || now - pointer.at > 1800) return false;
    const dx = pointer.x - (position + width / 2);
    const dy = pointer.y - (innerHeight - height * .82);
    if (Math.hypot(dx, dy) < width / 2) return false;
    const direction = (Math.round(Math.atan2(dx, -dy) / (Math.PI / 8)) + 16) % 16;
    draw([direction % 8, 9 + Math.floor(direction / 8)]);
    return true;
  }

  function tick() {
    frameTimeout = 0;
    if (document.hidden) return;
    const now = performance.now();
    updateWalk(now);
    const idleAnimation = animation.frames === idle;
    const walking = animation.frames === left || animation.frames === right;
    let index = Math.floor((now - animation.started) * animation.fps / 1000);
    if (!idleAnimation && !walking && index >= animation.frames.length) {
      startAnimation(idle, 3, now);
      index = 0;
    }
    if (animation.frames === idle && bubble.hidden && !drag && !mini.contains(document.activeElement) && now >= nextActionAt) {
      const turn = habit++ % 4;
      nextActionAt = now + 7500;
      if (turn === 1) startAnimation(laptop, 6, now);
      else if (turn === 2) sayHello(now);
      else {
        const direction = position > (viewport - width) / 2 ? -1 : 1;
        target = Math.max(6, Math.min(viewport - width - 6, position + direction * width * 1.7));
      }
      index = 0;
    }
    if (!followPointer(now)) draw(animation.frames[index % animation.frames.length]);
    frameTimeout = setTimeout(tick, 60);
  }

  function stopMotion() {
    clearTimeout(frameTimeout);
    frameTimeout = 0;
    target = undefined;
    startAnimation(idle, 3, performance.now());
    if (!mini.hidden) draw(idle[0]);
  }

  function hideMini() {
    if (mini.hidden) return;
    if (mini.contains(document.activeElement)) document.querySelector('main').focus({ preventScroll: true });
    mini.hidden = true;
    drag = undefined;
    stopMotion();
    closeGreeting();
  }

  function refresh() {
    visibilityFrame = 0;
    clearTimeout(visibilityTimeout);
    const heroEnd = intro.classList.contains('is-pinned') ? stage.offsetHeight : header.offsetHeight;
    if (intro.getBoundingClientRect().bottom > heroEnd + 1) {
      hideMini();
      nextAppearanceAt = 0;
      return;
    }
    if (document.hidden) {
      hideMini();
      return;
    }

    const now = performance.now();
    if (!mini.hidden && now >= hideAt) hideMini();
    if (mini.hidden && now >= nextAppearanceAt) {
      nextAppearanceAt = now + appearanceInterval;
      hideAt = now + appearanceDuration;
      mini.hidden = false;
      measure();
      sayHello(now);
    }

    // Keep the recurrence measured from the start of each appearance.
    const deadline = mini.hidden ? nextAppearanceAt : hideAt;
    visibilityTimeout = setTimeout(scheduleRefresh, Math.ceil(deadline - now));
    if (mini.hidden) return;

    if (viewport !== document.documentElement.clientWidth) measure();
    if (reducedMotion.matches) stopMotion();
    else if (!frameTimeout) tick();
  }

  function scheduleRefresh() {
    if (!visibilityFrame) visibilityFrame = requestAnimationFrame(refresh);
  }

  function pauseAutonomy(now) {
    target = undefined;
    nextActionAt = now + 7000;
  }

  mini.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !bubble.hidden) {
      body.focus({ preventScroll: true });
      closeGreeting();
      return;
    }
    if (event.target !== body || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const now = performance.now();
    const movingRight = event.key === 'ArrowRight';
    pauseAutonomy(now);
    closeGreeting();
    place(position + (movingRight ? 22 : -22));
    if (!reducedMotion.matches) {
      const walk = movingRight ? right : left;
      startAnimation(walk.slice(0, 4), 10, now);
    }
  }, { signal });

  body.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    suppressClick = false;
    drag = { id: event.pointerId, from: event.clientX, last: event.clientX, offset: event.clientX - position };
    pauseAutonomy(performance.now());
    body.setPointerCapture(event.pointerId);
  }, { signal });

  addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || (!suppressClick && Math.abs(event.clientX - drag.from) < 5)) return;
    suppressClick = true;
    closeGreeting();
    place(event.clientX - drag.offset);
    if (!reducedMotion.matches) {
      startAnimation(event.clientX > drag.last ? right : left, 10, performance.now());
    }
    drag.last = event.clientX;
  }, { signal });

  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = undefined;
    if (suppressClick) startAnimation(idle, 3, performance.now());
  }

  addEventListener('pointerup', endDrag, { signal });
  addEventListener('pointercancel', endDrag, { signal });
  addEventListener('blur', () => {
    if (drag) endDrag({ pointerId: drag.id });
  }, { signal });

  body.addEventListener('click', event => {
    if (suppressClick && event.detail !== 0) return;
    const now = performance.now();
    pauseAutonomy(now);
    sayHello(now, true);
    if (!reducedMotion.matches) {
      startAnimation(idle, 3, now);
      tricks[gesture++ % tricks.length](now);
    }
  }, { signal });

  addEventListener('pointermove', event => {
    if (!mini.hidden && event.pointerType === 'mouse') {
      pointer = { x: event.clientX, y: event.clientY, at: performance.now() };
    }
  }, { passive: true, signal });

  close.addEventListener('click', () => {
    const restoreFocus = mini.contains(document.activeElement);
    listeners.abort();
    closeGreeting();
    stopMotion();
    cancelAnimationFrame(visibilityFrame);
    clearTimeout(visibilityTimeout);
    mini.remove();
    if (restoreFocus) document.querySelector('main').focus({ preventScroll: true });
  }, { signal });

  addEventListener('scroll', scheduleRefresh, { passive: true, signal });
  addEventListener('resize', scheduleRefresh, { signal });
  reducedMotion.addEventListener('change', scheduleRefresh, { signal });
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(visibilityFrame);
    refresh();
  }, { signal });
  refresh();
})();
