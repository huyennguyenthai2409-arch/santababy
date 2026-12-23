// Run before every push: node tools/check.js
// Checks the content files and stamps today's version on the asset links, so browsers never mix old and new files.
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const { EN, ZH, CASES, NEWS, TOPICS, POSTS, READS } = new Function(['data.js', 'daily.js', 'news.js'].map(read).join('\n') + ';return{EN,ZH,CASES,NEWS,TOPICS,POSTS,READS}')();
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
for (const [k, list] of [['en', EN], ['zh', ZH]]) { const seen = new Set(); for (const l of list) {
  const no = m => bad.push(`${k}-${l.id}: ${m}`), n = k === 'en' ? 2 : 4;
  if (!/^[a-z0-9-]+$/.test(l.id) || seen.has(l.id)) no('id missing, repeated or not a-z 0-9 -'); seen.add(l.id);
  if (!TOPICS[l.topic] || !l.title) no('topic or title'); if (!l.say?.length || !l.say.every(x => str(x, n))) no('say');
  if (k === 'en' && !(l.vi && l.sound && l.role?.you && l.role.ai && l.role.goal && l.phrases.every(p => str(p, 2)) && l.qs.every(q => q[0] && str(q[1], 3)))) no('vi, sound, role, phrases or qs');
  if (k === 'zh' && !(l.hz && l.note && l.words.every(w => w.length === 4 && w[0] && w[1] && w[3]))) no('hz, note or words');
} }
if (POSTS.some(p => !str(p, 5)) || READS.some(r => !['joke', 'story', 'fact'].includes(r[0]) || r[3].length !== 2)) bad.push('daily.js');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const v = Date.now().toString(36), html = read('index.html').replace(/((?:src|href)="[a-z]+\.(?:js|css))(?:\?v=\w+)?"/g, `$1?v=${v}"`);
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log(`ok: ${EN.length} English, ${ZH.length} Chinese, ${NEWS.length} new, ${CASES.length} classic cases, version ${v}`);
