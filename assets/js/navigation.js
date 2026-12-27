(() => {
  const nav = document.querySelector('.masthead nav');
  if (!nav) return;

  const toggle = nav.querySelector('.menu-toggle');
  const links = [...nav.querySelectorAll('#site-links a')];
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const close = () => toggle.setAttribute('aria-expanded', 'false');

  nav.classList.add('has-menu');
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

  const sections = links.map(link => ({
    link, anchor: document.getElementById(link.hash.slice(1))
  })).filter(({ anchor }) => anchor);
  if (!sections.length) return;

  // The sticky navigation can wrap when readers enlarge text.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty('--masthead-height', nav.offsetHeight + 'px');
    }).observe(nav);
  }

  let current;
  function updateSection() {
    const top = nav.offsetHeight + 1;
    let active = sections[0];
    for (const section of sections) {
      if (section.anchor.getBoundingClientRect().top <= top) active = section;
    }
    // The last few headings can share a scroll position on tall screens.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      active = sections.find(({ link, anchor }) =>
        link.hash === location.hash && anchor.getBoundingClientRect().top >= top - 1
      ) || sections[sections.length - 1];
    }
    if (active.link === current) return;
    if (current) current.removeAttribute('aria-current');
    current = active.link;
    current.setAttribute('aria-current', 'location');
  }

  window.addEventListener('scroll', updateSection, { passive: true });
  window.addEventListener('resize', updateSection);
  window.addEventListener('hashchange', updateSection);
  window.addEventListener('load', updateSection);
  updateSection();
})();
