import { useState, useEffect } from 'react';

export default function TaskForm({ onSubmit, initialData, onCancel }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [dueDate, setDueDate] = useState(initialData?.dueDate || '');

  // Get today's local date string (YYYY-MM-DD) to use as a minimum date
  const localToday = new Date();
  const todayStr = localToday.getFullYear() + '-' + String(localToday.getMonth() + 1).padStart(2, '0') + '-' + String(localToday.getDate()).padStart(2, '0');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description || '');
      setDueDate(initialData.dueDate || '');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit({ title, description, dueDate });
    
    // Clear form if it's a new task
    if (!initialData) {
      setTitle('');
      setDescription('');
      setDueDate('');
    }
  };

  return (
    <form className="task-form card" onSubmit={handleSubmit}>
      <h3>{initialData ? 'Edit Task' : 'Add New Task'}</h3>
      <div className="form-group">
        <label>Title *</label>
        <input 
          type="text" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="What needs to be done?"
          required 
          autoFocus
        />
      </div>
      <div className="form-group">
        <label>Description (Optional)</label>
        <textarea 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          placeholder="Add details..."
          rows="3"
        />
      </div>
      <div className="form-group">
        <label>Due Date (Optional)</label>
        <input 
          type="date" 
          value={dueDate} 
          min={!initialData ? todayStr : undefined}
          onChange={e => setDueDate(e.target.value)} 
        />
      </div>
      <div className="form-actions">
        {initialData && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
          {initialData ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
