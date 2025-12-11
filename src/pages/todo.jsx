import { useEffect, useState } from "react";
import axios from "axios";
import AddModal from "../components/AddModal";

function Todo() {
  const apiUrl = import.meta.env.VITE_ENDPOINT_URL;

  const [titles, setTitles] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [tasksByTitle, setTasksByTitle] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load all titles
  const loadTitles = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${apiUrl}/get-titles`);
      setTitles(res.data.titles);
      setIsLoading(false);
    } catch (err) {
      console.error("Error loading titles:", err);
    }
  };

  // Load tasks under a title
  const loadTasks = async (titleId) => {
    try {
      const res = await axios.get(`${apiUrl}/get-lists/${titleId}`);
      setTasksByTitle((prev) => ({
        ...prev,
        [titleId]: res.data.lists
      }));
    } catch (err) {
      console.error("Error loading lists:", err);
    }
  };

  useEffect(() => {
    loadTitles();
  }, []);

  const toggleExpand = async (id) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    await loadTasks(id);
  };

  return (
    <div className="min-h-screen bg-blue-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-xl p-6 border border-blue-200">

        <div className="flex justify-between items-center mb-5">
          <h1 className="text-2xl font-bold text-blue-800">Your To-Do Titles</h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition"
          >
            + Add New
          </button>
        </div>

        {isLoading ? (
          <p className="text-blue-500 text-center">Loading…</p>
        ) : titles.length === 0 ? (
          <p className="text-blue-400 text-center">No titles found.</p>
        ) : (
          <ul className="space-y-3">
            {titles.map((t) => (
              <li
                key={t.id}
                className="bg-blue-50 p-4 rounded-lg shadow border border-blue-200"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-blue-700 font-semibold">{t.title}</h2>

                  <button
                    onClick={() => toggleExpand(t.id)}
                    className="text-blue-600 hover:underline"
                  >
                    {expandedId === t.id ? "Hide" : "View"}
                  </button>
                </div>

                {expandedId === t.id && (
                  <ul className="mt-3 list-disc pl-5 text-blue-800 text-sm">
                    {(tasksByTitle[t.id] || []).map((task) => (
                      <li key={task.id}>
                        {task.list_desc}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {showModal && (
        <AddModal hide={() => setShowModal(false)} onTaskAdded={loadTitles} />
      )}
    </div>
  );
}

export default Todo;
