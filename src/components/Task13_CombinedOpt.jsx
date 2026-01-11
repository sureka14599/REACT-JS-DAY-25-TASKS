import React, { useState, useMemo, useCallback, memo } from 'react';
import { products } from '../data/products.jsx';

const OptItem = memo(({ product }) => (
  <div className="item">{product.name} - ${product.price}</div>
));

const OptList = memo(({ expensiveData }) => (
  <div className="list">
    {expensiveData.slice(0, 8).map(p => <OptItem key={p.id} product={p} />)}
  </div>
));

export default function Task13_CombinedOpt({ products }) {
  const [category, setCategory] = useState('all');
  const [count, setCount] = useState(0);
  
  const filtered = useMemo(() => 
    products.filter(p => category === 'all' || p.category === category), 
    [products, category]
  );
  
  const handleFilter = useCallback((cat) => () => setCategory(cat), []);
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 13: Combined Optimization</h2>
      <div className="controls">
        <button className="btn" onClick={handleFilter('electronics')}>Electronics</button>
        <button className="btn" onClick={handleFilter('clothing')}>Clothing</button>
        <button className="btn" onClick={handleFilter('books')}>Books</button>
        <button className="btn" onClick={handleFilter('all')}>All</button>
        <button className="btn btn-secondary" onClick={() => setCount(c => c + 1)}>Irrelevant: {count}</button>
      </div>
      <OptList expensiveData={filtered} />
      <p><strong>Full stack:</strong> React.memo + useMemo + useCallback = MAXIMUM performance!</p>
    </section>
  );
}
