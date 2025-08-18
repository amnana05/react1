import React from 'react';
import TaskItem from './TaskItem';
import '../../styles/components.css';

function TaskList({ tasks, onEdit, onDelete, loading, error, onRetry }) {
  if (loading) return <div className="center"><div className="spinner"/></div>;
  if (error) return (
    <div className="error-state">
      <p>{error}</p>
      {onRetry && <button className="btn-light" onClick={onRetry}>Thử lại</button>}
    </div>
  );
  if (!tasks || tasks.length === 0) return (
    <div className="empty-state">
      <img alt="Empty" src="https://cdn.jsdelivr.net/gh/edent/SuperTinyIcons/images/svg/clipboard.svg" width="64" height="64" />
      <p>Chưa có task nào. Hãy thêm task mới!</p>
    </div>
  );

  return (
    <div className="task-list">
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TaskList;
