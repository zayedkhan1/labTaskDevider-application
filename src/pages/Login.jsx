import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");
    const [name, setName] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Basic hardcoded users for demo:
    if (email === "admin@test.com" && password === "123") {
      login({ role: "admin", email });
      navigate("/admin");
    } else if (email.endsWith("@test.com")) {
      // Accept any password for user role if email ends with @test.com
      login({ role: "user", email });
      navigate("/user");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-blue-200 px-4">
  <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-lg">
    <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-left text-blue-700">Login</h2>

    {error && (
      <p className="text-red-600 mb-4 text-center font-semibold bg-red-100 p-2 rounded-lg">
        {error}
      </p>
    )}

    <form onSubmit={handleLogin} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block mb-1 font-medium text-gray-700">Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Email */}
      <div>
        <label className="block mb-1 font-medium text-gray-700">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      {/* Password */}
      <div>
        <label className="block mb-1 font-medium text-gray-700">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {/* Button */}
      <button
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-lg transition transform hover:scale-[1.02]"
        type="submit"
      >
        Login
      </button>
    </form>

    {/* Extra Options */}
    <p className="text-center text-gray-600 mt-5 text-sm">
      Don't have an account?{" "}
      <a href="/register" className="text-blue-600 hover:underline font-medium">
        Sign Up
      </a>
    </p>
  </div>
</div>

  );
}
/*
🔑 1. Login System
When you open the site, you see the Login Page.

There are two types of users:

Admin: email = admin@test.com & password = 123

User: Any email ending with @test.com (password can be anything). Example: user1@test.com, member@test.com

✅ What happens when you log in?

When you log in successfully:

A user object is saved to localStorage with a 7-day expiry using setWithExpiry().

Example stored data:

json
Copy code
{
  "value": { "email": "admin@test.com", "role": "admin" },
  "expiry": 1725555020000
}
Based on your role:

If Admin, you are redirected to /admin.

If User, you are redirected to /user.

✅ Logout

When you click Logout, the user data is removed from localStorage, and you are redirected to the login page.

🛠️ 2. Admin Dashboard
Only accessible to the admin user.

Features:

A form to create tasks.

A list of all tasks with their:

Title

Description

Deadline + Days left

Assigned User Email

Status (Pending or Completed)

✅ What happens when Admin creates a task?

When you submit the form:

A task object is created:

json
Copy code
{
  "id": 1725555053920,
  "title": "Build UI",
  "description": "Create responsive layout",
  "deadline": "2025-08-10",
  "assignedTo": "user1@test.com",
  "status": "pending"
}
It's added to a tasks array stored in localStorage.

All tasks are visible to the admin in real-time.

✅ When Admin marks a task as completed:

Clicking the Mark Completed button changes the status to "completed" in both state and localStorage.

👤 3. User Dashboard
Only accessible to user accounts.

Features:

Shows only tasks assigned to the logged-in user (filtered using email).

Displays:

Title, Description, Deadline, Days left

Status (Pending/Completed)

A Mark Completed button for pending tasks.

✅ What happens when User clicks Mark Completed?

Updates the task’s status to "completed" in localStorage.

The change also reflects in the Admin Dashboard because both dashboards use the same localStorage data.

💾 4. Data Storage
Tasks and User session are stored in localStorage.

Session expires automatically after 7 days (checked every time user logs in).

Data structure:

user → current logged-in user

tasks → array of task objects

🔄 5. Routing Logic
/ → Login page

/admin → Admin Dashboard (Protected, only admin can access)

/user → User Dashboard (Protected, only user can access)

Any other route redirects back to /.

✅ ProtectedRoute ensures:

If user is not logged in → Redirect to login

If role mismatch → Redirect to login

🎨 6. UI & Responsiveness
Built with Tailwind CSS → responsive on all devices:

Mobile: Tasks stacked in 1 column.

Tablet: 2-column grid.

Desktop: 3-column grid.

React Icons for better UI (logout, user, check, plus, etc.).

Framer Motion for smooth animations when loading tasks.

📌 7. Example Flow
1️⃣ Admin creates a task:

Title: "Design Logo"

Deadline: 2025-08-10

Assigned to: user1@test.com

2️⃣ User1 logs in:

Sees "Design Logo" in their dashboard.

Completes the task → Status changes to "completed".

3️⃣ Admin Dashboard updates:

"Design Logo" now shows as "completed" without needing refresh (because of state + localStorage sync).

✅ In short:

Admin creates/monitors tasks for everyone.

Users only see their own tasks.

Tasks update in real-time via localStorage.

Session stays alive for 7 days.

*/