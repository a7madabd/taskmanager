import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { fullName, email, password, confirmPassword } = formData;

    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const user = {
      fullName,
      email,
      password,
    };

    localStorage.setItem("taskManagerUser", JSON.stringify(user));
    alert("Account created successfully!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-sky-500 to-indigo-500 p-10 text-white">
          <p className="font-semibold mb-3">Create your account</p>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Start managing your tasks in a smarter way
          </h1>
          <p className="text-white/80 leading-7">
            Build your workspace, organize your ideas, and move your tasks from to-do to done.
          </p>
        </div>

        <div className="p-8 md:p-10">
          <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
          <p className="text-slate-400 mb-6">Register and start using Taskora</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-4 py-3 outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-4 py-3 outline-none focus:border-sky-400"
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
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-4 py-3 outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-4 py-3 outline-none focus:border-sky-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-sky-400 text-slate-950 py-3 rounded-2xl font-semibold hover:bg-sky-300 transition"
            >
              Register
            </button>
          </form>

          <p className="text-sm text-slate-400 mt-6">
            Already have an account?{" "}
            <Link to="/" className="text-sky-400 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}