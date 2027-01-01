(() => {
  const nav = document.querySelector('.masthead nav');
  if (!nav) return;

  const toggle = nav.querySelector('.menu-toggle');
  const links = [...nav.querySelectorAll('#site-links a')];
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const close = () => toggle.setAttribute('aria-expanded', 'false');

  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', !isOpen()));
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      close();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (isOpen() && !toggle.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (isOpen() && !nav.contains(event.target)) close();
  });
  window.addEventListener('resize', () => {
    if (!toggle.offsetWidth) close();
  });

  // CSS uses the measured masthead for anchors and the sticky profile.
  const header = nav.closest('.masthead');
  function syncLayout() {
    const height = header.offsetHeight;
    document.documentElement.style.setProperty('--masthead-height', height + 'px');
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(syncLayout).observe(header);
  }
  window.addEventListener('resize', syncLayout);
  syncLayout();

  const sections = links.map(link => ({
    link, anchor: document.getElementById(link.hash.slice(1))
  })).filter(({ anchor }) => anchor);
  if (!sections.length) return;

  let current;
  const list = nav.querySelector('#site-links');
  function alignIndicator() {
    if (!current || toggle.offsetWidth) return;
    const box = current.getBoundingClientRect();
    list.style.setProperty('--marker-left', (box.left - list.getBoundingClientRect().left) + 'px');
    list.style.setProperty('--marker-width', box.width + 'px');
    list.classList.add('has-marker');
  }

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(alignIndicator);
    links.forEach(link => observer.observe(link));
  }
  window.addEventListener('resize', alignIndicator);

  function updateSection() {
    // Include the masthead rule and allow for fractional scroll rounding.
    const top = header.getBoundingClientRect().bottom + 1;
    let active = sections[0];
    for (const section of sections) {
      if (section.anchor.getBoundingClientRect().top <= top) active = section;
    }
    // The last few headings can share a scroll position on tall screens.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      active = sections.find(({ link, anchor }) =>
        link.hash === location.hash && anchor.getBoundingClientRect().top >= top - 3
      ) || sections[sections.length - 1];
    }
    if (active.link === current) return;
    if (current) current.removeAttribute('aria-current');
    current = active.link;
    current.setAttribute('aria-current', 'location');
    alignIndicator();
  }

  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  window.addEventListener('hashchange', updateSection);
  window.addEventListener('load', updateSection);
  updateSection();
})();
