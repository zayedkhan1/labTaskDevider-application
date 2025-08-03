import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function AdminDashboard() {
  const [tasks, setTasks] = useState(
    () => JSON.parse(localStorage.getItem("tasks")) || []
  );

  const addTask = (task) => {
    const updatedTasks = [...tasks, task];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const updateTaskStatus = (id, status) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, status } : t
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <motion.div
        className="p-4 md:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          Admin Dashboard
        </h1>
        <TaskForm addTask={addTask} />
        <TaskList tasks={tasks} updateTaskStatus={updateTaskStatus} admin />
      </motion.div>
    </div>
  );
}
