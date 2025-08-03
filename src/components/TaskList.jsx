import { motion } from "framer-motion";
import { FiCheckCircle, FiClock, FiUser } from "react-icons/fi";

export default function TaskList({ tasks, updateTaskStatus, admin }) {
  const getDaysLeft = (deadline) => {
    const diff = new Date(deadline) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="grid gap-6 max-w-7xl mx-auto md:grid-cols-2 lg:grid-cols-3 px-4">
      {tasks.length === 0 && (
        <p className="text-center text-gray-500 col-span-full">No tasks found</p>
      )}
      {tasks.map((task) => (
        <motion.div
          key={task.id}
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="font-bold text-xl text-blue-600 mb-1 flex items-center gap-2 truncate">
            <FiCheckCircle
              className={
                task.status === "completed" ? "text-green-600" : "text-gray-400"
              }
              size={22}
            />
            <span>{task.title}</span>
          </h3>
          <p className="text-gray-700 mb-2 flex-grow">{task.description}</p>
          <p className="text-sm text-gray-500 mb-1 flex items-center gap-1 whitespace-nowrap">
            <FiClock /> Deadline: {task.deadline} ({getDaysLeft(task.deadline)} days left)
          </p>
          <p className="text-sm text-gray-500 mb-1 flex items-center gap-1 whitespace-nowrap truncate">
            <FiUser /> Assigned to: {task.assignedTo}
          </p>
          <p className="text-sm mb-2">
            Status:{" "}
            <span
              className={
                task.status === "completed" ? "text-green-600" : "text-red-600"
              }
            >
              {task.status}
            </span>
          </p>
          {task.status !== "completed" && (
            <button
              onClick={() => updateTaskStatus(task.id, "completed")}
              className="mt-auto w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex items-center justify-center gap-2"
            >
              <FiCheckCircle size={18} />
              Mark Completed
            </button>
          )}
        </motion.div>
      ))}
    </div>
  );
}
