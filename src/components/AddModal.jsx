import { useState } from "react";
import axios from "axios";

export default function AddModal({ hide, onTaskAdded }) {
  const apiUrl = import.meta.env.VITE_ENDPOINT_URL;

  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([""]);
  const [loading, setLoading] = useState(false);

  const addTask = () => setTasks([...tasks, ""]);
  const removeTask = (index) =>
    setTasks(tasks.filter((_, i) => i !== index));

  const saveTasks = async () => {
    if (!title.trim() || tasks.some((t) => t.trim() === "")) {
      return alert("Please complete all fields.");
    }

    setLoading(true);

    try {
      await axios.post(`${apiUrl}/add-to-do`, {
        username: "Admin",
        title,
        lists: [{ list_desc: tasks }]
      });

      onTaskAdded();
      hide();
    } catch (error) {
      console.error(error);
      alert("Error saving tasks.");
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-blue-900/20 backdrop-blur-sm flex justify-center items-center z-50 p-4">

      <div className="w-full max-w-md bg-gradient-to-br from-blue-100 to-blue-200 p-6 rounded-2xl shadow-xl border-2 border-blue-300">

        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl text-blue-900 font-semibold">Add New To-Do</h3>
          <button onClick={hide} className="text-blue-700 hover:text-blue-900">✕</button>
        </div>

        {/* Title Input */}
        <label className="text-blue-900 font-medium">Title</label>
        <input
          className="w-full p-3 border-2 border-blue-300 rounded-xl mb-4 shadow-sm"
          placeholder="Enter title…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Tasks Input */}
        <label className="text-blue-900 font-medium">Tasks</label>
        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
          {tasks.map((task, index) => (
            <div key={index} className="flex gap-2">
              <input
                value={task}
                onChange={(e) => {
                  const updated = [...tasks];
                  updated[index] = e.target.value;
                  setTasks(updated);
                }}
                className="flex-1 p-2 border-2 border-blue-300 rounded-xl shadow-sm"
                placeholder={`Task ${index + 1}`}
              />
              <button
                className="bg-red-400 text-white px-3 rounded-lg shadow hover:bg-red-500"
                onClick={() => removeTask(index)}
              >
                Del
              </button>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={addTask}
            className="px-4 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition"
          >
            + Task
          </button>

          <button
            disabled={loading}
            onClick={saveTasks}
            className={`px-5 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition ${
              loading && "opacity-50 cursor-not-allowed"
            }`}
          >
            {loading ? "Saving…" : "Save"}
          </button>
        </div>

      </div>
    </div>
  );
}
