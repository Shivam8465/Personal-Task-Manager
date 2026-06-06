import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import './index.css';

// Use the deployed backend URL if available, otherwise default to local development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      const newTask = await res.json();
      // Add the new task to the top of the list
      setTasks([newTask, ...tasks]);
    } catch (err) {
      console.error("Error adding task", err);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const res = await fetch(`${API_URL}/${editingTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      const updatedTask = await res.json();
      setTasks(tasks.map(t => (t.id === updatedTask.id ? updatedTask : t)));
      setEditingTask(null);
    } catch (err) {
      console.error("Error updating task", err);
    }
  };

  const handleToggleTask = async (id, currentStatus) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !currentStatus })
      });
      const updatedTask = await res.json();
      setTasks(tasks.map(t => (t.id === id ? updatedTask : t)));
    } catch (err) {
      console.error("Error toggling task", err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error("Error deleting task", err);
    }
  };

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  const filteredTasks = tasks.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true; // For 'All'
  });

  return (
    <div className="app-container">
      <header>
        <h1>Task Master</h1>
        <p className="subtitle">Manage your day, the smart way.</p>
      </header>

      <main className="main-content">
        <aside className="sidebar">
          <TaskForm 
            onSubmit={editingTask ? handleUpdateTask : handleAddTask} 
            initialData={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </aside>

        <section className="task-board">
          <div className="board-header card">
            <div className="stats">
              <span className="badge badge-primary">Active: {activeCount}</span>
              <span className="badge badge-success">Completed: {completedCount}</span>
            </div>
            
            <div className="filters">
              {['All', 'Active', 'Completed'].map(f => (
                <button 
                  key={f} 
                  className={`btn-filter ${filter === f ? 'active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="task-list">
            {loading ? (
              <p className="empty-state">Loading tasks...</p>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state card">
                <h3>No tasks found</h3>
                <p>Enjoy your free time!</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                  onEdit={setEditingTask}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
