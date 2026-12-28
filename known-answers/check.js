// Runs the live calculator's own function against published reference answers.
// Usage: node check.js
const fs = require('fs'), path = require('path');
const page = fs.readFileSync(path.join(__dirname, '../bezpieczna-glosnosc/index.html'), 'utf8');
const src = page.match(/function mins\(l\)\{[^}]*\}/)[0];
const mins = new Function(src + ';return mins')();
const ref = JSON.parse(fs.readFileSync(path.join(__dirname, 'niosh-table-1-1.json'), 'utf8')).answers;
let same = 0, worst = 0;
for (const [level, want] of Object.entries(ref)) {
  const got = mins(+level) * 60;
  // The table gives whole minutes from 80 to 94 dBA and whole seconds above that.
  const step = +level < 95 ? 60 : 1, ok = Math.abs(got - want) < step;
  same += ok; worst = Math.max(worst, Math.abs(got - want) / want);
  if (!ok) console.log('differs at', level, 'dBA: table', want, 's, tool', got.toFixed(1), 's');
}
console.log(same + ' of ' + Object.keys(ref).length + ' levels agree; largest difference ' + (worst * 100).toFixed(2) + '%');
