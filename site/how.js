// "What your agent does differently": the small orders list that shows what the recipe asks for, and the dialog in the visitor's colour.
// Without this file both drawings stay as the HTML shows them, and their buttons are hidden.
const STEP = 800; // one state of the tour, in milliseconds; all six take less than five seconds

// What each state looks like, for visitors who cannot see it.
const SAYS = {
  filters: 'A list of overdue orders. Above it, both filters stand as chips that can be removed one by one, followed by Clear all.',
  select:
    'Three rows are ticked, and the box in the header is half ticked. A bar says: 3 selected, with the bulk actions and Select all 1,284 matching.',
  first: 'There are no orders at all. In place of the rows it says: No orders yet, with a button, Create order.',
  none: 'Both filters are still there as chips. In place of the rows it says: No orders match these filters, with a button, Clear filters.',
  loading: 'The filters and the column headers are there, and grey bars stand where the rows will be.',
  error: 'Both filters are still there. In place of the rows it says: Orders could not be loaded, with a button, Retry.',
};

const mountList = () => {
  const list = document.getElementById('mini'),
    words = [...document.querySelectorAll('#recipe [data-show]')],
    buttons = [...document.querySelectorAll('.states button')],
    said = document.getElementById('said');
  let next; // the timer of the tour
  const show = (state) => {
    list.dataset.show = state;
    list.setAttribute('aria-label', SAYS[state]);
    for (const w of words) w.classList.toggle('on', w.dataset.show === state);
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.show === state));
  };

  // Once, when the list is first seen, it goes through all states by itself. Any press ends that.
  const seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      const left = [...Object.keys(SAYS).slice(1), 'filters'];
      const go = () => {
        show(left.shift());
        if (left.length) next = setTimeout(go, STEP);
      };
      next = setTimeout(go, STEP);
    },
    { threshold: 0.7 },
  );
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) seen.observe(list);

  for (const b of buttons)
    b.addEventListener('click', () => {
      seen.disconnect();
      clearTimeout(next);
      show(b.dataset.show);
      said.textContent = '';
      said.textContent = SAYS[b.dataset.show];
    });
};

const mountDialog = () => {
  const box = document.getElementById('yours');
  const paint = () => {
    const tint = box.querySelector('[name=tint]:checked').value,
      edge = `${box.querySelector('[name=edge]:checked').value}px`;
    box.style.setProperty('--tint', tint);
    box.style.setProperty('--edge', edge);
    document.getElementById('tint').textContent = `"${tint}"`;
    document.getElementById('edge').textContent = edge;
  };
  box.addEventListener('change', paint);
  addEventListener('pageshow', paint); // the browser may put an earlier choice back after a reload
  paint();
};

// On a phone what the scan says is longer than the window, so three findings stand there first (home.css).
const mountScan = () => {
  const out = document.querySelector('#how .out');
  document.querySelector('.more-found').addEventListener('click', () => {
    out.classList.add('all');
    out.tabIndex = -1;
    out.focus({ preventScroll: true }); // the button is gone
  });
};

export const mountHow = () => {
  mountList();
  mountDialog();
  mountScan();
};
