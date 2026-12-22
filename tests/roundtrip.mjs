// Run with node tests/roundtrip.mjs. No account or network is required.
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const script = file => read(file).split('<script>')[1].split('</script>')[0];
function check(ok, message) { if (!ok) throw new Error(message); }
const fields = ['A "guest"', 'guest@example.org', 'School', 'An adventure together',
  '4', 'Humor', 'Book', 'A&B', '3', 'Have fun!\nSee you soon.'];
const nodes = {};
const element = key => nodes[key] ??= {
  style: {}, reportValidity: () => true, click() {}, appendChild() {},
  addEventListener() {}, insertBefore() {}
};
fields.forEach((value, index) => {
  element('q' + (index + 1)).value = value;
});
let contents;
const browser = {
  document: {
    createElement: () => element('new'),
    getElementById: element,
    querySelectorAll: () => [],
    querySelector: selector => element(selector.match(/name="(q\d+)"/)?.[1] || selector)
  },
  URL: { createObjectURL: () => 'blob:fixture' },
  Blob: class { constructor(parts) { contents = parts.join(''); } },
  setTimeout() {}
};
const guest = { ...browser };
runInNewContext(script('index.html'), guest);
guest.updateProgress();
check(element('progressFill').style.width === '100%', 'Incomplete radio/rating progress');
guest.submitSurvey();
const response = contents;
const admin = { ...browser };
runInNewContext(script('admin.html'), admin);
const row = admin.parseIssueBody(response.replaceAll('\n', '\r\n'));
fields.forEach((value, i) => check(row['q' + (i + 1)] === value, 'Field mismatch ' + i));
const file = { size: response.length, lastModified: 1, text: async () => response };
await admin.loadResponses({files: [file, file, { ...file, text: async () => 'invalid' }]});
check(element('totalResponses').textContent === 1, 'Duplicate or malformed imports');
check(element('avgRating').textContent === '4.0' && element('attendanceRate').textContent === '3.0',
  'Missing ratings');
check(element('responsesTable').innerHTML.includes('A&amp;B'), 'Answers must render as text');
admin.exportCSV();
check(contents.includes('"A ""guest"""') && contents.includes(fields[9]), 'CSV round trip');
console.log('Survey round trip passed.');
