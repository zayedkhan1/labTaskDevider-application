import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import TaskList from "../components/TaskList";

export default function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState(
    () => JSON.parse(localStorage.getItem("tasks")) || []
  );

  const updateTaskStatus = (id, status) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, status } : t
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const userTasks = tasks.filter((task) => task.assignedTo === user.email);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <motion.div
        className="p-4 md:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700 truncate">
          Welcome, {user.email}
        </h1>
        <TaskList tasks={userTasks} updateTaskStatus={updateTaskStatus} />
      </motion.div>
    </div>
  );
}
