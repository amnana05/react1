import React from 'react';
import '../../styles/components.css';

const prettyStatus = (s) => ({ 'todo': 'Todo', 'in-progress': 'In Progress', 'completed': 'Completed' }[s] || s);
const badgeClass = (p) => ({ low: 'badge-low', medium: 'badge-medium', high: 'badge-high' }[p] || 'badge-medium');

function TaskItem({ task, onEdit, onDelete }) {
  return (
    <div className="task-item">
      <div className="task-main">
        <h4>{task.title}</h4>
        {task.description && <p className="muted">{task.description}</p>}
        <div className="meta">
          <span className={`badge ${badgeClass(task.priority)}`}>{task.priority}</span>
          <span className="chip">{prettyStatus(task.status)}</span>
          {task.dueDate && <span className="chip">🗓 {new Date(task.dueDate).toLocaleDateString()}</span>}
        </div>
      </div>
      <div className="task-actions">
        <button className="btn-light" onClick={() => onEdit(task)}>Sửa</button>
        <button className="btn-danger" onClick={() => onDelete(task)}>Xóa</button>
      </div>
    </div>
  );
}

export default TaskItem;