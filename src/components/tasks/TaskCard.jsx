import { useNavigate } from "react-router-dom";

export default function TaskCard({
  id,
  title,
  description,
  status,
  onDelete,
}) {
  const navigate = useNavigate();

  const getStatusStyle = () => {
    if (status === "High Priority") return "bg-red-500/15 text-red-300";
    if (status === "Medium Priority") return "bg-amber-500/15 text-amber-300";
    if (status === "In Progress") return "bg-sky-500/15 text-sky-300";
    if (status === "Done") return "bg-teal-500/15 text-teal-300";
    if (status === "To Do") return "bg-violet-500/15 text-violet-300";
    return "bg-slate-700 text-slate-300";
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 hover:border-slate-600 transition">
      <h4 className="text-lg font-semibold text-white">{title}</h4>
      <p className="text-sm text-slate-400 mt-2 leading-6">{description}</p>

      <div className="flex items-center justify-between mt-4">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle()}`}
        >
          {status}
        </span>

        <div className="flex items-center gap-2">
          {/* Edit */}
          <button
            onClick={() => navigate(`/edit/${id}`)}
            className="bg-sky-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-sky-600 transition"
          >
            Edit
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(id)}
            className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}