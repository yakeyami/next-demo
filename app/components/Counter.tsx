'use client';

import { useState } from "react";

export default function Counter() {
    const [count, setCounter] = useState(0)
    return <div>
        <button onClick={() => setCounter(count - 1)}>-</button>
        <div>{count}</div>
        <button onClick={() => setCounter(count + 1)}>+</button>
    </div>
}