import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("taskManagerUser"));
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <p className="text-slate-400 text-sm mb-2">User Profile</p>
              <h1 className="text-4xl font-bold text-white">
                {user?.fullName || "User"}
              </h1>
              <p className="text-slate-400 mt-2">
                {user?.email || "No email found"}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-3 rounded-2xl font-semibold hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">Total Tasks</p>
              <h2 className="text-3xl font-bold mt-2">{tasks.length}</h2>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">In Progress</p>
              <h2 className="text-3xl font-bold text-sky-400 mt-2">
                {tasks.filter((task) => task.status === "In Progress").length}
              </h2>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">Completed</p>
              <h2 className="text-3xl font-bold text-teal-400 mt-2">
                {tasks.filter((task) => task.status === "Done").length}
              </h2>
            </div>
          </div>

          <div className="mt-8 bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-4">Account Information</h3>

            <div className="space-y-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">Full Name</p>
                <div className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3">
                  {user?.fullName || "Not Available"}
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-1">Email Address</p>
                <div className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3">
                  {user?.email || "Not Available"}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-teal-400 text-slate-950 px-5 py-3 rounded-2xl font-semibold hover:bg-teal-300 transition"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}