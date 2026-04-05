import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "To Do",
  });

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const selectedTask = storedTasks.find((task) => task.id === Number(id));

    if (selectedTask) {
      setTask(selectedTask);
    }
  }, [id]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const updatedTasks = storedTasks.map((item) =>
      item.id === Number(id) ? task : item
    );

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 border border-slate-800 p-8 rounded-3xl w-full max-w-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-white">Edit Task</h2>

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

        <button className="w-full bg-sky-400 text-slate-950 py-3 rounded-xl font-semibold hover:bg-sky-300 transition">
          Update Task
        </button>
      </form>
    </div>
  );
}