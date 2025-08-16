import React from 'react';
import './Confirm.css';

export default function Confirm({ open, message = 'Bạn có chắc?', onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="confirm-overlay">
      <div className="confirm-card">
        <p className="confirm-message">{message}</p>
        <div className="confirm-actions">
          <button onClick={onCancel} className="btn">Hủy</button>
          <button onClick={onConfirm} className="btn btn--danger">Xóa</button>
        </div>
      </div>
    </div>
  );
}

// helper fallback for code that expects confirmDelete
export function confirmDelete(message = 'Bạn có chắc muốn xóa?') {
  return window.confirm(message);
}
