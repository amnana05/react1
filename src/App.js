import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/Auth/LoginForm';
import Navbar from './components/Auth/Navbar';
import TaskManagement from './components/Tasks/TaskManagement';
import { isAuthenticated, logout } from './api/authAPI';
import './styles/App.css';

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

function App() {
  const [auth, setAuth] = React.useState(isAuthenticated());

  const handleLogin = () => setAuth(true);
  const handleLogout = () => { logout(); setAuth(false); };

  return (
    <BrowserRouter>
      {auth && <Navbar onLogout={handleLogout} />}
      <Routes>
        <Route path="/login" element={auth ? <Navigate to="/" replace /> : <LoginForm onLogin={handleLogin} />} />
        <Route path="/" element={<ProtectedRoute><TaskManagement /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to={auth ? '/' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
