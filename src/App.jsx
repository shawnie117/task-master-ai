import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, Calendar, Clock, AlertCircle, Sparkles } from 'lucide-react';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('Medium');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input) return;
    setTasks([...tasks, { id: Date.now(), text: input, priority, completed: false, date: new Date().toLocaleDateString() }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const getPriorityColor = (p) => {
    switch (p) {
      case 'High': return 'text-red-500 bg-red-50 border-red-100';
      case 'Medium': return 'text-amber-500 bg-amber-50 border-amber-100';
      case 'Low': return 'text-emerald-500 bg-emerald-50 border-emerald-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Task Master AI</h1>
          </div>
          <p className="text-slate-500">Intelligent task management for focused productivity.</p>
        </header>

        <form onSubmit={addTask} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="What needs to be done?"
            className="flex-1 p-3 outline-none text-slate-700 font-medium"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="flex gap-2">
            <select 
              className="bg-slate-50 px-4 py-2 rounded-xl text-slate-600 font-semibold outline-none cursor-pointer border border-slate-100"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-all shadow-lg shadow-indigo-200">
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {tasks.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-slate-400 font-bold">All caught up!</h3>
              <p className="text-slate-300 text-sm">Add a task to start your day.</p>
            </div>
          )}
          {tasks.map(task => (
            <div 
              key={task.id} 
              className={`group bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-4 transition-all hover:shadow-md ${task.completed ? 'opacity-60' : ''}`}
            >
              <button onClick={() => toggleTask(task.id)} className="transition-transform active:scale-90">
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300 group-hover:text-indigo-400" />
                )}
              </button>
              
              <div className="flex-1 min-w-0">
                <p className={`font-semibold truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                  {task.text}
                </p>
                <div className="flex gap-4 mt-1">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {task.date}
                  </span>
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 transition-all hover:bg-red-50 rounded-xl"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {tasks.length > 0 && (
          <div className="mt-12 p-6 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl text-white shadow-xl shadow-indigo-100">
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" /> AI Priority Tip
            </h3>
            <p className="text-indigo-100 text-sm leading-relaxed">
              {tasks.filter(t => t.priority === 'High' && !t.completed).length > 0 
                ? "You have high-priority tasks pending. Focus on completing them first to maintain momentum!" 
                : "Great job! You've cleared your high-priority items. Time to tackle the medium-priority tasks."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
