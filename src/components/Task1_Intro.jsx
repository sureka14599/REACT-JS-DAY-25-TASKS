import React from 'react';

export default function Task1_Intro() {
  return (
    <section className="task-section">
      <h2 className="task-title">Task 1: Why Performance Optimization?</h2>
      <p>Performance optimization prevents unnecessary re-renders, caches expensive computations, and stabilizes props/functions for smooth UIs with large datasets.</p>
      <ul>
        <li>Reduces CPU usage and battery drain</li>
        <li>Targets 60fps for smooth animations</li>
        <li>Scales for production e-commerce apps</li>
      </ul>
    </section>
  );
}
