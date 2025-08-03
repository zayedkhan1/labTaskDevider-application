import { useState } from "react";
import { FiPlus } from "react-icons/fi";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [deadline, setDeadline] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc || !deadline || !assignedTo) return;

    const task = {
      id: Date.now(),
      title,
      description: desc,
      deadline,
      assignedTo,
      status: "pending",
    };
    addTask(task);

    setTitle("");
    setDesc("");
    setDeadline("");
    setAssignedTo("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow mb-6 space-y-4 max-w-lg mx-auto"
    >
      <input
        type="text"
        placeholder="Task Title"
        className="w-full border px-4 py-2 rounded focus:outline-blue-400 focus:ring-2 focus:ring-blue-400"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Description"
        className="w-full border px-4 py-2 rounded focus:outline-blue-400 focus:ring-2 focus:ring-blue-400"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        rows={3}
        required
      />
      <input
        type="date"
        className="w-full border px-4 py-2 rounded focus:outline-blue-400 focus:ring-2 focus:ring-blue-400"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Assign to (User Email)"
        className="w-full border px-4 py-2 rounded focus:outline-blue-400 focus:ring-2 focus:ring-blue-400"
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
        required
      />
      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition flex items-center justify-center gap-2"
      >
        <FiPlus />
        Add Task
      </button>
    </form>
  );
}
