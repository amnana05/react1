import React, { useEffect, useRef, useState } from 'react';
import { login } from '../../api/authAPI';
import * as V from '../../utils/validation';
import ErrorMessage from '../Common/ErrorMessage';

function LoginForm({ onLogin }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [formState, setFormState] = useState({ isSubmitting: false, error: null, errors: {} });
  const userRef = useRef(null);

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  const validate = (data) => V.validateLogin ? V.validateLogin(data) : {};

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formData, [name]: value };
    setFormData(next);
    setFormState((s) => ({ ...s, errors: validate(next), error: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate(formData);
    if (Object.keys(errors).length) {
      setFormState((s) => ({ ...s, errors }));
      const first = Object.keys(errors)[0];
      if (first === 'username') userRef.current?.focus();
      return;
    }

    try {
      setFormState((s) => ({ ...s, isSubmitting: true, error: null }));
      const { user } = await login(formData);
      setFormState((s) => ({ ...s, isSubmitting: false }));
      onLogin?.(user);
    } catch (err) {
      setFormState({ isSubmitting: false, error: err.message || 'Đăng nhập thất bại', errors: {} });
    }
  };

  return (
    <div className="card login-card">
      <h1>Đăng nhập</h1>
      {formState.error && <ErrorMessage message={formState.error} />}
      <form onSubmit={handleSubmit} noValidate>
        <div className={`form-control ${formState.errors.username ? 'has-error' : ''}`}>
          <label>Username</label>
          <input
            ref={userRef}
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="admin"
          />
          {formState.errors.username && <small className="error-text">{formState.errors.username}</small>}
        </div>

        <div className={`form-control ${formState.errors.password ? 'has-error' : ''}`}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="123456"
          />
          {formState.errors.password && <small className="error-text">{formState.errors.password}</small>}
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit" className="btn btn--primary" disabled={formState.isSubmitting}>
            {formState.isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </div>
      </form>

      <div className="muted" style={{ marginTop: 16 }}>
        Demo: <b>admin</b> / <b>123456</b>
      </div>
    </div>
  );
}

export default LoginForm;
