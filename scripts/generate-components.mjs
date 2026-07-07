// Generates the client components used by src/app/page.tsx.
// Run: node scripts/generate-components.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const componentsDir = join(root, 'src', 'components');
mkdirSync(componentsDir, { recursive: true });

const STATIC_COUNT = 30;
const DYNAMIC_COUNT = 3;

// Deterministic pseudo-random padding so each component is large enough that
// Turbopack does not merge them all into a single tiny chunk. This stands in
// for real-world component code (a production page easily has 30+ client
// components of 30KB+ source each). Deterministic so builds are reproducible.
function padding(seed, bytes) {
    let x = seed;
    let out = '';
    while (out.length < bytes) {
        x = (x * 1103515245 + 12345) % 2147483648;
        out += x.toString(36);
    }
    return out.slice(0, bytes);
}

// 30 small statically imported client components, each with its own CSS module
// (as real-world component libraries have).
for (let i = 1; i <= STATIC_COUNT; i++) {
    const name = `Widget${String(i).padStart(2, '0')}`;
    writeFileSync(
        join(componentsDir, `${name}.tsx`),
        `'use client';

import { useState } from 'react';
import styles from './${name}.module.css';

const PAD = '${padding(i, 40000)}';

export function ${name}() {
    const [count, setCount] = useState(0);
    return <div className={styles.root} title={PAD.slice(0, 4)} onClick={() => setCount(count + 1)}>${name}: {count}</div>;
}
`,
    );
    writeFileSync(
        join(componentsDir, `${name}.module.css`),
        `.root {
    padding: ${i}px;
}
`,
    );
}

// 3 client components loaded via next/dynamic (mirrors real-world usage).
for (let i = 1; i <= DYNAMIC_COUNT; i++) {
    const name = `LazyPanel${i}`;
    writeFileSync(
        join(componentsDir, `${name}.tsx`),
        `'use client';

import { useState } from 'react';

export default function ${name}() {
    const [open, setOpen] = useState(true);
    return <section onClick={() => setOpen(!open)}>${name}: {open ? 'open' : 'closed'}</section>;
}
`,
    );
}

console.log(`Generated ${STATIC_COUNT} static + ${DYNAMIC_COUNT} dynamic client components in src/components/`);
