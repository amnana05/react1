import React from "react";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <h2>Task Manager</h2>
      <div className="navbar-user">
        {user && <span>Xin chào, {user.username}</span>}
        <button onClick={onLogout}>Đăng xuất</button>
      </div>
    </nav>
  );
};

export default Navbar;
