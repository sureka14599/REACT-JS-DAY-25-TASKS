import React, { useState } from 'react';

function Child({ value, name }) {
  const [renderCount, setRenderCount] = useState(0);
  console.log(`${name} renders`);
  return (
    <div className="item">
      <div className="render-count">Renders: {++renderCount}</div>
      <p>{name}: {value}</p>
    </div>
  );
}

export default function Task3_ReRenderDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Demo');
  return (
    <section className="task-section">
      <h2 className="task-title">Task 3: Unnecessary Re-renders</h2>
      <div className="controls">
        <button className="btn" onClick={() => setCount(c => c + 1)}>Count: {count}</button>
        <button className="btn" onClick={() => setName(n => n === 'Demo' ? 'Optimized' : 'Demo')}>Toggle Name</button>
      </div>
      <div className="list">
        <Child value={count} name={name} />
        <Child value={count} name={name} />
      </div>
      <p><strong>Profile this:</strong> Both children re-render when name changes!</p>
    </section>
  );
}
