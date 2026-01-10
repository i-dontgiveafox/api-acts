import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  // 🔄 Load token from localStorage on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // 🔑 Handle login
  const handleLogin = async () => {
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/auth/login", {
        username,
        password,
      });

      setToken(res.data.access_token);
      localStorage.setItem("token", res.data.access_token);

      // Optionally show user info right away
      setProfile(res.data.user);

      alert("Login successful! Token saved.");
    } catch (err) {
    console.error("LOGIN ERROR:", err);
    console.error("RESPONSE:", err.response);
    setError(
      err.response?.data?.message ||
      err.message ||
      "Login failed."
    );
  }
  };


  // 👤 Fetch profile (protected route)
  const fetchProfile = async () => {
    setError("");
    if (!token) return alert("You must login first!");
    try {
      const res = await axios.get("http://localhost:3000/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch profile.");
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    setToken("");
    setProfile(null);
    localStorage.removeItem("token");
    alert("Logged out successfully.");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-6">
        <header className="mb-4 text-center">
          <h1 className="text-2xl font-semibold">WeChat</h1>
        </header>

        <div className="space-y-3">
          <input
            className="w-full px-3 py-2 rounded border border-gray-300 bg-gray-100 text-gray-900"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="w-full px-3 py-2 rounded border border-gray-300 bg-gray-100 text-gray-900"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex gap-3">
            <button
              className="flex-1 bg-blue-600 text-white rounded py-2 px-4"
              onClick={handleLogin}
            >
              Login
            </button>

            <button className="bg-transparent border border-gray-300 text-gray-700 rounded py-2 px-4" onClick={fetchProfile}>
              Get Profile
            </button>

            {token && (
              <button className="bg-red-500 text-white rounded py-2 px-4" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>
        </div>

        {profile && (
          <pre className="bg-gray-100 mt-4 p-3 rounded text-sm overflow-auto text-gray-800">
            {JSON.stringify(profile, null, 2)}
          </pre>
        )}

        {error && <p className="text-red-600 mt-3">{error}</p>}
      </div>
    </div>
  );
}

export default App;
