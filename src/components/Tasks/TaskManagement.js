import React, { useEffect, useMemo, useState } from 'react';
import { fetchTasks, deleteTask } from '../../api/taskAPI';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import '../../styles/components.css';

function TaskManagement() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      if (err instanceof TypeError && err.message === 'NETWORK') setError('Kiểm tra kết nối mạng');
      else if (err.message?.startsWith('HTTP_')) setError('Lỗi máy chủ');
      else setError('Đã xảy ra lỗi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    let list = [...tasks];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q) || (t.description||'').toLowerCase().includes(q));
    }
    if (statusFilter !== 'all') list = list.filter(t => t.status === statusFilter);
    list.sort((a,b) => {
      if (sortBy === 'dueDate') return new Date(a.dueDate||0) - new Date(b.dueDate||0);
      if (sortBy === 'createdAt') return new Date(a.createdAt||0) - new Date(b.createdAt||0);
      if (sortBy === 'priority') {
        const rank = { low: 1, medium: 2, high: 3 };
        return (rank[b.priority]||0) - (rank[a.priority]||0);
      }
      return 0;
    });
    return list;
  }, [tasks, query, statusFilter, sortBy]);

  const handleCreated = (task) => {
    setTasks((prev) => [task, ...prev]);
  };
  const handleUpdated = (task) => {
    setTasks((prev) => prev.map(t => t.id === task.id ? task : t));
    setEditing(null);
  };
  const handleDelete = async (task) => {
    const ok = window.confirm(`Xóa task: "${task.title}"?`);
    if (!ok) return;
    try {
      await deleteTask(task.id);
      setTasks((prev) => prev.filter(t => t.id !== task.id));
    } catch (err) {
      alert('Không thể xóa. Vui lòng thử lại.');
    }
  };

  return (
    <div className="container">
      <div className="toolbar">
        <div className="search-box">
          <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Tìm theo tiêu đề/mô tả..." />
        </div>
        <div className="filters">
          <select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)}>
            <option value="all">Tất cả</option>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
            <option value="dueDate">Sắp xếp: Hạn</option>
            <option value="createdAt">Sắp xếp: Ngày tạo</option>
            <option value="priority">Sắp xếp: Ưu tiên</option>
          </select>
        </div>
      </div>

      <div className="grid">
        <div className="col">
          <TaskForm editingTask={editing} onCreated={handleCreated} onUpdated={handleUpdated} onCancel={()=>setEditing(null)} />
        </div>
        <div className="col">
          <TaskList tasks={filtered} onEdit={setEditing} onDelete={handleDelete} loading={loading} error={error} onRetry={load} />
        </div>
      </div>
    </div>
  );
}

export default TaskManagement;
