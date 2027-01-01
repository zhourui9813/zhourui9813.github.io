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

  const dialog = document.querySelector('.paper-dialog');
  const video = dialog.querySelector('video');
  const errorLink = dialog.querySelector('.video-error');
  const citation = dialog.querySelector('textarea');
  const copy = dialog.querySelector('.copy-citation');
  const resources = dialog.querySelector('.player-links');
  let origin, closing, feedback;

  // Scale around the video so it travels between the two matching frames.
  function transition(reverse) {
    if (reduced.matches || !dialog.animate) return;
    const frame = video.getBoundingClientRect();
    const thumb = origin.getBoundingClientRect();
    const panel = dialog.getBoundingClientRect();
    const scale = thumb.width / frame.width;
    const dx = thumb.left - panel.left - (frame.left - panel.left) * scale;
    const dy = thumb.top - panel.top - (frame.top - panel.top) * scale;
    return dialog.animate([
      { transform: `translate(${dx}px,${dy}px) scale(${scale})`, opacity: 0 },
      { transform: 'none', opacity: 1 }
    ], {
      direction: reverse ? 'reverse' : 'normal',
      duration: reverse ? 180 : 260,
      easing: reverse ? 'ease-in' : 'cubic-bezier(.2,.7,.2,1)'
    });
  }

  function expand(demo, button) {
    stop();
    origin = demo;
    const paper = demo.closest('.publication');
    dialog.querySelector('.project-name').textContent = demo.querySelector('.demo-toggle').dataset.name;
    dialog.querySelector('.conference').textContent = paper.querySelector('.conference').textContent;
    dialog.querySelector('h2').textContent = paper.querySelector('h3').textContent;
    resources.replaceChildren(...Array.from(paper.querySelectorAll('.links a'), a => a.cloneNode(true)), copy);
    citation.value = demo.querySelector('.citation').content.textContent.trim();
    citation.hidden = true;
    copy.textContent = 'Copy BibTeX';
    errorLink.hidden = true;
    errorLink.href = button.dataset.video;
    video.poster = demo.querySelector('source').srcset;
    video.src = button.dataset.video;
    dialog.showModal();
    dialog.scrollTop = 0;
    transition(false);
    video.play().catch(() => {}); // Native controls remain available if autoplay is limited.
  }

  async function close() {
    if (closing || !dialog.open) return;
    closing = true;
    video.pause();
    clearTimeout(feedback);
    await transition(true)?.finished.catch(() => {});
    dialog.close();
    video.removeAttribute('src');
    video.load();
    closing = false;
  }

  video.addEventListener('error', () => {
    if (dialog.open) errorLink.hidden = false;
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) close();
  });
  dialog.querySelector('.player-close').addEventListener('click', close);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.value);
      copy.textContent = '✓ Copied';
      clearTimeout(feedback);
      feedback = setTimeout(() => copy.textContent = 'Copy BibTeX', 1800);
    } catch {
      citation.hidden = false;
      citation.focus();
      citation.select();
    }
  });

  for (const demo of document.querySelectorAll('.paper-box-image')) {
    const button = demo.querySelector('button');
    const expandButton = demo.querySelector('.demo-expand');
    if (expandButton && dialog.showModal) {
      expandButton.hidden = false;
      expandButton.addEventListener('click', () => expand(demo, expandButton));
    }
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
    if (document.hidden) {
      stop();
      video.pause();
    }
  });
})();
