import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard(){
  const [tasks, setTasks] = useState([]);
  const [routines, setRoutines] = useState([]);

  useEffect(()=>{ fetch(); }, []);
  const fetch = async ()=>{
    try{
      const t = await axios.get('/api/tasks');
      const r = await axios.get('/api/routines');
      setTasks(t.data); setRoutines(r.data);
    }catch(err){ console.error(err); }
  };

  const completedTasks = tasks.filter(t=>t.completed).length;
  const taskPercent = tasks.length ? Math.round((completedTasks/tasks.length)*100) : 0;

  return (
    <div>
      <div className="title">Dashboard</div>
      <div style={{marginBottom:12}}>
        <div className="small">Tasks completed</div>
        <div className="dashboard-stat">{completedTasks}/{tasks.length} ({taskPercent}%)</div>
      </div>

      <div>
        <div className="small">Routines</div>
        <div style={{fontSize:20, fontWeight:700}}>{routines.length}</div>
        <div className="small" style={{marginTop:8}}>Open the routines tab to mark today's habits.</div>
      </div>
    </div>
  );
}
