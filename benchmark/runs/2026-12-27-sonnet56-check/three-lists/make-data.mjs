// 128 fictional orders, the same on every run. Writes orders.js into each folder given.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
let seed = 20261227;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (list, weights) => { if (!weights) return list[Math.floor(rnd() * list.length)]; let r = rnd() * weights.reduce((a, b) => a + b); for (let i = 0; i < list.length; i++) if ((r -= weights[i]) < 0) return list[i]; return list.at(-1); };
const customers = ['Harbor Street Bakery', 'Pine Valley Clinic', 'Redwood Bike Rental', 'Lakeside Dental Studio', 'Copper Kettle Coffee', 'Maple Hill Library', 'Silverline Print Shop', 'Greenfield Garden Center', 'Old Mill Brewery', 'Sunny Day Nursery School', 'Riverside Hardware', 'Northgate Veterinary', 'Paper Crane Stationery', 'Blue Door Guesthouse', 'Fern & Oak Furniture', 'Hilltop Physiotherapy', 'Corner Table Catering', 'Bright Lane Optics'];
const owners = ['Dana Reyes', 'Tomas Novak', 'Aisha Karim', 'Linh Tran', 'Owen Clarke'];
const orders = [];
let at = Date.UTC(2026, 11, 26, 16, 40);
for (let i = 0; i < 128; i++) {
  at -= Math.floor((20 + rnd() * 700) * 60000);
  const status = pick(['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'], i < 25 ? [5, 4, 2, 1, 1] : [1, 2, 4, 9, 1]);
  const items = 1 + Math.floor(rnd() * 14);
  const payment = status === 'Cancelled' ? 'Refunded' : status === 'Delivered' ? pick(['Paid', 'Unpaid'], [9, 1]) : pick(['Paid', 'Unpaid', 'Partial'], [4, 5, 1]);
  const n = 1170 - i;
  orders.push({ id: `SO-${n}`, customer: pick(customers), createdAt: new Date(at).toISOString(), status, payment, items, total: Math.round(items * (18 + rnd() * 240) * 100) / 100, owner: pick(owners) });
}
const text = `// 128 fictional orders.\nwindow.ORDERS = [\n${orders.map((o) => '  ' + JSON.stringify(o)).join(',\n')}\n];\n`;
for (const dir of process.argv.slice(2)) writeFileSync(join(dir, 'orders.js'), text);
console.log(orders.length, orders[0], orders.at(-1).id, Object.entries(orders.reduce((a, o) => ((a[o.status] = (a[o.status] || 0) + 1), a), {})).join(' '));
