import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LoginForm from "./pages/LoginForm";
import TaskManagement from "./pages/TaskManagement";

const App = () => {
  const [user, setUser] = useState(null);

  const handleLogout = () => setUser(null);

  return (
    <div>
      {user ? (
        <>
          <Navbar user={user} onLogout={handleLogout} />
          <TaskManagement />
        </>
      ) : (
        <LoginForm onLogin={setUser} />
      )}
    </div>
  );
};

export default App;
