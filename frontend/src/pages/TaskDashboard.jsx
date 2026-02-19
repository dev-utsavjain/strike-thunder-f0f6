import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-slate-200">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-500 flex items-center justify-center shadow-soft">
            <Icon name="CheckSquare" className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">TaskFlow</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
            <Icon name="ListChecks" className="inline w-4 h-4 mr-1" />
            <span id="task-counter">0</span> tasks
          </span>
        </div>
      </div>
    </header>
  );
};

const TaskCard = ({ task, onToggle, onDelete }) => {
  const isCompleted = task.status === 'completed';
  return (
    <div className="group bg-white rounded-xl shadow-soft border border-slate-100 p-4 md:p-5 flex items-start gap-4 transition hover:shadow-lg hover:-translate-y-1 duration-300">
      <button
        onClick={() => onToggle(task.id)}
        className={`mt-1 w-5 h-5 rounded-md border-2 flex items-center justify-center transition ${isCompleted ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300 hover:border-indigo-400'}`}
        aria-label={isCompleted ? 'Mark as active' : 'Mark as completed'}
      >
        {isCompleted && <Icon name="Check" className="w-3 h-3 text-white" />}
      </button>
      <div className="flex-1">
        <h3 className={`font-semibold text-slate-800 ${isCompleted ? 'line-through opacity-60' : ''}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className={`mt-1 text-sm text-slate-600 ${isCompleted ? 'line-through opacity-60' : ''}`}>
            {task.description}
          </p>
        )}
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500 transition"
        aria-label="Delete task"
      >
        <Icon name="Trash2" className="w-4 h-4" />
      </button>
    </div>
  );
};

const EmptyState = ({ filter }) => {
  const messages = {
    all: 'No tasks yet. Add one above to get started!',
    active: 'No active tasks. Great job!',
    completed: 'No completed tasks yet.',
  };
  return (
    <div className="text-center py-12">
      <img
        src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop&auto=format"
        alt="Empty state"
        className="mx-auto w-48 h-32 object-cover rounded-2xl shadow-soft mb-6"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Empty';
        }}
      />
      <p className="text-slate-500">{messages[filter]}</p>
    </div>
  );
};

export default function TaskDashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Simulate fetching tasks on mount
  useEffect(() => {
    const mockTasks = [
      { id: 1, title: 'Design new landing page', description: 'Create wireframes and mockups', status: 'active' },
      { id: 2, title: 'Review pull requests', description: 'Check open PRs on GitHub', status: 'completed' },
      { id: 3, title: 'Update documentation', status: 'active' },
    ];
    setTasks(mockTasks);
  }, []);

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return t.status === 'active';
    if (filter === 'completed') return t.status === 'completed';
    return true;
  });

  const handleAdd = () => {
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim() || null,
      status: 'active',
    };
    setTasks([newTask, ...tasks]);
    setTitle('');
    setDescription('');
  };

  const handleToggle = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status: t.status === 'active' ? 'completed' : 'active' } : t
    ));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  useEffect(() => {
    document.getElementById('task-counter').textContent = tasks.length;
  }, [tasks]);

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <section className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Stay on top of your work</h2>
            <p className="mt-3 text-slate-600">Add tasks, track progress, and never miss a deadline.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
              <button
                onClick={handleAdd}
                className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-semibold shadow-soft hover:bg-indigo-600 active:scale-95 transition"
              >
                Add Task
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              {['all', 'active', 'completed'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === f ? 'bg-indigo-500 text-white shadow-soft' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <span className="text-sm text-slate-500">{filteredTasks.length} of {tasks.length}</span>
          </div>

          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <EmptyState filter={filter} />
            ) : (
              filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
              ))
            )}
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 md:px-6 py-8 text-center text-slate-500 text-sm">
        Built with React + Tailwind CSS • TaskFlow © {new Date().getFullYear()}
      </footer>
    </>
  );
}