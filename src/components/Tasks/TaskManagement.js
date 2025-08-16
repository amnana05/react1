import React, { useEffect, useState } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../../api/taskAPI';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import LoadingSpinner from '../Common/LoadingSpinner';
import Confirm, { confirmDelete } from '../Common/Confirm';
import ErrorMessage from '../Common/ErrorMessage';

export default function TaskManagement() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Không thể lấy tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (taskData) => {
    try {
      const created = await createTask(taskData);
      setTasks((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      throw err;
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const updated = await updateTask(id, updates);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setEditing(null);
      return updated;
    } catch (err) {
      throw err;
    }
  };

  const requestDelete = (task) => {
    // try helper confirm first (fallback); we also open modal
    const ok = confirmDelete();
    if (ok) {
      handleDelete(task.id);
      return;
    }
    // otherwise show modal as well (optional)
    setToDelete(task);
    setConfirmOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setToDelete(null);
      setConfirmOpen(false);
    } catch (err) {
      setError(err.message || 'Xóa thất bại');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="task-page">
      <h2>Task Management</h2>
      {error && <ErrorMessage message={error} />}
      <div className="task-area">
        <div className="task-form-column">
          <TaskForm
            key={editing ? `edit-${editing.id}` : 'new'}
            initialData={editing}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </div>
        <div className="task-list-column">
          <TaskList tasks={tasks} onEdit={(t) => setEditing(t)} onDelete={requestDelete} />
        </div>
      </div>

      <Confirm
        open={confirmOpen}
        message={`Xóa task "${toDelete?.title}" ?`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => handleDelete(toDelete.id)}
      />
    </div>
  );
}
