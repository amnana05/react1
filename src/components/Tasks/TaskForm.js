import React, { useEffect, useState } from 'react';
import { createTask, updateTask, fetchCategories } from '../../api/taskAPI';
import '../../styles/components.css';

const initial = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
  categoryId: ''
};

function TaskForm({ onCreated, onUpdated, editingTask, onCancel }) {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const cats = await fetchCategories();
        setCategories(cats);
      } catch { /* ignore */ }
    })();
  }, []);

  useEffect(() => {
    if (editingTask) {
      setData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        status: editingTask.status || 'todo',
        priority: editingTask.priority || 'medium',
        dueDate: editingTask.dueDate ? editingTask.dueDate.substring(0,10) : '',
        categoryId: editingTask.categoryId || ''
      });
    } else {
      setData(initial);
    }
    setErrors({});
  }, [editingTask]);

  const validate = (d) => {
    const errs = {};
    if (!d.title || d.title.trim().length < 5 || d.title.trim().length > 100) errs.title = 'Tiêu đề 5-100 ký tự';
    if (d.description && d.description.length > 500) errs.description = 'Mô tả tối đa 500 ký tự';
    if (!['todo','in-progress','completed'].includes(d.status)) errs.status = 'Trạng thái không hợp lệ';
    if (!['low','medium','high'].includes(d.priority)) errs.priority = 'Độ ưu tiên không hợp lệ';
    if (!d.dueDate) errs.dueDate = 'Chọn ngày hạn';
    else {
      const today = new Date();
      today.setHours(0,0,0,0);
      const due = new Date(d.dueDate);
      if (due < today) errs.dueDate = 'Ngày hạn không được trong quá khứ';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...data, [name]: value };
    setData(next);
    setErrors(validate(next));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(data);
    if (Object.keys(v).length) {
      setErrors(v);
      const first = Object.keys(v)[0];
      const el = document.querySelector(`[name="${first}"]`);
      if (el) el.focus();
      return;
    }
    setSubmitting(true);
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask.id, {
          ...data,
          dueDate: data.dueDate,
          updatedAt: new Date().toISOString()
        });
        onUpdated && onUpdated(updated);
      } else {
        const created = await createTask({
          ...data,
          createdAt: new Date().toISOString(),
          createdBy: 1 // demo user id
        });
        onCreated && onCreated(created);
      }
      setData(initial);
    } catch (err) {
      let msg = 'Đã xảy ra lỗi';
      if (err instanceof TypeError && err.message === 'NETWORK') msg = 'Không thể kết nối đến server';
      else if (err.message?.startsWith('HTTP_')) msg = 'Lỗi máy chủ, vui lòng thử lại';
      alert(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3>{editingTask ? 'Chỉnh sửa Task' : 'Thêm Task mới'}</h3>
      <form onSubmit={handleSubmit} className="task-form" noValidate>
        <div className={`form-group ${errors.title ? 'has-error' : ''}`}>
          <label>Tiêu đề</label>
          <input name="title" value={data.title} onChange={handleChange} placeholder="Ví dụ: Học React Hooks" />
          {errors.title && <div className="field-error">{errors.title}</div>}
        </div>

        <div className={`form-group ${errors.description ? 'has-error' : ''}`}>
          <label>Mô tả</label>
          <textarea name="description" value={data.description} onChange={handleChange} placeholder="Mô tả tối đa 500 ký tự" />
          {errors.description && <div className="field-error">{errors.description}</div>}
        </div>

        <div className="form-row">
          <div className={`form-group ${errors.status ? 'has-error' : ''}`}>
            <label>Trạng thái</label>
            <select name="status" value={data.status} onChange={handleChange}>
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            {errors.status && <div className="field-error">{errors.status}</div>}
          </div>

          <div className={`form-group ${errors.priority ? 'has-error' : ''}`}>
            <label>Ưu tiên</label>
            <select name="priority" value={data.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            {errors.priority && <div className="field-error">{errors.priority}</div>}
          </div>

          <div className={`form-group ${errors.dueDate ? 'has-error' : ''}`}>
            <label>Hạn</label>
            <input type="date" name="dueDate" value={data.dueDate} onChange={handleChange} />
            {errors.dueDate && <div className="field-error">{errors.dueDate}</div>}
          </div>
        </div>

        <div className="form-group">
          <label>Danh mục</label>
          <select name="categoryId" value={data.categoryId} onChange={handleChange}>
            <option value="">-- Không chọn --</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="actions">
          {editingTask && <button type="button" className="btn-light" onClick={onCancel}>Hủy</button>}
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Đang lưu...' : (editingTask ? 'Cập nhật' : 'Thêm mới')}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;