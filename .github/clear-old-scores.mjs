// Deletes every score older than 24 hours. The database rules allow anyone to delete old scores, and nothing else, so no password is needed.
import { readFileSync } from 'node:fs';
const url = (readFileSync('config.js', 'utf8').match(/databaseURL:\s*['"]([^'"]*)['"]/) || [])[1]?.trim().replace(/\/+$/, '');
if (!url) { console.log('No databaseURL in config.js yet, so there is nothing to clear.'); process.exit(0) }
const old = Date.now() - 24 * 36e5 - 60e3; let gone = 0, failed = 0;
for (const mode of ['waves', 'rush', 'swing']) {
  for (;;) {
    const r = await fetch(`${url}/scores/${mode}.json?orderBy="t"&endAt=${old}&limitToFirst=200`);
    if (!r.ok) throw Error(`Could not read ${mode}: ${r.status} ${await r.text()}`);
    const ids = Object.keys(await r.json() || {}); if (!ids.length) break; let n = 0;
    for (const id of ids) { const d = await fetch(`${url}/scores/${mode}/${id}.json`, { method: 'DELETE' }); if (d.ok) { gone++; n++ } else failed++ }
    if (!n) break;
  }
}
console.log(`Cleared ${gone} old scores.`); if (failed) { console.error(`${failed} could not be deleted.`); process.exit(1) }
