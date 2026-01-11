import React, { useState, useCallback, memo } from 'react';

const ChildButton = memo(({ onClick, label }) => {
  const [clicks, setClicks] = useState(0);
  console.log('ChildButton renders');
  return (
    <button className="btn" onClick={() => { onClick(); setClicks(c => c + 1); }}>
      {label} (Clicks: {clicks})
    </button>
  );
});

export default function Task8_UseCallbackBasic() {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    console.log('Callback called');
    setCount(c => c + 1);
  }, []);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 8: useCallback Basic</h2>
      <div>Parent Count: {count}</div>
      <ChildButton onClick={handleClick} label="Memoized Handler" />
      <p>Stable callback = no child re-renders!</p>
    </section>
  );
}
