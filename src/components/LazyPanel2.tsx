'use client';

import { useState } from 'react';

export default function LazyPanel2() {
    const [open, setOpen] = useState(true);
    return <section onClick={() => setOpen(!open)}>LazyPanel2: {open ? 'open' : 'closed'}</section>;
}
