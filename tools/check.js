// Run before every push: node tools/check.js
// Checks the content files and stamps today's version on the asset links, so browsers never mix old and new files.
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const { CASES, NEWS, TOPICS, POSTS, READS } = new Function(['data.js', 'daily.js', 'news.js'].map(read).join('\n') + ';return{CASES,NEWS,TOPICS,POSTS,READS}')();
const bad = [], ids = new Set(), str = (a, n) => Array.isArray(a) && a.length === n && a.every(x => typeof x === 'string' && x.trim());
for (const c of [...NEWS, ...CASES]) {
  const no = m => bad.push(c.id + ': ' + m);
  if (!/^[a-z0-9-]+$/.test(c.id) || ids.has(c.id)) no('id missing, repeated or not a-z 0-9 -'); ids.add(c.id);
  if (!TOPICS[c.topic]) no('topic'); if (!c.title || !c.vi || !c.talk) no('title, vi or talk');
  if (!Array.isArray(c.text) || c.text.length < 5 || c.text.some(t => t.split(' ').length > 32)) no('text needs 5+ sentences of at most 32 words');
  if (!c.terms?.length || !c.terms.every(t => str(t, 4))) no('terms'); if (!c.qs?.every(q => q[0] && str(q[1], 3))) no('qs'); if (!str(c.zh, 3)) no('zh');
  if (!(c.srcs || [c.src]).every(s => str(s, 2) && s[1].startsWith('https://'))) no('sources');
}
NEWS.forEach((c, i) => { if (!/^\d{4}-\d\d-\d\d$/.test(c.date) || !c.made) bad.push(c.id + ': date or made'); if (i && NEWS[i - 1].date < c.date) bad.push(c.id + ': newest must come first'); });
if (POSTS.some(p => !str(p, 5)) || READS.some(r => !['joke', 'story', 'fact'].includes(r[0]) || r[3].length !== 2)) bad.push('daily.js');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const v = Date.now().toString(36), html = read('index.html').replace(/((?:src|href)="[a-z]+\.(?:js|css))(?:\?v=\w+)?"/g, `$1?v=${v}"`);
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log(`ok: ${NEWS.length} new, ${CASES.length} classic cases, version ${v}`);
