// The parts of the top bar that work on every page: the switch between day and night, and the "Menu" button for windows under 900 px.

// Day and night. The head of the page has already set data-theme, from the saved choice or from the setting of the system.
{
  const root = document.documentElement,
    button = document.getElementById('theme'),
    colour = document.querySelector('meta[name=theme-color]'),
    dark = matchMedia('(prefers-color-scheme:dark)'),
    calm = matchMedia('(prefers-reduced-motion:reduce)');
  let now = root.dataset.theme;

  const system = () => (dark.matches ? 'dark' : 'light');
  const chosen = () => {
    try {
      return ['light', 'dark'].find((t) => t === localStorage.getItem('theme'));
    } catch {
      return undefined; // storage is blocked
    }
  };
  // A choice that equals the setting of the system is forgotten, so that the page follows the system again.
  const keep = (theme) => {
    try {
      if (theme === system()) localStorage.removeItem('theme');
      else localStorage.setItem('theme', theme);
    } catch {
      /* storage is blocked: the choice holds for this page */
    }
  };
  const paint = () => {
    root.dataset.theme = now;
    button.setAttribute('aria-checked', String(now === 'dark'));
    colour.content = getComputedStyle(root).getPropertyValue('--deep').trim();
  };
  const turn = (theme) => {
    if (theme === now) return;
    now = theme;
    if (calm.matches || !document.startViewTransition) return paint();
    const fade = document.startViewTransition(paint);
    for (const p of [fade.ready, fade.finished]) p.catch(() => {}); // a second press ends the first fade early
  };
  const follow = () => turn(chosen() ?? system());

  paint();
  button.addEventListener('click', () => {
    const theme = now === 'dark' ? 'light' : 'dark';
    keep(theme);
    turn(theme);
  });
  dark.addEventListener('change', follow);
  addEventListener('storage', (e) => {
    if (e.key === 'theme' || e.key === null) follow();
  });
  addEventListener('pageshow', (e) => {
    if (e.persisted) follow();
  });
}

// The menu.
{
  // Scrolling is smooth only once a visitor does something. While a page loads, a smooth jump to a # address would
  // aim at a place that still moves.
  for (const type of ['pointerdown', 'keydown'])
    addEventListener(type, () => document.documentElement.classList.add('smooth'), { once: true, capture: true });
  const button = document.getElementById('menu'),
    links = document.getElementById('links');
  const set = (open) => {
    button.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
  };
  const isOpen = () => links.classList.contains('open');
  button.addEventListener('click', () => set(!isOpen()));
  links.addEventListener('click', (e) => {
    if (e.target.closest('a')) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      set(false);
      button.focus();
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (isOpen() && !e.target.closest('.bar')) set(false);
  });
}
