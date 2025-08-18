import React, { useState } from "react";
import { register } from "../../api/authAPI";

function RegisterForm({ onRegister }) {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [formState, setFormState] = useState({ isSubmitting: false, error: null });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState({ isSubmitting: true, error: null });

    try {
      if (formData.username.length < 3) throw new Error("Username >= 3 ký tự");
      if (formData.password.length < 6) throw new Error("Password >= 6 ký tự");

      const { user, token } = await register(formData);
      localStorage.setItem("authToken", token);
      localStorage.setItem("user", JSON.stringify(user));
      onRegister(user);
    } catch (err) {
      setFormState({ isSubmitting: false, error: err.message });
    }
  };

  return (
    <div className="register-container">
      <h2>Đăng ký</h2>
      {formState.error && <p style={{ color: "red" }}>{formState.error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Tên đăng nhập"
          value={formData.username}
          onChange={handleInputChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleInputChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={formData.password}
          onChange={handleInputChange}
        />
        <button type="submit" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? "Đang đăng ký..." : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;
