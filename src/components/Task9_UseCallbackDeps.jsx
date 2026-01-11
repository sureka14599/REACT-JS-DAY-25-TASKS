import React, { useState, useCallback, memo } from 'react';

const Child = memo(({ onIncrement, value }) => {
  console.log('Child renders');
  return <button className="btn" onClick={onIncrement}>Child Value: {value}</button>;
});

export default function Task9_UseCallbackDeps() {
  const [parentCount, setParentCount] = useState(0);
  const [childValue, setChildValue] = useState(0);
  
  const handleInc = useCallback(() => setChildValue(c => c + 1), []);
  const handleParent = useCallback((dep) => () => {
    setParentCount(p => p + 1);
    setChildValue(dep);
  }, [childValue]);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 9: useCallback Dependencies</h2>
      <div>Parent: {parentCount}</div>
      <Child onIncrement={handleInc} value={childValue} />
      <button className="btn" onClick={handleParent(childValue + 1)}>Update Dep</button>
    </section>
  );
}
