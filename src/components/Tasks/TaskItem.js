import React from "react";

const TaskItem = ({ task, onUpdate, onDelete }) => {
  return (
    <div className="task-item">
      <span>{task.title}</span>
      <div className="task-actions">
        <button onClick={() => onUpdate(task.id, { ...task, status: "done" })}>
          ✅
        </button>
        <button onClick={() => onDelete(task.id)}>❌</button>
      </div>
    </div>
  );
};

export default TaskItem;
