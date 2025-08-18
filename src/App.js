import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/Auth/LoginForm';
import Navbar from './components/Auth/Navbar';
import TaskManagement from './components/Tasks/TaskManagement';
import { isAuthenticated, logout } from './api/authAPI';
import './styles/App.css';

// Route bảo vệ: chỉ cho vào khi đã đăng nhập
function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

function App() {
  const [auth, setAuth] = React.useState(isAuthenticated());

  // Sau khi login thành công
  const handleLogin = () => setAuth(true);

  // Logout
  const handleLogout = () => {
    logout();        // xoá token/session
    setAuth(false);  // cập nhật lại state
  };

  return (
    <BrowserRouter>
      {/* Hiện Navbar khi đã đăng nhập */}
      {auth && <Navbar onLogout={handleLogout} />}

      <Routes>
        {/* Trang login */}
        <Route 
          path="/login" 
          element={
            auth 
              ? <Navigate to="/" replace /> 
              : <LoginForm onLogin={handleLogin} />
          } 
        />

        {/* Trang chính: Task Management */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <TaskManagement />
            </ProtectedRoute>
          } 
        />

        {/* Redirect khi route không tồn tại */}
        <Route 
          path="*" 
          element={<Navigate to={auth ? '/' : '/login'} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
