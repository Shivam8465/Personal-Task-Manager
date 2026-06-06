export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  // Create a local YYYY-MM-DD string for today to compare safely without timezone issues
  const today = new Date();
  const todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  
  // A string comparison like "2026-06-03" < "2026-06-04" works perfectly and avoids UTC bugs
  const isOverdue = task.dueDate && !task.completed && task.dueDate < todayStr;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
    }
  };

  return (
    <div className={`task-item card ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-checkbox">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => onToggle(task.id, task.completed)} 
        />
      </div>
      <div className="task-content">
        <h4 className="task-title">{task.title}</h4>
        {task.description && <p className="task-desc">{task.description}</p>}
        {task.dueDate && (
          <span className={`task-date badge ${isOverdue ? 'badge-danger' : 'badge-default'}`}>
            Due: {new Date(task.dueDate).toLocaleDateString()}
            {isOverdue && ' (Overdue)'}
          </span>
        )}
      </div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)} className="btn-icon edit-btn" title="Edit">✎</button>
        <button onClick={handleDelete} className="btn-icon delete-btn" title="Delete">🗑</button>
      </div>
    </div>
  );
}
