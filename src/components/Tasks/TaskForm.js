import React, { useEffect, useState } from 'react';
import { validateTask } from '../../utils/validation';

const empty = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
};

export default function TaskForm({ initialData = null, onCreate, onUpdate, onCancel }) {
  const [form, setForm] = useState(initialData ? { ...initialData } : empty);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const isEdit = !!initialData;

  useEffect(() => {
    setForm(initialData ? { ...initialData } : empty);
    setErrors({});
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validateTask(form);
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setSubmitting(true);
    try {
      if (isEdit) {
        await onUpdate(initialData.id, form);
      } else {
        await onCreate(form);
        setForm(empty);
      }
    } catch (err) {
      setErrors({ global: err.message || 'Lỗi khi lưu task' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3>{isEdit ? 'Chỉnh sửa task' : 'Thêm task mới'}</h3>
      {errors.global && <div className="error-box">{errors.global}</div>}
      <form onSubmit={handleSubmit}>
        <div className={`form-control ${errors.title ? 'has-error' : ''}`}>
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} />
          {errors.title && <small className="error-text">{errors.title}</small>}
        </div>

        <div className={`form-control ${errors.description ? 'has-error' : ''}`}>
          <label>Description</label>
          <textarea name="description" value={form.description || ''} onChange={handleChange} />
          {errors.description && <small className="error-text">{errors.description}</small>}
        </div>

        <div className="form-row">
          <div className="form-control">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="form-control">
            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className={`form-control ${errors.dueDate ? 'has-error' : ''}`}>
          <label>Due date</label>
          <input type="date" name="dueDate" value={form.dueDate || ''} onChange={handleChange} />
          {errors.dueDate && <small className="error-text">{errors.dueDate}</small>}
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn btn--primary" type="submit" disabled={submitting}>
            {submitting ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Tạo task'}
          </button>
          {isEdit && (
            <button type="button" className="btn btn--muted" onClick={onCancel} style={{ marginLeft: 8 }}>
              Hủy
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
