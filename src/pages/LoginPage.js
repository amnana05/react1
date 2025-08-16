import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginForm from '../components/Auth/LoginForm';
import Navbar from '../components/Auth/Navbar';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/home';

  return (
    <>
      <Navbar />
      <main className="page-container">
        <LoginForm onLogin={() => navigate(from, { replace: true })} />
      </main>
    </>
  );
}
export default LoginPage;
