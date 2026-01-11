import React, { useState, memo } from 'react';

const MemoChild = memo(function Child({ value }) {
  const [renderCount, setRenderCount] = useState(0);
  console.log('MemoChild renders');
  return (
    <div className="item">
      <div className="render-count">Renders: {++renderCount}</div>
      <p>Value: {value}</p>
    </div>
  );
});

export default function Task4_MemoBasic() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);
  return (
    <section className="task-section">
      <h2 className="task-title">Task 4: React.memo Basic</h2>
      <div className="controls">
        <button className="btn" onClick={() => setCount(c => c + 1)}>Count: {count}</button>
        <button className="btn" onClick={() => setOther(o => o + 1)}>Other: {other}</button>
      </div>
      <div className="list">
        <MemoChild value={count} />
        <MemoChild value={count} />
      </div>
      <p>Memo prevents re-render when only 'other' changes!</p>
    </section>
  );
}
