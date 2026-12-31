// The two live pages: loads them, shows a task in both with a drawn hand, and follows a visitor who uses them.
// The steps of the tasks are in tasks.js; every text about them stands in index.html.
import { TASKS } from './tasks.js';

const PAGE = { w: 1440, h: 900 },
  STOP = Symbol('stopped'),
  KEPT = ['rooms-extra', 'catalog-categories-expanded'];
const wide = matchMedia('(min-width:1088px)'),
  calm = matchMedia('(prefers-reduced-motion:reduce)'),
  saving = Boolean(navigator.connection?.saveData);
const $ = (q, from = document) => from.querySelector(q),
  $$ = (q, from = document) => [...from.querySelectorAll(q)];
const make = (tag, className, html = '') => Object.assign(document.createElement(tag), { className, innerHTML: html });
const rest = (ms) => new Promise((ok) => setTimeout(ok, ms)),
  clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const soon = async (look, ms) => {
  for (const end = Date.now() + ms; ;) {
    const v = look();
    if (v || Date.now() > end) return v || null;
    await rest(40);
  }
};
const seen = (e) => {
  const r = e.getBoundingClientRect();
  return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility === 'visible';
};
const find = (d, target) => {
  const got = [target].flat().map((t) => (typeof t === 'string' ? $$(t, d).find(seen) : t(d)));
  return got.every(Boolean) && got;
};
const around = (list) => {
  const r = list.map((e) => e.getBoundingClientRect());
  return [
    Math.min(...r.map((b) => b.left)),
    Math.min(...r.map((b) => b.top)),
    Math.max(...r.map((b) => b.right)),
    Math.max(...r.map((b) => b.bottom)),
  ];
};
const ease = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
const glide = (ms, step) =>
  new Promise((ok) => {
    let t0;
    const tick = (t) => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / ms);
      step(ease(k));
      if (k < 1) requestAnimationFrame(tick);
      else ok();
    };
    if (calm.matches) {
      step(1);
      ok();
    } else requestAnimationFrame(tick);
  });

const stage = $('#stage'),
  said = $('#said'),
  showButton = $('#show');
let task = TASKS[0],
  side = 'without',
  show = null,
  touched = false; // `show` is the running show, `touched` means that the visitor has begun
const scaled = () => wide.matches || task.id === 'audit'; // the page keeps its 1440 × 900 pixels, or it has the size of its place

class Pane {
  constructor(el) {
    this.el = el;
    this.side = el.dataset.side;
    this.view = $('.view', el);
    this.result = () => $(`.task[data-task=${task.id}] .res.${this.side}`);
    this.world = make('div', 'world');
    this.spot = make('div', 'spot');
    this.boxes = make('div', 'boxes');
    this.note = make('div', 'note', '<p></p><button class="btn" type="button">Try again</button>');
    this.hand = make(
      'div',
      'hand',
      '<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2v17.6l4.7-4.3 3 6.9 3.3-1.4-3-6.8h6.4z" fill="#0a2540" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    );
    this.world.append(this.spot, this.boxes);
    this.view.append(this.world, this.hand, this.note);
    this.cam = { x: 0, y: 0, w: PAGE.w };
    this.at = { x: 0, y: 0 };
    this.zoom = $('.zoom', el);
    $('button', this.note).addEventListener('click', () => {
      this.need().catch(() => {});
    });
    this.zoom.addEventListener('click', () => {
      touched = true;
      stop();
      if (this.near) {
        this.free?.();
        this.base = null;
        this.look(null);
      } else {
        this.base = this.place;
        this.look(this.poi?.isConnected && seen(this.poi) ? around([this.poi]) : task.near[this.side]);
      }
    });
    this.view.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') stop();
    });
    this.view.addEventListener('click', stop);
    new ResizeObserver(() => {
      this.fit();
    }).observe(this.view);
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && this.frame) this.hold(true);
    }).observe(this.view);
  }
  get page() {
    return this.frame?.contentDocument;
  }
  // Where the camera starts: near the place of the task, so that its words can be read. The audit is about the whole page.
  // `base` is where it goes back to when nothing on the page asks for it: this place, or nothing after "Whole page".
  get place() {
    return task.id === 'audit' ? null : task.near[this.side];
  }

  // Loading. A new frame loads behind the old one and takes its place when its page is ready.
  need() {
    if (this.for !== task || !this.fresh) {
      if (this.part && this.for !== task) this.look(null);
      this.for = task;
      this.fresh = true;
      this.loaded = this.load(task);
      this.loaded.catch((e) => {
        if (e !== STOP) this.fresh = false;
      });
    }
    return this.loaded;
  }
  async load(wanted) {
    this.next?.remove();
    for (const k of KEPT)
      try {
        localStorage.removeItem(k);
      } catch {
        /* storage is switched off */
      }
    const f = make('iframe', '');
    this.next = f;
    f.title = `${wanted.name}, built ${this.side} the skill`;
    f.src = `try/${wanted.pair}-${this.side}.html`;
    this.tell('busy', 'Loading the page…');
    let failed = false;
    f.addEventListener('load', () => {
      if (f.contentDocument?.getElementById) this.tame(f);
      else failed = true;
    });
    this.world.prepend(f);
    const ok = await soon(
      () =>
        failed ||
        this.next !== f ||
        (f.contentDocument?.readyState === 'complete' &&
          f.contentDocument.URL !== 'about:blank' &&
          find(f.contentDocument, wanted.ready[this.side])),
      9000,
    );
    if (this.next !== f) throw STOP;
    this.next = null;
    if (!ok || failed) {
      f.remove();
      this.frame?.remove();
      this.frame = null;
      this.tell('failed', 'This page did not load.');
      throw new Error(`${f.src} did not load`);
    }
    this.frame?.remove();
    this.frame = f;
    f.className = 'ready';
    this.tell('');
    this.poi = this.wanted = null;
    this.used = this.down = false;
    this.wipe();
    this.hold(true);
    this.base = this.place;
    this.look(this.base);
  }
  tell(state, text = '') {
    this.view.dataset.state = state;
    $('p', this.note).textContent = text;
  }

  // The page inside keeps its hands off the page around it: no question on leaving, no new address, no step for the Back button, no focus during a show.
  tame(f) {
    const w = f.contentWindow,
      d = f.contentDocument,
      focus = w.HTMLElement.prototype.focus,
      pane = this;
    d.head.append(
      Object.assign(d.createElement('style'), {
        textContent:
          'html{scrollbar-width:none}html::-webkit-scrollbar{display:none}html.hold,.hold [data-hold]{overflow-y:hidden!important;scrollbar-gutter:stable}',
      }),
    );
    Object.defineProperties(w.BeforeUnloadEvent.prototype, { preventDefault: { value() {} }, returnValue: { get: () => '', set() {} } });
    w.history.pushState = w.history.replaceState;
    w.addEventListener('submit', (e) => {
      if (e.target.method !== 'dialog') e.preventDefault();
    });
    d.addEventListener(
      'click',
      (e) => {
        const a = e.target.closest?.('a[href]'),
          to = a?.getAttribute('href');
        if (!a) return;
        e.preventDefault();
        if (/^#./.test(to)) d.getElementById(to.slice(1))?.focus();
      },
      true,
    );
    w.HTMLElement.prototype.focus = function (o) {
      if (show) pane.wanted = this;
      else focus.call(this, o);
    };
    const by = (e) => {
      if (!e.isTrusted) return;
      touched = this.used = true;
      this.keys = /^key/.test(e.type) || (this.keys && e.type === 'click'); // Enter on a button also sends a click
      this.fresh = false;
      this.wipe();
      if (e.type === 'pointerdown') {
        this.wanted = null;
        this.tap = { x: e.clientX, y: e.clientY };
        this.down = true;
      } else if (/^pointer/.test(e.type)) this.down = false;
      else this.hold(false);
      this.follow();
    };
    for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'click', 'keydown', 'keyup']) d.addEventListener(type, by, true);
    d.addEventListener('focusin', () => {
      const to = this.wanted;
      this.wanted = null;
      if (to && seen(to)) to.focus();
      this.follow();
    });
    d.addEventListener('focusout', () => this.follow());
    new w.MutationObserver(() => this.follow()).observe(d.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['open', 'hidden', 'class', 'style'],
    });
  }
  // Until the visitor clicks or types in a page, the wheel and a swipe belong to the home page.
  hold(on) {
    const d = this.page;
    if (on)
      for (const e of $$('body *', d))
        if (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.dataset.hold = '';
    d.documentElement.classList.toggle('hold', on);
  }

  // The camera shows a part of the 1440 × 900 page, `w` pixels wide. On a narrow window the page has the size of its place, except for the audit.
  get near() {
    return (this.aim || this.cam).w < PAGE.w - 1;
  }
  shot(part, tap) {
    if (!scaled()) return { x: 0, y: 0, w: this.view.clientWidth };
    if (!part) return { x: 0, y: 0, w: PAGE.w };
    const [l, t, r, b] = part,
      ratio = PAGE.h / PAGE.w,
      pad = 24,
      w = Math.max(this.view.clientWidth, r - l + 2 * pad, (b - t + 2 * pad) / ratio);
    if (w > PAGE.w / 1.15) return this.shot(null);
    const h = w * ratio,
      now = this.cam,
      put = (a, z, size, was, all, at) => {
        const mid = (a + z - size) / 2,
          slack = Math.max(0, (size - (z - a)) / 2 - pad),
          want = at === undefined ? mid : at - ((at - was) * size) / (now.w * (all === PAGE.h ? ratio : 1));
        return clamp(clamp(want, mid - slack, mid + slack), 0, all - size);
      };
    return { x: Math.round(put(l, r, w, now.x, PAGE.w, tap?.x)), y: Math.round(put(t, b, h, now.y, PAGE.h, tap?.y)), w };
  }
  paint() {
    const { x, y, w } = this.cam,
      s = this.view.clientWidth / w;
    this.world.style.transform = scaled() ? `scale(${s}) translate(${-x}px,${-y}px)` : '';
    this.world.style.setProperty('--s', s);
    this.hand.style.transform = `translate(${(this.at.x - x) * s}px,${(this.at.y - y) * s}px)`;
  }
  fit() {
    this.flight = null;
    this.world.classList.remove('moving');
    this.cam = this.shot(this.part);
    this.aim = null;
    this.paint();
    this.name();
  }
  name() {
    this.zoom.textContent = this.near ? 'Whole page' : 'Zoom in';
  }
  async look(part, tap) {
    const from = { ...this.cam },
      to = this.shot(part, tap),
      flight = (this.flight = {});
    this.part = part;
    this.aim = to;
    this.name();
    this.world.classList.toggle('moving', to.x !== from.x || to.y !== from.y || to.w !== from.w);
    if (!this.world.classList.contains('moving')) return;
    await glide(700, (k) => {
      if (this.flight === flight) {
        for (const a of ['x', 'y', 'w']) this.cam[a] = from[a] + (to[a] - from[a]) * k;
        this.paint();
      }
    });
    if (this.flight === flight) this.world.classList.remove('moving');
  }
  // Scrolls inside the page until the element can be seen, never the page around it.
  async bring(target) {
    const e = target.startContainer || target,
      d = this.page,
      moves = [];
    for (let p = e; p; p = p.parentElement) {
      if (getComputedStyle(p).position === 'fixed') break;
      if (p === e) continue;
      const root = p === d.documentElement,
        box = root ? { left: 0, top: 0, right: this.frame.clientWidth, bottom: this.frame.clientHeight } : p.getBoundingClientRect(),
        s = root ? d.scrollingElement : p;
      if (!root && (p === d.body || getComputedStyle(p).overflow === 'visible')) continue;
      const r = e.getBoundingClientRect(),
        was = [s.scrollLeft, s.scrollTop];
      if (r.right > box.right - 8 || r.left < box.left + 8) s.scrollLeft += r.right - box.right + 16;
      if (r.bottom > box.bottom - 60 || r.top < box.top + 60) s.scrollTop += (r.top + r.bottom - box.top - box.bottom) / 2;
      if (s.scrollLeft !== was[0] || s.scrollTop !== was[1]) moves.push([s, was, [s.scrollLeft, s.scrollTop]]);
    }
    if (!moves.length) return;
    for (const [s, was] of moves) s.scrollTo({ left: was[0], top: was[1], behavior: 'instant' });
    await glide(450, (k) => {
      for (const [s, a, b] of moves) s.scrollTo({ left: a[0] + (b[0] - a[0]) * k, top: a[1] + (b[1] - a[1]) * k, behavior: 'instant' });
    });
  }
  turnTo(list) {
    return scaled() ? this.look(around(list)) : this.bring(list[0]);
  }
  holds([l, t, r, b], { x, y, w }) {
    return l >= x + 8 && t >= y + 8 && r <= x + w - 8 && b <= y + (w * PAGE.h) / PAGE.w - 8;
  }
  inView(box) {
    return !scaled() || (this.near && this.holds(box, this.cam));
  }

  // The camera follows the visitor's work: an open dialog, then a message, then the text field that has the focus.
  // It waits while a button is held down: the page must not slip away under the pointer.
  follow() {
    if (!this.used || this.due) return;
    this.due = requestAnimationFrame(() => {
      this.due = 0;
      if (show || this.down || !scaled() || !this.page) return;
      const to = this.interest(),
        a = this.page.activeElement;
      // What the keyboard has reached must be seen, so the camera goes back when it is somewhere else on the page.
      const lost = (cam) => this.keys && cam.w < PAGE.w - 1 && a && a !== this.page.body && !this.holds(around([a]), cam);
      if ((!to || to === this.poi) && lost(this.aim || this.cam)) {
        this.poi = to;
        this.look(null);
        return;
      }
      if (to === this.poi) return;
      this.poi = to;
      if (!to) {
        this.look(lost(this.shot(this.base)) ? null : this.base);
        return;
      }
      const field = to.matches('input,textarea');
      this.look(
        field
 ? around([
              to,
              {
                getBoundingClientRect: () => {
                  const [left, top, right, bottom] = task.near[this.side];
                  return { left, top, right, bottom };
                },
              },
            ])
          : around([to]),
        field ? this.tap : undefined,
      );
    });
  }
  interest() {
    const d = this.page,
      open = $$('dialog[open],[role=dialog],[role=alertdialog],#modal', d).filter(seen).pop();
    if (open) {
      const r = open.getBoundingClientRect();
      return r.width > PAGE.w * 0.95 && r.height > PAGE.h * 0.95 ? open.firstElementChild : open;
    }
    const message = $$('#toast,#toasts>*', d)
        .filter((e) => seen(e) && e.textContent.trim())
        .pop(),
      a = d.activeElement;
    return (
      message ||
      (a?.matches('textarea,input:not([type=checkbox],[type=radio],[type=date],[type=time],[type=button],[type=submit])') ? a : null)
    );
  }
  wipe() {
    this.spot.style.display = '';
    const free = this.free;
    this.free = null;
    free?.();
    this.boxes.replaceChildren();
  }
  mark(box) {
    const [l, t, r, b] = box;
    Object.assign(this.spot.style, { display: 'block', left: `${l}px`, top: `${t}px`, width: `${r - l}px`, height: `${b - t}px` });
  }
}
const panes = $$('.pane', stage).map((el) => new Pane(el));

// The drawn hand. Every step ends the moment the show is stopped.
const handOf = (pane, mine) => {
  const step = async (work) => {
    const v = await Promise.race([work, mine.halt]);
    if (mine.over) throw STOP;
    return v;
  };
  const get = async (target) => {
    const got = await step(soon(() => find(pane.page, target), 3000));
    if (!got) throw new Error(`Nothing to press: ${target}`);
    return got;
  };
  const press = async (target, still) => {
    await h.move(target, still);
    pane.hand.classList.remove('press');
    void pane.hand.offsetWidth;
    pane.hand.classList.add('press');
    await h.wait(140);
    return (await get(target))[0];
  };
  const h = {
    wait: (ms) => step(rest(ms)),
    sees: (target) => Boolean(find(pane.page, target)),
    near: () => (wide.matches ? step(pane.look(task.near[pane.side])) : undefined),
    whole: () => (wide.matches ? step(pane.look(null)) : undefined),
    async box(target) {
      if (!wide.matches) await step(pane.bring((await get(target))[0]));
      return around(await get(target));
    },
    async look(target, ms = 0) {
      await step(pane.turnTo(await get(target)));
      if (ms) await h.wait(ms);
    },
    async move(target, still) {
      const [e] = await get(target),
        [l, t, r, b] = around([e]),
        box = [l, t, Math.min(r, l + 340), b],
        camera = still || pane.inView(box) ? null : pane.look(box);
      if (!wide.matches) await step(pane.bring(e));
      if (!pane.hand.classList.contains('shown')) {
        const { x, y, w } = pane.aim || pane.cam;
        pane.at = wide.matches ? { x: x + w * 0.62, y: y + w * 0.39 } : { x: pane.view.clientWidth * 0.7, y: pane.view.clientHeight * 0.7 };
        pane.paint();
        pane.hand.classList.add('shown');
      }
      const from = { ...pane.at };
      await step(
        Promise.all([
          camera,
          glide(500, (k) => {
            const [l, t, r, b] = around([e]);
            if (r - l > 1) pane.at = { x: from.x + (l + Math.min((r - l) / 2, 90) - from.x) * k, y: from.y + ((t + b) / 2 - from.y) * k };
            pane.paint();
          }),
        ]),
      );
    },
    async click(target, still) {
      (await press(target, still)).click();
      keep();
      await h.wait(260);
    },
    async pick(target, label) {
      const e = await press(target);
      e.value = [...e.options].find((o) => o.text === label).value;
      for (const type of ['input', 'change']) e.dispatchEvent(new pane.frame.contentWindow.Event(type, { bubbles: true }));
      await h.wait(300);
    },
    async type(target, words) {
      const e = await press(target),
        set = Object.getOwnPropertyDescriptor(pane.frame.contentWindow.HTMLInputElement.prototype, 'value').set;
      for (let i = 1; i <= words.length; i++) {
        set.call(e, words.slice(0, i));
        e.dispatchEvent(new pane.frame.contentWindow.InputEvent('input', { bubbles: true }));
        await h.wait(calm.matches ? 15 : 42);
      }
      await h.wait(200);
    },
    async audit() {
      const { audit } = await step(import('./audit.js'));
      await audit(pane, { step, glide });
    }, // loaded only when somebody asks for it
    async mark(box) {
      pane.mark(box);
      if (wide.matches) await step(pane.look(box));
      await h.wait(500);
    },
  };
  return h;
};

// A page that opens a dialog takes the keyboard. During a show the visitor gets it back at once, where it was.
let last = null,
  place = null,
  guard = 0;
const give = (e) => {
  const bare = !e.matches('a[href],button,input,select,textarea,summary,[tabindex]');
  if (bare) e.tabIndex = -1;
  e.focus({ preventScroll: true });
  if (bare) {
    e.blur();
    e.removeAttribute('tabindex');
  }
};
function keep() {
  const a = document.activeElement;
  if (a?.tagName === 'IFRAME' || (last && (!a || a === document.body))) give([last, place, document.body].find((e) => e?.isConnected));
}

function dress() {
  stage.classList.toggle('showing', Boolean(show));
  showButton.textContent = show ? 'Stop' : task.id === 'audit' ? 'Run it again' : 'Show me';
  stage.classList.toggle('whole', task.id === 'audit');
  $('.pair').hidden = task.id !== 'audit';
  for (const p of panes) {
    p.world.inert = Boolean(show);
    p.el.classList.toggle('off', p.side !== side);
    p.result()?.classList.toggle('due', Boolean(show && !show.done.has(p)));
    if (!show) p.hand.classList.remove('shown');
  }
  for (const b of $$('.sides button')) b.setAttribute('aria-pressed', String(b.dataset.to === side));
  $('.do .full').href = `try/${task.pair}-${side}.html`;
  $('#tasks').dataset.side = side;
}
function stop() {
  if (!show) return;
  const mine = show;
  mine.over = true;
  show = null;
  mine.end(STOP);
  dress();
  for (const p of panes) if (p.page) p.poi = p.interest();
}
async function play(asked) {
  stop();
  touched = true;
  const mine = (show = { over: false, done: new Set() });
  mine.halt = new Promise((_, end) => {
    mine.end = end;
  });
  mine.halt.catch(() => {});
  if (!wide.matches) side = 'without';
  dress();
  const watch = () => {
    if (show === mine || performance.now() < guard) {
      keep();
      requestAnimationFrame(watch);
    }
  };
  watch();
  try {
    await Promise.race([Promise.all(panes.map((p) => p.need())), mine.halt]);
    for (const p of panes) {
      p.fresh = p.used = false;
      p.wipe();
    }
    const run = async (p) => {
      await task[p.side](handOf(p, mine));
      mine.done.add(p);
      dress();
    };
    if (wide.matches) await Promise.all(panes.map(run));
    else
      for (const p of panes) {
        if (p.side !== side) {
          await Promise.race([rest(700), mine.halt]);
          side = p.side;
          dress();
        }
        await Promise.race([rest(250), mine.halt]);
        await run(p);
      }
    if (asked) said.textContent = panes.map((p) => `${$('.tag', p.el).textContent}: ${$('.says', p.result()).textContent}`).join(' ');
    await rest(wide.matches ? 600 : 300);
    if (show === mine) {
      guard = performance.now() + 300;
      stop();
    }
  } catch (e) {
    if (show === mine) stop();
    const lost = e !== STOP && panes.find((p) => p.view.dataset.state === 'failed');
    if (lost) {
      side = lost.side; // on a narrow window only one page is in view: the one that needs the visitor
      dress();
      if (asked) said.textContent = `${$('.tag', lost.el).textContent}: ${$('p', lost.note).textContent}`;
    }
    if (e !== STOP) console.error(e);
  }
}

function choose(id, pair = task.pair) {
  stop();
  task =
    id === 'audit'
      ? { ...TASKS.find((t) => t.pair === pair), id, without: (h) => h.audit(), with: (h) => h.audit() }
      : TASKS.find((t) => t.id === id);
  $('#pair').value = task.pair;
  for (const p of panes) p.wipe();
  for (const e of $$('.found')) e.replaceChildren();
  const now = $(`.task[data-task=${id}]`);
  for (const e of $$('.task')) {
    e.hidden = e !== now;
    e.classList.toggle('now', e === now);
  }
  for (const b of $$('.pick')) b.setAttribute('aria-pressed', String(b.dataset.task === id));
  $('#ask').textContent = `Both pages are live. ${$('.ask', now).textContent}`;
  for (const p of panes) $('.full', p.el).href = `try/${task.pair}-${p.side}.html`;
  dress();
}
const open = () => Promise.all(panes.map((p) => p.need())).catch(() => {});

export function mountStage() {
  choose(task.id);
  document.addEventListener('focusin', (e) => {
    if (e.target.tagName !== 'IFRAME') last = e.target;
  });
  document.addEventListener(
    'pointerdown',
    (e) => {
      guard = 0;
      last = null;
      place = e.target;
    },
    true,
  );
  document.addEventListener(
    'keydown',
    (e) => {
      guard = 0;
      if (e.key === 'Escape') stop();
    },
    true,
  );
  for (const b of $$('.pick'))
    b.addEventListener('click', () => {
      touched = true;
      choose(b.dataset.task);
      const strip = b.parentElement;
      strip.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'instant' : 'smooth' });
      if (task.id !== 'audit' && (calm.matches || saving)) open();
      else play(true);
    });
  $('#pair').addEventListener('change', (e) => {
    choose('audit', Number(e.target.value));
    play(true);
  });
  for (const b of $$('.sides button'))
    b.addEventListener('click', () => {
      touched = true;
      stop();
      side = b.dataset.to;
      dress();
    });
  showButton.addEventListener('click', () => (show ? stop() : play(true)));
  $('#again').addEventListener('click', () => {
    touched = true;
    stop();
    for (const p of panes) p.fresh = false;
    open();
  });
  wide.addEventListener('change', () => {
    stop();
    dress();
    for (const p of panes) {
      p.part = p.base;
      p.fit();
    }
  });
  if (saving) {
    for (const p of panes) p.tell('saving', 'Data saving is on, so this page has not been loaded. Press “Show me” to load it.');
    return;
  }
  const ready = document.readyState === 'complete' ? Promise.resolve() : new Promise((ok) => addEventListener('load', ok, { once: true }));
  ready.then(() => {
    new IntersectionObserver(
      ([e], me) => {
        if (e.isIntersecting) {
          me.disconnect();
          open();
        }
      },
      { rootMargin: '500px' },
    ).observe(stage);
    // The first show starts by itself when the window has come to rest with the whole page in it, or as much as fits.
    let timer;
    const settled = () => {
        const r = panes[0].view.getBoundingClientRect(),
          top = Math.max(0, $('.bar').getBoundingClientRect().bottom),
          seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, top);
        if (touched || calm.matches) leave();
        else if (seen >= Math.min(r.height, innerHeight - top) * 0.95) {
          leave();
          play(false);
        }
      },
      moved = () => {
        clearTimeout(timer);
        timer = setTimeout(settled, 450);
      },
      leave = () => {
        for (const type of ['scroll', 'resize']) removeEventListener(type, moved);
      };
    for (const type of ['scroll', 'resize']) addEventListener(type, moved, { passive: true });
    moved();
  });
}
