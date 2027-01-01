// One floating preview outside the scrolling profile and the News timeline.
(() => {
  const tip = document.createElement('div');
  tip.id = 'link-preview';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.body.append(tip);
  let active, timer;

  function hide() {
    clearTimeout(timer);
    active?.removeAttribute('aria-describedby');
    active = null;
    tip.hidden = true;
  }

  function position() {
    if (!active) return;
    const anchor = active.getBoundingClientRect();
    const header = document.querySelector('.masthead').getBoundingClientRect().bottom;
    const gap = parseFloat(getComputedStyle(tip).getPropertyValue('--gap'));
    const news = active.closest('.news-list');
    const row = news?.getBoundingClientRect();
    const edge = news && Math.max(...Array.from(news.querySelectorAll('strong'),
      el => el.getBoundingClientRect().right));
    if (news) tip.style.setProperty('--room', (row.right - edge - gap * 2) + 'px');

    const { width, height } = tip.getBoundingClientRect();
    const top = header + gap;
    const right = document.documentElement.clientWidth - width - gap;
    const bottom = innerHeight - height - gap;
    if (bottom < top || anchor.bottom <= header || anchor.top >= innerHeight) return hide();

    // Keep the news preview in the empty column and contact tips over the profile.
    let x = anchor.left + (anchor.width - width) / 2;
    let y = anchor.top - gap - height;
    if (news && row.right - width >= edge + gap) {
      x = row.right - width;
      y = row.top + (row.height - height) / 2;
    } else {
      if (y < top) y = anchor.bottom + gap;
      if (y > bottom) return hide();
    }
    tip.style.left = Math.min(right, Math.max(gap, x)) + 'px';
    tip.style.top = Math.min(bottom, Math.max(top, y)) + 'px';
  }

  function show(link) {
    hide();
    tip.className = link.dataset.summary ? 'news-preview' : 'contact-tip';
    if (link.dataset.summary) {
      const project = [...document.querySelectorAll('.publication .link-project')]
        .find(a => a.href === link.href)?.closest('.publication');
      if (!project) return;
      const image = new Image();
      image.src = project.querySelector('source').srcset;
      image.alt = '';
      const title = document.createElement('strong');
      title.textContent = link.textContent;
      const venue = document.createElement('span');
      venue.textContent = project.querySelector('.conference').textContent;
      const summary = document.createElement('p');
      summary.textContent = link.dataset.summary;
      const details = document.createElement('div');
      details.append(title, venue, summary);
      tip.replaceChildren(image, details);
    } else {
      tip.textContent = link.dataset.tip;
    }
    active = link;
    tip.hidden = false;
    link.setAttribute('aria-describedby', tip.id);
    position();
  }

  function leave() {
    clearTimeout(timer);
    timer = setTimeout(hide, 220);
  }
  for (const link of document.querySelectorAll('.news-list a[data-summary], .profile-links a[data-tip]')) {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hide();
      timer = setTimeout(() => show(link), 230);
    });
    link.addEventListener('pointerleave', leave);
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) show(link);
    });
    link.addEventListener('blur', hide);
    link.addEventListener('click', hide);
  }
  tip.addEventListener('pointerenter', () => clearTimeout(timer));
  tip.addEventListener('pointerleave', leave);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide();
  });
  window.addEventListener('scroll', position, true);
  window.addEventListener('resize', position);
  document.addEventListener('pointerdown', event => {
    if (!tip.contains(event.target)) hide();
  });
})();
