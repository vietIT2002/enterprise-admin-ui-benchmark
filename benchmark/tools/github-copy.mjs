#!/usr/bin/env node
/**
 * Writes site/github.json: the open issues that the home page shows when GitHub does not answer the visitor, and the people
 * whose pull requests were merged, in the skill or here. People who can write to the repositories are not in that list.
 *
 *   node benchmark/tools/github-copy.mjs      GitHub allows 60 requests an hour. Set GITHUB_TOKEN for more.
 */
import { writeFileSync } from 'node:fs';
import { short } from '../../site/issues.js';

const SKILL = 'vietIT2002/enterprise-admin-ui',
  HERE = 'vietIT2002/enterprise-admin-ui-benchmark',
  WRITERS = ['OWNER', 'MEMBER', 'COLLABORATOR'];
const headers = {
  accept: 'application/vnd.github+json',
  'user-agent': 'github-copy',
  ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

const all = async (path) => {
  for (let n = 1, got = []; ; n++) {
    const answer = await fetch(`https://api.github.com/repos/${path}&per_page=100&page=${n}`, { headers });
    if (!answer.ok) throw new Error(`${path}: GitHub answered ${answer.status}`);
    const page = await answer.json();
    got = got.concat(page);
    if (page.length < 100) return got;
  }
};

const [open, ...closed] = await Promise.all([
  all(`${SKILL}/issues?state=open`),
  all(`${SKILL}/pulls?state=closed`),
  all(`${HERE}/pulls?state=closed`),
]);
const count = new Map();
for (const { merged_at: merged, user, author_association: role } of closed.flat())
  if (merged && user?.type === 'User' && !WRITERS.includes(role)) count.set(user.login, (count.get(user.login) ?? 0) + 1);

const issues = short(open),
  contributors = [...count]
    .map(([login, merged]) => ({ login, merged }))
    .sort((a, b) => b.merged - a.merged || a.login.localeCompare(b.login, 'en'));
const lines = (list) => `[\n${list.map((x) => `  ${JSON.stringify(x)}`).join(',\n')}\n ]`;
writeFileSync(
  new URL('../../site/github.json', import.meta.url),
  `{\n "date": ${JSON.stringify(new Date().toISOString())},\n "issues": ${lines(issues)},\n "contributors": ${lines(contributors)}\n}\n`,
);
console.log(`site/github.json: ${issues.length} open issues, ${contributors.length} contributors`);
