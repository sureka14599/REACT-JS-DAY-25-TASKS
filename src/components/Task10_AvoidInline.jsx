import React, { useState, useCallback, memo } from 'react';

const Child = memo(({ onClick }) => {
  const [renders, setRenders] = useState(0);
  console.log('Child renders');
  return (
    <div className="item">
      <div className="render-count">Child Renders: {++renders}</div>
      <button className="btn" onClick={onClick}>Click Me</button>
    </div>
  );
});

export default function Task10_AvoidInline() {
  const [count, setCount] = useState(0);
  const memoizedClick = useCallback(() => setCount(c => c + 1), []);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 10: Avoid Inline Functions</h2>
      <div>Count: {count}</div>
      <Child onClick={memoizedClick} />
      <p>Before: <code>onClick={() => setCount(c+1)}</code> → Child re-renders!</p>
      <p>After: <code>useCallback</code> → Stable reference!</p>
    </section>
  );
}
