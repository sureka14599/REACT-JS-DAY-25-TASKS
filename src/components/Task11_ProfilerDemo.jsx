import React, { useState, memo, useMemo } from 'react';
import { products } from '../data/products.jsx';

const ProfileChild = memo(({ data }) => {
  const [renders, setRenders] = useState(0);
  return (
    <div className="item">
      <div className="render-count">ProfileChild: {++renders}</div>
      Items: {data.length}
    </div>
  );
});

export default function Task11_ProfilerDemo({ products }) {
  const [filter, setFilter] = useState('');
  const filteredData = useMemo(() => 
    products.filter(p => p.name.includes(filter)), [products, filter]
  );
  
  return (
    <section className="task-section">
      <h2 className="task-title">Task 11: Component Profiling</h2>
      <input 
        className="btn" 
        placeholder="Filter products..." 
        value={filter} 
        onChange={e => setFilter(e.target.value)} 
        style={{padding: '10px', marginRight: '10px'}}
      />
      <ProfileChild data={filteredData} />
      <p><strong>DevTools Profiler:</strong> Record → Type → See render times drop!</p>
    </section>
  );
}
