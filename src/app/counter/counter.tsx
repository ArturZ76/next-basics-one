"use client";

import { useState } from "react";

export default function Counter() {

    const [count, setCount] = useState(0);
    return (
        <div>
            <p>Count {count}</p>
            <button className="bg-amber-300 px-2 py1 rounded" onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    )
}