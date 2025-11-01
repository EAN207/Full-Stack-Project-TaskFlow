import React, { useEffect, useState } from 'react';
import axios from 'axios';

function dayKey(date=new Date()){
  return date.toISOString().slice(0,10);
}

export default function RoutineTracker(){
  const [routines, setRoutines] = useState([]);
  const [name, setName] = useState('');

  useEffect(()=>{ fetch(); }, []);
  const fetch = async ()=> {
    try{
      const res = await axios.get('/api/routines');
      setRoutines(res.data);
    }catch(err){ console.error(err); }
  };

  const add = async () => {
    if(!name.trim()) return;
    const res = await axios.post('/api/routines', { name });
    setRoutines([res.data, ...routines]);
    setName('');
  };

  const toggle = async (id) => {
    await axios.post(`/api/routines/${id}/toggle`, { date: dayKey() });
    fetch();
  };

  const remove = async (id) => {
    await axios.delete(`/api/routines/${id}`);
    setRoutines(routines.filter(r=> r._id!==id));
  };

  const today = dayKey();
  return (
    <div>
      <div className="title">Daily Routines</div>
      <div className="controls" style={{marginBottom:12}}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Add routine (e.g. Meditation)" />
        <button className="primary" onClick={add}>Add</button>
      </div>

      <ul className="list">
        {routines.map(r => {
          const completed = r.history && r.history[today] === true;
          return (
            <li className="item" key={r._id}>
              <div>
                <div style={{textDecoration: completed? 'line-through':'none'}}>{r.name}</div>
                <div className="muted small">Streak info in dashboard</div>
              </div>
              <div style={{display:'flex', gap:8}}>
                <button className="primary" onClick={()=>toggle(r._id)} style={{background: completed? '#f59e0b':'#10b981'}}>{completed? 'Undo':'Done'}</button>
                <button onClick={()=>remove(r._id)} style={{background:'transparent', border:'none', color:'#ef4444', cursor:'pointer'}}>✕</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
