import React from 'react';
import { getCurrentUser } from '../../api/authAPI';
import '../../styles/components.css';

function Navbar({ onLogout }) {
  const user = getCurrentUser();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">🚀 Task Manager</span>
      </div>
      <div className="nav-right">
        {user && <span className="welcome">Xin chào, <b>{user.username}</b></span>}
        <button className="btn-logout" onClick={onLogout}>Đăng xuất</button>
      </div>
    </nav>
  );
}

export default Navbar;
