import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks = [], onEdit, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return <div className="empty-state">Chưa có tasks. Thêm task mới bên trái.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onEdit={() => onEdit(t)} onDelete={() => onDelete(t)} />
      ))}
    </div>
  );
}
