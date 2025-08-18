import React from 'react';
import { getCurrentUser } from '../../api/authAPI';
import '../../styles/components.css';

function Navbar({ onLogout }) {
  const user = getCurrentUser();
  return (
    <nav className="navbar">
      <div className="nav-left">Task Manager</div>
      <div className="nav-right">
        {user && <span className="welcome">Welcome, {user.username}</span>}
        <button className="btn-light" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;