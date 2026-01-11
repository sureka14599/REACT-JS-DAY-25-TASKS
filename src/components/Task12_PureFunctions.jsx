import React, { useState, useMemo } from 'react';

const pureCompute = (nums) => nums.reduce((sum, n) => sum + n * 2, 0);

export default function Task12_PureFunctions() {
  const [numbers, setNumbers] = useState([1,2,3]);
  const [other, setOther] = useState(0);
  const result = useMemo(() => pureCompute(numbers), [numbers]);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 12: Pure Functions</h2>
      <div className="render-count">Result: {result}</div>
      <div>Other: {other}</div>
      <div className="controls">
        <button className="btn" onClick={() => setNumbers([...numbers, numbers.length + 1])}>Add Number</button>
        <button className="btn" onClick={() => setOther(o => o + 1)}>Change Other</button>
      </div>
      <p>Pure function + useMemo = cached until inputs change!</p>
    </section>
  );
}
