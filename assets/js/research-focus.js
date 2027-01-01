// Keep the mobile illustration only when it costs no extra lines of text.
(() => {
  const focus = document.querySelector('.research-focus');
  if (!focus || !('ResizeObserver' in window) || !CSS.supports('shape-outside', 'inset(0)')) return;

  function fitArt() {
    focus.classList.remove('has-compact-art');
    focus.style.removeProperty('--copy-height');
    const style = getComputedStyle(focus);
    if (!style.getPropertyValue('--compact-art')) return;

    const height = focus.getBoundingClientRect().height;
    const copyHeight = height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    focus.style.setProperty('--copy-height', copyHeight + 'px');
    focus.classList.add('has-compact-art');
    if (focus.getBoundingClientRect().height > height) {
      focus.classList.remove('has-compact-art');
      focus.style.removeProperty('--copy-height');
    }
  }

  document.fonts.ready.then(() => new ResizeObserver(fitArt).observe(focus));
})();

// The static SVG stays in place until its interactive copy is ready.
(async () => {
  const focus = document.querySelector('.research-focus[data-art]');
  if (!focus || !CSS.supports('selector(:has(*))')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const response = await fetch(focus.dataset.art).catch(() => null);
  if (!response?.ok) return;
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').querySelector('svg');
  if (!svg) return;
  const robot = document.createElement('button');
  robot.className = 'g1';
  robot.type = 'button';
  robot.setAttribute('aria-label', 'Say hello to the G1 robot');
  svg.setAttribute('aria-hidden', 'true');
  svg.querySelector('title')?.remove();
  robot.append(svg);
  focus.after(robot);

  let reset;
  robot.addEventListener('click', () => {
    clearTimeout(reset);
    robot.classList.add('happy');
    reset = setTimeout(() => robot.classList.remove('happy'), 1600);
  });
  const gaze = svg.querySelector('.gaze');
  const card = focus.parentElement;
  card.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    const box = robot.getBoundingClientRect();
    const dx = event.clientX - box.left - box.width * 0.42;
    const dy = event.clientY - box.top - box.height * 0.4;
    const radius = Math.max(box.width / 2, Math.hypot(dx, dy), 1);
    gaze.setAttribute('transform', 'translate(' + 3 * dx / radius + ' ' + 2 * dy / radius + ')');
  });
  const center = () => gaze.removeAttribute('transform');
  card.addEventListener('pointerleave', center);
  reduced.addEventListener('change', center);
})();
