import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import TaskCard from "../components/tasks/TaskCard";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const handleDeleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 hidden md:flex md:flex-col">
        <h1 className="text-3xl font-bold text-teal-400 mb-10">Taskora</h1>

        <nav className="space-y-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full text-left px-4 py-3 rounded-2xl bg-teal-500/10 text-teal-400 font-medium"
          >
            Dashboard
          </button>

          {/* ✅ تم التعديل هون */}
          <button
            onClick={() => navigate("/tasks")}
            className="w-full text-left px-4 py-3 rounded-2xl text-slate-300 hover:bg-slate-800 transition"
          >
            My Tasks
          </button>

          <button
            onClick={() => navigate("/create")}
            className="w-full text-left px-4 py-3 rounded-2xl text-slate-300 hover:bg-slate-800 transition"
          >
            Create Task
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="w-full text-left px-4 py-3 rounded-2xl text-slate-300 hover:bg-slate-800 transition"
          >
            Profile
          </button>
        </nav>

        <div className="mt-auto bg-slate-800 rounded-3xl p-5">
          <p className="text-sm text-slate-400 mb-2">Productivity Tip</p>
          <h3 className="text-lg font-semibold mb-2">Focus on one task</h3>
          <p className="text-sm text-slate-400">
            Finish your most important task first before moving to the next one.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-slate-400 text-sm">Welcome back</p>
            <h2 className="text-3xl font-bold mt-1">Manage Your Tasks</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/create")}
              className="bg-teal-400 text-slate-950 px-5 py-3 rounded-2xl font-semibold hover:bg-teal-300 transition"
            >
              + New Task
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-3 rounded-2xl font-semibold hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Hero */}
        <div className="bg-gradient-to-r from-teal-500 to-sky-500 rounded-3xl p-8 mb-8 text-slate-950">
          <p className="font-semibold mb-2">Today’s Progress</p>
          <h3 className="text-4xl font-bold mb-3">Stay on top of your workflow</h3>
          <p className="max-w-2xl text-slate-900/80">
            Track your daily tasks, organize priorities, and keep your project moving with a clean workspace.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400 text-sm">Total Tasks</p>
            <h3 className="text-4xl font-bold mt-2">{tasks.length}</h3>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400 text-sm">In Progress</p>
            <h3 className="text-4xl font-bold text-sky-400 mt-2">
              {tasks.filter((t) => t.status === "In Progress").length}
            </h3>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400 text-sm">Completed</p>
            <h3 className="text-4xl font-bold text-teal-400 mt-2">
              {tasks.filter((t) => t.status === "Done").length}
            </h3>
          </div>
        </div>

        {/* Task Columns */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* To Do */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5">
            <h3 className="text-xl font-bold mb-4">To Do</h3>
            <div className="space-y-4">
              {tasks
                .filter((task) => task.status === "To Do")
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    description={task.description}
                    status={task.status}
                    onDelete={handleDeleteTask}
                  />
                ))}
            </div>
          </div>

          {/* In Progress */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5">
            <h3 className="text-xl font-bold mb-4">In Progress</h3>
            <div className="space-y-4">
              {tasks
                .filter((task) => task.status === "In Progress")
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    description={task.description}
                    status={task.status}
                    onDelete={handleDeleteTask}
                  />
                ))}
            </div>
          </div>

          {/* Completed */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5">
            <h3 className="text-xl font-bold mb-4">Completed</h3>
            <div className="space-y-4">
              {tasks
                .filter((task) => task.status === "Done")
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    description={task.description}
                    status={task.status}
                    onDelete={handleDeleteTask}
                  />
                ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}