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
