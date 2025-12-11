import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);

  // ❗ FIXED — This was missing!
  const apiUrl = import.meta.env.VITE_ENDPOINT_URL;

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${apiUrl}/check-user`, {
        username: username.trim(),
        password: password.trim()
      });

      if (res.data.exist) {
        setShowError(false);
        navigate("/todo");
      } else {
        setShowError(true);
      }
    } catch (err) {
      console.error("Login error:", err);
      setShowError(true);
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-blue-300">

      <div className="w-96 p-8 bg-white rounded-2xl shadow-2xl border-4 border-blue-300">

        <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-6 drop-shadow-lg font-serif tracking-wide">
          LOGIN
        </h1>

        {showError && (
          <div className="bg-blue-200 text-blue-900 p-3 rounded-lg font-semibold text-center border border-blue-400 mb-5 shadow-sm">
            Invalid username or password.
          </div>
        )}

        <div className="space-y-6">

          {/* Username */}
          <div>
            <label className="block text-blue-900 font-semibold mb-1">
              Username
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-blue-400 rounded-xl 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 shadow 
                         placeholder-blue-300"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username: jenn"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-blue-900 font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 border-2 border-blue-400 rounded-xl 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 shadow 
                         placeholder-blue-300"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password: 1234"
            />
          </div>

          {/* Login Button */}
          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3 bg-blue-500 text-white rounded-xl shadow-lg 
                       hover:bg-blue-600 transition-all duration-300 
                       font-bold text-lg border-2 border-blue-300"
          >
            LOGIN
          </button>
        </div>

      </div>

    </div>
  );
}

export default App;
