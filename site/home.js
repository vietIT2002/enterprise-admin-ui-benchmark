// The home page: copy buttons, the command for the visitor's system, the agent choice, parts that come in when they are first seen.
// The video, the live pages, the two drawings and the issues are files of their own; when one does not load, only its part goes back to what the HTML shows.
const $$ = (q, root = document) => [...root.querySelectorAll(q)],
  root = document.documentElement,
  said = document.getElementById('said');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Buttons that were pressed before the script of their part was there are pressed now, in the same order, unless the visitor has waited too long.
const catchUp = (part) => {
  const { early } = window;
  for (const press of early.filter((p) => p.button.closest(part))) {
    early.splice(early.indexOf(press), 1);
    if (performance.now() - press.at < 4000) press.button.click();
  }
};

// Windows PowerShell or macOS and Linux. The head of the page has already set class "win" from the browser's name.
const showSystem = () => {
  const win = root.classList.contains('win');
  for (const b of $$('.os button')) b.setAttribute('aria-pressed', String((b.dataset.to === 'win') === win));
};
for (const b of $$('.os button'))
  b.addEventListener('click', () => {
    root.classList.toggle('win', b.dataset.to === 'win');
    showSystem();
  });
showSystem();

// Copy. When the browser refuses, the command gets selected and the button says which keys to press.
const keys = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘C' : 'Ctrl+C';
for (const b of $$('.cmd .copy')) {
  const code = b.parentElement.querySelector('code');
  let back;
  b.setAttribute('aria-label', `Copy: ${code.textContent}`);
  const say = (label, message) => {
    b.textContent = label;
    b.setAttribute('aria-label', message);
    said.textContent = '';
    said.textContent = message;
    clearTimeout(back);
    back = setTimeout(() => {
      b.textContent = 'Copy';
      b.setAttribute('aria-label', `Copy: ${code.textContent}`);
    }, 2600);
  };
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      say('Copied', 'Copied to the clipboard');
    } catch {
      const s = getSelection();
      s.removeAllRanges();
      const r = document.createRange();
      r.selectNodeContents(code);
      s.addRange(r);
      say(`Press ${keys}`, `The command is selected. Press ${keys} to copy it`);
    }
  });
}

// One panel per agent.
const agents = $$('input[name=agent]'),
  panels = $$('.agent-panel');
const showAgent = () => {
  const now = agents.find((a) => a.checked)?.value;
  for (const p of panels) p.hidden = p.dataset.agent !== now;
};
for (const a of agents) a.addEventListener('change', showAgent);
showAgent();
addEventListener('pageshow', showAgent); // the browser may put an earlier choice back after a reload

// Parts that come in when they are first seen: the lines of the scan, the squares, the dots of the chart.
$$('#how .out span').forEach((line, i) => line.style.setProperty('--i', i));
if (!calm.matches) {
  const late = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          late.unobserve(e.target);
          requestAnimationFrame(() => e.target.classList.remove('wait'));
        }
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  for (const e of $$('[data-late]')) {
    e.classList.add('wait');
    late.observe(e);
  }
}

// Open issues and the people who helped: read when the visitor comes near that part.
const help = document.getElementById('help');
new IntersectionObserver(
  (seen, me) => {
    if (seen.some((s) => s.isIntersecting)) {
      me.disconnect();
      import('./issues.js').then((m) => m.mountHelp()).catch(() => document.getElementById('issues').classList.add('bare'));
    }
  },
  { rootMargin: '900px 0px' },
).observe(help);

catchUp('.os,.cmd');
for (const [part, load, lost] of [
  ['#video', () => import('./film.js').then((m) => m.mountFilm()), 'no-film'],
  ['#try', () => import('./stage.js').then((m) => m.mountStage()), 'no-stage'],
  ['.states,.more-found', () => import('./how.js').then((m) => m.mountHow()), 'no-how'],
])
  load()
    .then(() => catchUp(part))
    .catch(() => root.classList.add(lost));
