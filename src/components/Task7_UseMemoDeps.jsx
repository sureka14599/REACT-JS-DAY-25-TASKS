import React, { useState, useMemo } from 'react';
import { products } from '../data/products.jsx';

export default function Task7_UseMemoDeps() {
  const [minPrice, setMinPrice] = useState(30);
  const [count, setCount] = useState(0);
  
  const filtered = useMemo(() => {
    console.log('🔥 Recomputing filter...');
    return products.filter(p => parseFloat(p.price) > minPrice);
  }, [minPrice]);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 7: useMemo Dependencies</h2>
      <div className="controls">
        <input type="range" min="10" max="100" value={minPrice} onChange={e => setMinPrice(+e.target.value)} />
        <span>Min Price: ${minPrice}</span>
        <button className="btn" onClick={() => setCount(c => c + 1)}>Irrelevant: {count}</button>
      </div>
      <div className="render-count">Filtered: {filtered.length} items</div>
      <p>Recalculates ONLY when minPrice changes!</p>
    </section>
  );
}
