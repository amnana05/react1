import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout, isAuthenticated } from '../../api/authAPI';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <Link to="/home">Task Manager</Link>
        </div>
        <nav>
          {isAuthenticated() ? (
            <>
              <span className="welcome">Welcome, <b>{user?.username}</b></span>
              <button className="btn btn--link" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link className="btn btn--small" to="/login">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
