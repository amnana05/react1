import React from 'react';

export default function TaskItem({ task, onEdit, onDelete }) {
  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-card-header">
        <h4>{task.title}</h4>
        <div className="task-meta">
          <span className={`status status-${task.status}`}>{task.status}</span>
          <span className="priority">{task.priority}</span>
        </div>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-footer">
        <small>Due: {task.dueDate}</small>
        <div>
          <button className="btn btn--small" onClick={onEdit}>Edit</button>
          <button className="btn btn--small btn--danger" onClick={onDelete} style={{ marginLeft: 8 }}>Delete</button>
        </div>
      </div>
    </div>
  );
}
