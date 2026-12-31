// The skill's audit, run inside the two live pages. stage.js loads this file when a visitor chooses "Run the audit".
// The script is the one of version 0.7.0, which gave the scores on the benchmark page. The names of the rules are the same there.
const LABEL = {
  'text-contrast': 'Low contrast',
  'uppercase-text': 'ALL-CAPS text',
  'radius-scale': 'Too many corner radii',
  'table-row-two-line': 'Two-line rows',
  'surface-shadow': 'Drop shadow on a panel',
  'font-size-base': 'Body text size',
  'single-primary-action': 'More than one primary button',
  'contact-link': 'Email or phone is not a link',
  'table-above-fold': 'Table below the fold',
};
const COST = { error: 10, warn: 4 };
const el = (tag, className, ...inside) => {
  const e = Object.assign(document.createElement(tag), { className });
  e.append(...inside);
  return e;
};
const script = (d) =>
  new Promise((ok, fail) => {
    if (d.defaultView.enterpriseAdminAudit) return ok();
    const src = new URL('skills/enterprise-admin-ui/scripts/audit.js', document.baseURI).href;
    d.head.append(Object.assign(d.createElement('script'), { src, onload: ok, onerror: fail }));
  });

export async function audit(pane, { step, glide }) {
  const d = pane.page,
    out = pane.result(),
    place = (e) => e.getBoundingClientRect();
  if (
    await step(
      script(d).then(
        () => false,
        () => true,
      ),
    )
  ) {
    out.replaceChildren(el('p', 'says', 'The audit did not load. Check your connection, then run it again.'));
    return;
  }
  const t0 = performance.now(),
    report = d.defaultView.enterpriseAdminAudit({ pageType: 'list' }),
    ms = Math.max(1, Math.round(performance.now() - t0));
  const found = report.violations.map((v) => ({
    ...v,
    places: v.examples.map((e) => e.selector && d.querySelector(e.selector)).filter(Boolean),
  }));

  // The boxes on the page: all of them, or those of one finding.
  const draw = (only) =>
    pane.boxes.replaceChildren(
      ...found
        .filter((v) => !only || v === only)
        .flatMap((v) =>
          v.places
            .filter((e) => e.isConnected)
            .map((e) => {
              const r = place(e),
                b = el('div', `box ${v.severity}`);
              b.dataset.rule = v.rule;
              Object.assign(b.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
              return b;
            }),
        ),
    );
  let chosen = null,
    scrolled = null;
  const root = d.scrollingElement;
  const press = async (v) => {
    chosen = v;
    for (const b of out.querySelectorAll('button')) b.setAttribute('aria-pressed', String(v?.rule === b.dataset.rule));
    pane.free = v && (() => press(null));
    const near = v?.places.filter((e) => e.isConnected) || [];
    if (!near.length) {
      if (scrolled !== null) root.scrollTo({ top: scrolled, behavior: 'instant' });
      scrolled = null;
      draw();
      return pane.look(null);
    }
    scrolled ??= root.scrollTop;
    await pane.bring(near[0]);
    if (chosen !== v) return;
    draw(v);
    const part = near.map(place).reduce(
      (a, r) => {
        const all = [Math.min(a[0], r.left), Math.min(a[1], r.top), Math.max(a[2], r.right), Math.max(a[3], r.bottom)];
        return all[2] - all[0] <= pane.view.clientWidth - 48 && all[3] - all[1] <= pane.view.clientHeight - 48 ? all : a;
      },
      (({ left, top, right, bottom }) => [left, top, right, bottom])(place(near[0])),
    );
    pane.look(part);
  };

  const rows = found.map((v) => {
    const [e] = v.examples,
      row = el(
        v.places.length ? 'button' : 'div',
        'finding',
        el('b', '', LABEL[v.rule] || v.rule.replace(/-/g, ' ')),
        el('span', '', `${v.count} ${v.count === 1 ? 'place:' : 'places, e.g.'} ${e.actual}, expected ${e.expected}`),
        el('i', '', `−${COST[v.severity]}`),
      );
    row.dataset.rule = v.rule;
    if (v.places.length) {
      row.type = 'button';
      row.setAttribute('aria-pressed', 'false');
      row.addEventListener('click', () => press(chosen === v ? null : v));
    }
    return el('li', '', row);
  });
  out.replaceChildren(
    el('p', 'says score', el('strong', '', String(report.score)), ` of 100, measured in ${ms} ms`),
    rows.length ? el('ul', '', ...rows) : el('p', 'none', 'No broken rule that this audit can measure.'),
  );

  draw();
  const line = el('div', 'line'),
    all = [...pane.boxes.children];
  pane.boxes.append(line);
  await step(
    glide(1300, (k) => {
      line.style.top = `${k * 900}px`;
      for (const b of all) b.hidden = parseFloat(b.style.top) > k * 900 && k < 1;
    }),
  );
  line.remove();
}
