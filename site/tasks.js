// What the drawn hand does in each task, one list of steps per page. The texts about the tasks stand in index.html.
// A target is a CSS selector or a function that finds the element in the page. `near` is the part of the 1440 × 900 page
// where the task happens: [left, top, right, bottom].
const text = (e) => e.textContent.replace(/\s+/g, ' ').trim(),
  all = (d, q) => [...d.querySelectorAll(q)];
const category = (name) => (d) =>
  all(d, '[data-id]').find(
    (e) =>
      e.getClientRects().length &&
      text(e)
        .replace(/[^\p{L}& ]/gu, '')
        .trim() === name,
  );
const saying = (q, words) => (d) => all(d, q).find((e) => words.test(text(e)) && e.getClientRects().length);
const words = (q, of) => (d) => {
  const e = saying(q, of)(d),
    r = d.createRange();
  if (e) r.selectNodeContents(e);
  return e && r;
};
const mine = {
  without: saying('button.bk', /^Retro/),
  with: (d) => all(d, '[data-act=open]').find((e) => /^Sprint planning.*You$/.test(text(e))),
};

export const TASKS = [
  {
    id: 'publish',
    pair: 28,
    name: 'Shift roster',
    ready: { without: '#stats>*', with: '#publishBtn:enabled' },
    near: { without: [724, 0, 1440, 400], with: [787, 0, 1440, 400] },
    async without(h) {
      await h.click('#publish');
      await h.look('#toast', 1000);
      await h.look(['#stats>:nth-child(3)', '#status', saying('span,div', /^Overtime$/)], 400);
    },
    async with(h) {
      await h.click('#publishBtn');
      await h.look('#dlg', 400);
    },
  },
  {
    id: 'cancel',
    pair: 22,
    name: 'Room calendar',
    ready: { without: 'button.bk', with: '[data-act=open]' },
    near: { without: [720, 110, 1130, 470], with: [560, 200, 1100, 520] },
    async without(h) {
      const was = await h.box(mine.without);
      await h.click(mine.without);
      await h.look('#det', 350);
      await h.click('#dDel');
      await h.mark(was);
    },
    async with(h) {
      await h.click(mine.with);
      await h.whole();
      await h.click('#dCancel', true);
      await h.look('#dlgConfirm', 400);
    },
  },
  {
    id: 'unsaved',
    pair: 30,
    name: 'Product categories',
    ready: { without: '[name=name]', with: category('Electronics') },
    near: { without: [20, 180, 950, 400], with: [225, 180, 1010, 400] },
    async without(h) {
      await h.near();
      await h.type('[name=name]', 'Notebooks');
      await h.click(category('Desktops'));
      await h.wait(500);
      await h.click(category('Laptops'));
      await h.look('[name=name]', 400);
    },
    async with(h) {
      await h.near();
      if (!h.sees('#f-name')) await h.click(category('Audio'));
      await h.type('#f-name', 'Phones');
      if (h.sees('#backTree')) await h.click('#backTree');
      await h.click(h.sees(category('Tablets')) ? category('Tablets') : category('Home & kitchen'));
      await h.look('#dlg', 400);
    },
  },
  {
    id: 'nobody',
    pair: 31,
    name: 'User access',
    ready: { without: '#count', with: saying('tbody tr', /@/) },
    near: { without: [170, 170, 1270, 480], with: [235, 120, 1010, 440] },
    async without(h) {
      await h.near();
      await h.pick('#roleFilter', 'Admin');
      await h.type('#search', 'zoe carter');
      await h.look([words('#empty', /./), '#roleFilter', '#statusFilter'], 400);
    },
    async with(h) {
      await h.near();
      await h.pick('#fRole', 'Administrator');
      await h.type('#q', 'zoe carter');
      await h.look([saying('button', /^Clear filters$/), words('p', /^No users match/), words('p', /^Try a different/), '#q']);
      await h.move(saying('button', /^Clear filters$/));
      await h.wait(300);
    },
  },
];
