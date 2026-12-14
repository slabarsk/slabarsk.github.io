(() => {
  const mini = document.querySelector('.mini');
  const body = mini.querySelector('.mini-body');
  const sprite = mini.querySelector('.mini-sprite');
  const bubble = mini.querySelector('.mini-bubbles');
  const close = mini.querySelector('.mini-close');
  const intro = document.querySelector('.intro');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  const idle = [[0, 0]];
  const row = (index, columns) => columns.map(column => [column, index]);
  const walkRight = row(1, [0, 1, 2, 3, 4, 5, 6, 7]);
  const walkLeft = row(2, [0, 1, 2, 3, 4, 5, 6, 7]);
  const actions = [
    row(3, [0, 1, 2, 3, 1, 2, 3, 0]),
    row(4, [0, 1, 2, 3, 4]),
    row(7, [5, 4, 0, 1, 2, 3, 0, 1, 2, 3, 4, 5]),
    row(6, [0, 1, 2, 3, 3, 4, 5])
  ];

  let position;
  let action = 0;
  let drag;
  let ignoreClick = false;
  let animationTimer;
  let revealTimer = 0;

  function draw([column, frameRow]) {
    const { width, height } = sprite.getBoundingClientRect();
    sprite.style.backgroundPosition = `${-column * width}px ${-frameRow * height}px`;
  }

  function animate(frames) {
    clearInterval(animationTimer);
    draw(frames[0]);
    if (motion.matches || frames.length < 2) return;
    let index = 1;
    animationTimer = setInterval(() => {
      if (index < frames.length) draw(frames[index++]);
      else {
        clearInterval(animationTimer);
        draw(idle[0]);
      }
    }, 105);
  }

  function place(x) {
    const width = mini.offsetWidth;
    const viewport = document.documentElement.clientWidth;
    position = Math.max(4, Math.min(viewport - width - 4, x));
    mini.style.transform = `translateX(${position}px)`;
    const center = position + width / 2;
    const bubbleCenter = Math.max(96, Math.min(viewport - 96, center));
    bubble.style.marginLeft = `${bubbleCenter - center}px`;
  }

  function setGreeting(visible) {
    bubble.hidden = !visible;
    body.setAttribute('aria-expanded', String(visible));
  }

  function updateVisibility() {
    const show = intro.getBoundingClientRect().bottom <= innerHeight * .55;
    if (show === !mini.hidden) return;
    mini.hidden = !show;
    if (show) {
      place(position ?? document.documentElement.clientWidth - mini.offsetWidth - 20);
      draw(idle[0]);
    } else {
      clearInterval(animationTimer);
      setGreeting(false);
    }
  }

  function scheduleVisibility() {
    if (revealTimer) return;
    revealTimer = requestAnimationFrame(() => {
      revealTimer = 0;
      updateVisibility();
    });
  }

  function resize() {
    if (!mini.hidden) {
      place(position);
      draw(idle[0]);
    }
    scheduleVisibility();
  }

  body.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      setGreeting(false);
      return;
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const right = event.key === 'ArrowRight';
    place(position + (right ? 24 : -24));
    animate(right ? walkRight : walkLeft);
  });

  body.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    ignoreClick = false;
    drag = { id: event.pointerId, x: event.clientX, offset: event.clientX - position };
    body.setPointerCapture(event.pointerId);
  });
  body.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || Math.abs(event.clientX - drag.x) < 5) return;
    ignoreClick = true;
    place(event.clientX - drag.offset);
    draw(event.clientX > drag.x ? walkRight[2] : walkLeft[2]);
    drag.x = event.clientX;
    setGreeting(false);
  });
  body.addEventListener('lostpointercapture', () => {
    drag = undefined;
    draw(idle[0]);
  });

  body.addEventListener('click', event => {
    if (ignoreClick && event.detail !== 0) return;
    setGreeting(!event.detail ? bubble.hidden : true);
    animate(actions[action % actions.length]);
    action++;
  });

  function stopAnimation() {
    clearInterval(animationTimer);
    if (!mini.hidden) draw(idle[0]);
  }

  close.addEventListener('click', () => {
    const restoreFocus = mini.contains(document.activeElement);
    stopAnimation();
    removeEventListener('scroll', scheduleVisibility);
    removeEventListener('resize', resize);
    motion.removeEventListener('change', stopAnimation);
    cancelAnimationFrame(revealTimer);
    mini.remove();
    if (restoreFocus) {
      const main = document.querySelector('main');
      main.focus({ preventScroll: true });
    }
  });

  addEventListener('scroll', scheduleVisibility, { passive: true });
  addEventListener('resize', resize);
  motion.addEventListener('change', stopAnimation);
  updateVisibility();
})();
