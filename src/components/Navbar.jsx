import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiUser, FiCheckCircle } from "react-icons/fi";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center mb-6 sticky top-0 z-50">
      <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
        <FiCheckCircle size={28} />
        Task Manager
      </h1>
      {user && (
        <div className="flex items-center gap-6 flex-wrap">
          <FiUser size={20} className="text-gray-700" />
          <span className="text-gray-700 font-medium truncate max-w-xs">
            {user.email} ({user.role})
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-red-600 transition whitespace-nowrap"
            aria-label="Logout"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
