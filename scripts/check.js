const fs = require('fs');
const path = require('path');
function fail(msg) { console.error('FAIL ' + msg); process.exit(1); }
function check(cond, msg) { if (!cond) fail(msg); }
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
check(html.includes('pay_matrix_sikkim.csv'), 'index.html must reference pay_matrix_sikkim.csv');
const lines = fs.readFileSync(path.join(__dirname, '..', 'pay_matrix_sikkim.csv'), 'utf8').trim().split(/\r?\n/);
check(lines.length >= 3, 'pay matrix needs a header and at least 2 level rows');
const widths = lines.map(l => l.split(',').length);
check(widths.every(w => w === widths[0]), 'every pay matrix row must have the same number of cells');
const header = lines[0].split(',');
check(header[0].trim() === 'Level' && header[1].trim() === '1', 'header must start with Level,1,...');
for (let r = 1; r < lines.length; r++) {
  const cells = lines[r].split(',');
  check(cells[0].trim() !== '', 'row ' + (r + 1) + ' missing level');
  // Higher pay levels legitimately have fewer increment cells; their trailing
  // cells are empty padding in the CSV. Empty cells are only allowed there.
  let last = cells.length - 1;
  while (last > 0 && cells[last].trim() === '') last--;
  check(last >= 1, 'row ' + (r + 1) + ' has no pay cells');
  for (let c = 1; c <= last; c++) {
    const v = Number(cells[c].trim());
    check(Number.isFinite(v) && v > 0, 'row ' + (r + 1) + ' cell ' + (c + 1) + ' is not a positive number: ' + cells[c]);
  }
}
console.log('PASS payfixation contract check (' + (lines.length - 1) + ' levels x ' + (widths[0] - 1) + ' cells)');
