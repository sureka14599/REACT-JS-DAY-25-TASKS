import React, { useState, useMemo } from 'react';
import { products } from '../data/products.jsx';

function ExpensiveList({ filteredProducts }) {
  const [renders, setRenders] = useState(0);
  console.log('ExpensiveList renders');
  return (
    <div className="list">
      {filteredProducts.slice(0,5).map(p => (
        <div key={p.id} className="item">{p.name} - ${p.price}</div>
      ))}
      <div className="render-count">List Renders: {++renders}</div>
    </div>
  );
}

export default function Task6_UseMemoBasic({ products }) {
  const [count, setCount] = useState(0);
  const expensiveValue = useMemo(() => {
    console.log('🔥 Expensive computation...');
    return products.filter(p => parseFloat(p.price) > 50).sort((a,b) => a.name.localeCompare(b.name));
  }, [products]);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 6: useMemo Basic</h2>
      <div className="controls">
        <button className="btn" onClick={() => setCount(c => c + 1)}>Re-render: {count}</button>
      </div>
      <p className="expensive">Expensive filter/sort CACHED!</p>
      <ExpensiveList filteredProducts={expensiveValue} />
    </section>
  );
}
