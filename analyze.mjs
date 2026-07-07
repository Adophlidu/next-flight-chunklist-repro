// Measures chunk-URL duplication inside the RSC flight payload (`self.__next_f`)
// embedded in a server-rendered HTML document.
//
// Usage:
//   node analyze.mjs http://localhost:3000/
//   node analyze.mjs ./page.html
import { readFileSync } from 'node:fs';

const target = process.argv[2] ?? 'http://localhost:3000/';

const html = /^https?:\/\//.test(target)
    ? await (await fetch(target)).text()
    : readFileSync(target, 'utf8');

// Collect every `self.__next_f.push([1, "..."])` script and decode the flight text.
let flightText = '';
const pushRe = /self\.__next_f\.push\((\[[\s\S]*?\])\)<\/script>/g;
for (const match of html.matchAll(pushRe)) {
    let entry;
    try {
        entry = JSON.parse(match[1]);
    } catch {
        continue; // non-JSON bootstrap entries ([0] etc.)
    }
    if (Array.isArray(entry) && entry[0] === 1 && typeof entry[1] === 'string') {
        flightText += entry[1];
    }
}

// Client module reference rows look like:  N:I[moduleId,["chunk-url",...],"exportName"]
const referenceRows = flightText.match(/:I\[/g)?.length ?? 0;

// Chunk URL strings inside the flight payload. Matches any script/style asset
// path (e.g. "/_next/static/chunks/x.js", custom assetPrefix paths, ?dpl= suffixes).
const urlRe = /"[^"]*static\/[^"]*\.(?:js|css)(?:\?[^"]*)?"/g;
const urls = (flightText.match(urlRe) ?? []).map((s) => s.slice(1, -1));
const uniqueUrls = new Set(urls);
const urlBytes = urls.reduce((sum, u) => sum + u.length + 2, 0); // +2 for the quotes

const htmlBytes = Buffer.byteLength(html);
const flightBytes = Buffer.byteLength(flightText);

const pct = (part, whole) => `${((part / whole) * 100).toFixed(1)}%`;

console.log(`target                         ${target}`);
console.log(`HTML bytes (raw)               ${htmlBytes.toLocaleString()}`);
console.log(`flight payload bytes (decoded) ${flightBytes.toLocaleString()} (${pct(flightBytes, htmlBytes)} of HTML)`);
console.log(`client module reference rows   ${referenceRows}`);
console.log(`chunk-URL strings in flight    ${urls.length}`);
console.log(`unique chunk files             ${uniqueUrls.size}`);
console.log(`duplication factor             ${(urls.length / (uniqueUrls.size || 1)).toFixed(1)}x`);
console.log(`bytes of chunk-URL text        ${urlBytes.toLocaleString()} (${pct(urlBytes, htmlBytes)} of HTML)`);
