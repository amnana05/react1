import React from 'react';
import Navbar from '../components/Auth/Navbar';
import TaskManagement from '../components/Tasks/TaskManagement';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="page-container">
        <TaskManagement />
      </main>
    </>
  );
}
