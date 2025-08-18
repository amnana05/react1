import React, { useState } from 'react';
import { login } from '../../api/authAPI';
import '../../styles/components.css';

function LoginForm({ onLogin }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [formState, setFormState] = useState({ isSubmitting: false, error: null, fieldErrors: {} });

  const validate = (data) => {
    const errors = {};
    if (!data.username || data.username.trim().length < 3) errors.username = 'Username phải có ít nhất 3 ký tự';
    if (!data.password || data.password.length < 6) errors.password = 'Password phải có ít nhất 6 ký tự';
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
    // realtime validation
    const fieldErrors = validate({ ...formData, [name]: value });
    setFormState((s) => ({ ...s, fieldErrors }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validate(formData);
    if (Object.keys(fieldErrors).length > 0) {
      setFormState((s) => ({ ...s, fieldErrors }));
      const firstErrorField = Object.keys(fieldErrors)[0];
      const el = document.querySelector(`[name="${firstErrorField}"]`);
      if (el) el.focus();
      return;
    }
    setFormState({ isSubmitting: true, error: null, fieldErrors: {} });
    try {
      const { user } = await login(formData);
      onLogin(user);
    } catch (err) {
      let message = 'Đã xảy ra lỗi';
      if (err instanceof TypeError && err.message === 'NETWORK') message = 'Không thể kết nối đến server';
      else if (err.message === 'INVALID_CREDENTIALS') message = 'Sai username hoặc password';
      else if (err.message?.startsWith('HTTP_')) message = 'Lỗi máy chủ, vui lòng thử lại';
      else if (err.message === 'USERNAME_INVALID' || err.message === 'PASSWORD_INVALID') message = 'Thông tin đăng nhập không hợp lệ';
      setFormState({ isSubmitting: false, error: message, fieldErrors: {} });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Đăng nhập</h2>
        {formState.error && <div className="error-banner">{formState.error}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${formState.fieldErrors.username ? 'has-error' : ''}`}>
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Nhập username"
              autoFocus
            />
            {formState.fieldErrors.username && <div className="field-error">{formState.fieldErrors.username}</div>}
          </div>

          <div className={`form-group ${formState.fieldErrors.password ? 'has-error' : ''}`}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Nhập password"
            />
            {formState.fieldErrors.password && <div className="field-error">{formState.fieldErrors.password}</div>}
          </div>

          <button type="submit" className="btn-primary" disabled={formState.isSubmitting}>
            {formState.isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>
        <div className="login-help">
          <p><strong>Demo:</strong> admin / 123456</p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;