import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("taskManagerUser"));
    const { email, password } = formData;

    if (!savedUser) {
      alert("No account found. Please register first.");
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-teal-500 to-sky-500 p-10 text-slate-950">
          <p className="font-semibold mb-3">Taskora Workspace</p>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Organize your day with clarity and focus
          </h1>
          <p className="text-slate-900/80 leading-7">
            Track tasks, manage priorities, and keep your workflow simple in one modern dashboard.
          </p>
        </div>

        <div className="p-8 md:p-10">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400 mb-6">Login to continue to your dashboard</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-4 py-3 outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-4 py-3 outline-none focus:border-teal-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-400 text-slate-950 py-3 rounded-2xl font-semibold hover:bg-teal-300 transition"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-slate-400 mt-6">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-teal-400 font-semibold hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}