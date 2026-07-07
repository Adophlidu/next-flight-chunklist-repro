'use client';

import { useState } from 'react';

export default function LazyPanel1() {
    const [open, setOpen] = useState(true);
    return <section onClick={() => setOpen(!open)}>LazyPanel1: {open ? 'open' : 'closed'}</section>;
}
