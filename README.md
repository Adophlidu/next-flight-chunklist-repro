# Flight payload chunk-list duplication repro

Minimal reproduction for a scalability issue in the RSC flight payload emitted
by Next.js App Router production builds (Turbopack): **every client-module
reference row repeats the entire chunk URL list of its chunk group**, so the
same list of URLs is serialized dozens of times into the SSR HTML.

Each client reference row in `self.__next_f` looks like:

```
N:I[moduleId, ["/_next/static/chunks/a.js", "/_next/static/chunks/b.js", ...], exportName]
```

The second element is the full chunk list of the module's chunk group. Since
Turbopack merges a page's client modules into a shared chunk group, all
references on the page carry an identical copy of the same URL list. The
redundant bytes grow as `(number of client references) x (chunk group size)`.

## Setup

```bash
npm install
node scripts/generate-components.mjs   # (components are committed; rerun to regenerate)
npm run build
npm run start
node analyze.mjs http://localhost:3000/
```

The page (`src/app/page.tsx`) statically imports 30 small `'use client'`
components and adds 3 `next/dynamic` client components — an ordinary page
shape. `analyze.mjs` decodes the `self.__next_f` flight payload from the SSR
HTML and counts chunk-URL strings.

## Measured output (this repro, next 16.3.0-canary.79, default Turbopack build)

```
target                         http://localhost:3000/
HTML bytes (raw)               15,869
flight payload bytes (decoded) 10,302 (64.9% of HTML)
client module reference rows   41
chunk-URL strings in flight    117
unique chunk files             5
duplication factor             23.4x
bytes of chunk-URL text        4,568 (28.8% of HTML)
```

The latest stable release (16.2.10) produces the same result
(15,960 B HTML / 117 URL strings / 5 unique / 23.4x).

Even in this minimal app, chunk-URL text is ~29% of the whole document and
each unique URL is repeated ~23 times.

## Production-scale numbers (motivation)

The same script run against a real-world production page
(https://staging.firefly.social/profile/farcaster/3, Next.js 16.2.x +
Turbopack, custom immutable asset path):

```
target                         https://staging.firefly.social/profile/farcaster/3
HTML bytes (raw)               473,786
flight payload bytes (decoded) 357,251 (75.4% of HTML)
client module reference rows   74
chunk-URL strings in flight    2770
unique chunk files             64
duplication factor             43.3x
bytes of chunk-URL text        135,749 (28.7% of HTML)
```

~2,800 chunk-URL strings of which only 64 are unique — ≈136KB of pure URL
text, ~29% of the document. Before that app switched to hash-only immutable
asset paths, every URL also carried a `?dpl=` skew-protection suffix, pushing
URL text past 200KB per page.

Gzip absorbs most of the wire cost, but the raw-byte parse/memory cost and
TTFB streaming overhead remain, and both scale multiplicatively with page
complexity. A dictionary/dedup encoding — emit each chunk list once and
reference it by id, analogous to how the flight payload already deduplicates
repeated rows — would eliminate nearly all of it.
