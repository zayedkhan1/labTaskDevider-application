Live Website Link: https://taskifytasks.netlify.app/
# working procedure :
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
