import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateTask() {
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "To Do",
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.title || !task.description) {
      alert("Fill all fields");
      return;
    }

    const existingTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    const newTask = {
      id: Date.now(),
      ...task,
    };

    const updatedTasks = [...existingTasks, newTask];

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 border border-slate-800 p-8 rounded-3xl w-full max-w-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-white">Create Task</h2>

        <input
          type="text"
          name="title"
          placeholder="Task title"
          value={task.title}
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white"
        />

        <textarea
          name="description"
          placeholder="Task description"
          value={task.description}
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white"
        />

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white"
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <button className="w-full bg-teal-400 text-slate-950 py-3 rounded-xl font-semibold">
          Add Task
        </button>
      </form>
    </div>
  );
}