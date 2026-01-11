import React, { lazy, Suspense, useState } from 'react';
import './index.css';
import { products } from './data/products.jsx';

const Task1 = lazy(() => import('./components/Task1_Intro'));
const Task3 = lazy(() => import('./components/Task3_ReRenderDemo'));
const Task4 = lazy(() => import('./components/Task4_MemoBasic'));
const Task5 = lazy(() => import('./components/Task5_MemoProps'));
const Task6 = lazy(() => import('./components/Task6_UseMemoBasic'));
const Task7 = lazy(() => import('./components/Task7_UseMemoDeps'));
const Task8 = lazy(() => import('./components/Task8_UseCallbackBasic'));
const Task9 = lazy(() => import('./components/Task9_UseCallbackDeps'));
const Task10 = lazy(() => import('./components/Task10_AvoidInline'));
const Task11 = lazy(() => import('./components/Task11_ProfilerDemo'));
const Task12 = lazy(() => import('./components/Task12_PureFunctions'));
const Task13 = lazy(() => import('./components/Task13_CombinedOpt'));

function App() {
  const [activeTask, setActiveTask] = useState(1);
  
  const taskMap = {
    1: <Task1 />,
    2: <div className="task-section"><h2 className="task-title">Task 2: React DevTools</h2><p>Install React DevTools extension. Use Profiler tab on other tasks to measure re-renders.</p></div>,
    3: <Task3 />,
    4: <Task4 />,
    5: <Task5 />,
    6: <Task6 products={products} />,
    7: <Task7 />,
    8: <Task8 />,
    9: <Task9 />,
    10: <Task10 />,
    11: <Task11 products={products} />,
    12: <Task12 />,
    13: <Task13 products={products} />
  };

  return (
    <div className="app">
      <h1>Day 25: React Performance Optimization</h1>
      <div className="controls">
        {[1,2,3,4,5,6,7,8,9,10,11,12,13].map(taskNum => (
          <button 
            key={taskNum}
            className={`btn ${activeTask === taskNum ? '' : 'btn-secondary'}`}
            onClick={() => setActiveTask(taskNum)}
          >
            Task {taskNum}
          </button>
        ))}
      </div>
      <Suspense fallback={<div className="render-count">Loading task...</div>}>
        {taskMap[activeTask]}
      </Suspense>
    </div>
  );
}

export default App;
