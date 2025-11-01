import React from 'react';
import TodoList from './components/TodoList';
import RoutineTracker from './components/RoutineTracker';
import Dashboard from './components/Dashboard';

export default function App(){
  return (
    <div>
      <header className="app-header">
        <h1 style={{margin:0, fontSize:28}}>TaskFlow</h1>
        <p style={{margin:0, color:'#6b7280'}}>Plan your day. Build consistency. Stay unstoppable.</p>
      </header>

      <main className="app-container">
        <section>
          <div className="card" style={{marginBottom:16}}>
            <TodoList />
          </div>

          <div className="card">
            <RoutineTracker />
          </div>
        </section>

        <aside>
          <div className="card">
            <Dashboard />
          </div>
        </aside>
      </main>
    </div>
  );
}
