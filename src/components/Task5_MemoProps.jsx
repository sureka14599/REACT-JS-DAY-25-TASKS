import React, { useState, memo, useCallback } from 'react';

const MemoChild = memo(({ items }) => {
  const [renders, setRenders] = useState(0);
  console.log('Props memo child renders');
  return (
    <div className="item">
      <div className="render-count">Renders: {++renders}</div>
      <p>Items: {items.length}</p>
    </div>
  );
});

export default function Task5_MemoProps() {
  const [count, setCount] = useState(0);
  const items = useCallback([1,2,3], []);
  return (
    <section className="task-section">
      <h2 className="task-title">Task 5: React.memo + Stable Props</h2>
      <div className="controls">
        <button className="btn" onClick={() => setCount(c => c + 1)}>Re-render Parent: {count}</button>
      </div>
      <MemoChild items={items} />
      <p>Stable props = no re-render!</p>
    </section>
  );
}
