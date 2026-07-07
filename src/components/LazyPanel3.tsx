'use client';

import { useState } from 'react';

export default function LazyPanel3() {
    const [open, setOpen] = useState(true);
    return <section onClick={() => setOpen(!open)}>LazyPanel3: {open ? 'open' : 'closed'}</section>;
}
