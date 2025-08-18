import React, { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api/taskAPI";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const TaskManagement = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const handleAdd = async (task) => {
    const newTask = await addTask(task);
    setTasks([...tasks, newTask]);
  };

  const handleUpdate = async (id, updatedTask) => {
    const res = await updateTask(id, updatedTask);
    setTasks(tasks.map((t) => (t.id === id ? res : t)));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="task-management">
      <h2>Danh sách công việc</h2>
      <TaskForm onAdd={handleAdd} />
      <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
};

export default TaskManagement;
