// Help: the open issues, the wanted countries and the people who helped. The issues come from GitHub's public API. When it does
// not answer within four seconds, or its limit is reached, the page shows a saved copy (github.json) and says from which day it is.
const REPO = 'vietIT2002/enterprise-admin-ui',
  HOME = `https://github.com/${REPO}`,
  KEY = 'open-issues';
const WAIT = 4000,
  KEEP = 10 * 60_000,
  STEP = 12;
const LOCALE = /^Add an? ([a-z]{2,3}(?:-[A-Z][a-z]{3})?-([A-Z]{2})) locale profile\b/;

/** What the page needs of GitHub's list. A pull request is no issue, but the issue it closes is taken. The saved copy is made with this too. */
export const short = (entries) => {
  const closes = /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?):?\s+#(\d+)/gi;
  const taken = new Set(
    entries.filter((e) => e.pull_request).flatMap((e) => [...`${e.title}\n${e.body ?? ''}`.matchAll(closes)].map((m) => Number(m[1]))),
  );
  return entries
    .filter((e) => !e.pull_request)
    .map((e) => ({
      number: e.number,
      title: e.title,
      labels: e.labels.map((l) => l.name),
      taken: e.assignees.length > 0 || taken.has(e.number),
    }));
};

const page = async (n, signal) => {
  const answer = await fetch(`https://api.github.com/repos/${REPO}/issues?state=open&per_page=100&page=${n}`, { signal });
  if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
  return answer.json();
};

let copy;
const saved = () =>
  (copy ??= fetch(new URL('github.json', import.meta.url)).then((r) => {
    if (!r.ok) throw new Error(`No saved copy: ${r.status}`);
    return r.json();
  }));

export const loadIssues = async () => {
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEY));
    if (Date.now() - Date.parse(kept.date) < KEEP) return { ...kept, live: true };
  } catch {
    /* nothing kept, or the browser blocks storage */
  }
  try {
    const signal = AbortSignal.timeout(WAIT),
      pages = await Promise.all([page(1, signal), page(2, signal)]);
    while (pages.at(-1).length === 100) pages.push(await page(pages.length + 1, signal));
    const now = { list: short(pages.flat()), date: new Date().toISOString() };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(now));
    } catch {
      /* blocked */
    }
    return { ...now, live: true };
  } catch {
    const { issues, date } = await saved();
    return { list: issues, date, live: false };
  }
};

const kindOf = ({ title, labels }) => {
  if (LOCALE.test(title)) return 'lands';
  if (/\bsection to component-libraries\.md/.test(title)) return 'libs';
  if (labels.includes('audit') || labels.includes('scan') || /\bscan\b|\baudit\b(?! log)|eaui-ignore|numeric-align|focus-ring/i.test(title))
    return 'tools';
  return labels.includes('references') || labels.includes('templates') || /\btemplates?\b/i.test(title) ? 'pages' : 'rest';
};
const isFirst = (i) => i.labels.includes('good first issue');

const make = (tag, className, ...inside) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...inside);
  return e;
};
const link = (href, ...inside) => {
  const a = make('a', '', ...inside);
  a.href = href;
  return a;
};
// Titles are text, whatever they hold. Only `code` between back quotes looks different, as on GitHub.
const words = (title) =>
  title
    .split(/`([^`]+)`/)
    .map((part, i) => (i % 2 ? make('code', '', part) : part))
    .filter((part) => part !== '');

const showIssues = ({ list, date, live }) => {
  const box = document.getElementById('issues'),
    said = document.getElementById('said'),
    buttons = [...box.querySelectorAll('.sorts button')],
    rows = box.querySelector('.rows'),
    more = box.querySelector('.more-issues');
  const start = matchMedia('(max-width:719px)').matches ? 5 : 8,
    free = [...list.filter((i) => !i.taken), ...list.filter((i) => i.taken)];
  const of = (kind) => free.filter((i) => kind === 'all' || (kind === 'first' ? isFirst(i) : kindOf(i) === kind));
  let kind = of('first').length ? 'first' : 'all',
    shown = start;
  const row = (i) =>
    make(
      'li',
      '',
      make('span', 'num', `#${i.number}`),
      link(`${HOME}/issues/${i.number}`, ...words(i.title)),
      make('span', 'state', i.taken ? 'Somebody is on it' : kind !== 'first' && isFirst(i) ? 'Good first issue' : ''),
    );
  const draw = () => {
    const l = of(kind),
      left = l.length - shown;
    rows.replaceChildren(...l.slice(0, shown).map(row));
    more.hidden = left <= 0;
    more.textContent = `Show ${Math.min(left, STEP)} more`;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.kind === kind));
    return l.length;
  };
  for (const b of buttons) {
    b.querySelector('b').textContent = of(b.dataset.kind).length;
    b.addEventListener('click', () => {
      kind = b.dataset.kind;
      shown = start;
      const n = draw();
      said.textContent = '';
      said.textContent = `${b.firstChild.textContent.trim()}: ${n} open issue${n === 1 ? '' : 's'}`;
    });
  }
  more.addEventListener('click', () => {
    const first = shown;
    shown += STEP;
    draw();
    rows.children[first].querySelector('a').focus({ preventScroll: true });
  });
  const day = new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  box.querySelector('.when').textContent = live
    ? `Read from GitHub at ${new Date(date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}.`
    : `GitHub did not answer, so this is the list of ${day}.`;
  draw();
  box.querySelector('.none').hidden = true;
  box.querySelector('.board').hidden = false;
  showWanted(list);
};

// A country leaves the list when its issue is closed, and a new one joins it.
const showWanted = (list) => {
  const names = new Intl.DisplayNames('en', { type: 'region' }),
    ul = document.querySelector('.wanted');
  const lands = list
    .filter((i) => LOCALE.test(i.title))
    .map((i) => {
      const [, code, region] = i.title.match(LOCALE);
      return { ...i, code, name: names.of(region) };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
  ul.replaceChildren(
    ...lands.map((i) =>
      make(
        'li',
        '',
        link(`${HOME}/issues/${i.number}`, i.name),
        make('code', '', i.code),
        ...(i.taken ? [make('span', '', 'Somebody is on it')] : []),
      ),
    ),
  );
  if (!lands.length) {
    ul.previousElementSibling.textContent = 'None is asked for at the moment.';
    ul.hidden = true;
  }
};

const showPeople = ({ contributors }) => {
  const box = document.getElementById('people');
  box.append(
    make(
      'ul',
      'names',
      ...contributors.map((c) => {
        const person = make(
          'li',
          '',
          link(`https://github.com/${c.login}`, c.login),
          make('span', '', `${c.merged} pull request${c.merged === 1 ? '' : 's'}`),
        );
        person.dataset.letter = c.login[0].toUpperCase(); // the circle in front of the name
        return person;
      }),
    ),
  );
  box.querySelector('.none').hidden = true;
  box.querySelector('.thanks').hidden = false;
};

/** Fills the part. What cannot be read keeps its plain links to GitHub, without the space that was kept for the list. */
export const mountHelp = () => {
  saved()
    .then(showPeople)
    .catch(() => {});
  return loadIssues()
    .then(showIssues)
    .catch(() => document.getElementById('issues').classList.add('bare'));
};
