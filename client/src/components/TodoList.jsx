import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

export default function TodoList(){
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Medium');

  useEffect(()=>{ fetchTasks(); }, []);

  const fetchTasks = async () => {
    try{
      const res = await axios.get('/api/tasks');
      setTasks(res.data);
    }catch(err){ console.error(err); }
  };

  const addTask = async () => {
    if(!text.trim()) return;
    const res = await axios.post('/api/tasks', { text, priority });
    setTasks([res.data, ...tasks]);
    setText('');
  };

  const toggle = async (id) => {
    const res = await axios.put(`/api/tasks/${id}/toggle`);
    setTasks(tasks.map(t=> t._id===id?res.data:t));
  };

  const remove = async (id) => {
    await axios.delete(`/api/tasks/${id}`);
    setTasks(tasks.filter(t=> t._id!==id));
  };

  return (
    <div>
      <div className="title">To-Do</div>
      <div className="controls" style={{marginBottom:12}}>
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Add a task..." />
        <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <button className="primary" onClick={addTask}>Add</button>
      </div>

      <ul className="list">
        <AnimatePresence>
        {tasks.map(task => (
          <motion.li className="item" key={task._id}
            initial={{opacity:0, y:-6}} animate={{opacity:1, y:0}} exit={{opacity:0, scale:0.98}}>
            <div style={{display:'flex', gap:10, alignItems:'center'}}>
              <input type="checkbox" checked={task.completed} onChange={()=>toggle(task._id)} />
              <div>
                <div style={{textDecoration: task.completed? 'line-through':'none'}}>{task.text}</div>
                <div className="muted small">Priority: {task.priority}</div>
              </div>
            </div>
            <div>
              <button onClick={()=>remove(task._id)} style={{background:'transparent', border:'none', color:'#ef4444', cursor:'pointer'}}>✕</button>
            </div>
          </motion.li>
        ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
