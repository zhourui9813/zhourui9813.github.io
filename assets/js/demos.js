// Keep a still cover until a reader pauses the pointer over a demo or plays it.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(any-hover: hover)');
  let playing;
  let pending;
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.target === playing) stop();
    }
  });

  function show(demo, animate) {
    const button = demo.querySelector('button');
    demo.querySelector('source').media = animate ? 'not all' : 'all';
    button.querySelector('i').className = animate ? 'fas fa-pause' : 'fas fa-play';
    button.setAttribute('aria-label', (animate ? 'Show still image for ' : 'Play ') + button.dataset.name + ' demo');
  }

  function stop() {
    clearTimeout(pending);
    if (!playing) return;
    show(playing, false);
    playing = null;
  }

  function play(demo) {
    stop();
    playing = demo;
    show(demo, true);
  }

  for (const demo of document.querySelectorAll('.paper-box-image')) {
    const button = demo.querySelector('button');
    show(demo, false);
    button.hidden = false;
    button.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !hover.matches || reduced.matches ||
          navigator.connection?.saveData || playing === demo) return;
      // Crossing the image while scrolling should not start a large download.
      clearTimeout(pending);
      pending = setTimeout(() => play(demo), 150);
    });
    button.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(pending);
      if (playing === demo) stop();
    });
    button.addEventListener('click', () => playing === demo ? stop() : play(demo));
    demo.querySelector('img').addEventListener('error', () => {
      if (playing === demo) {
        stop();
        button.hidden = true;
      }
    });
    if (observer) observer.observe(demo);
  }
  reduced.addEventListener('change', stop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
})();
