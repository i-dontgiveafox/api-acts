import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate(); // for redirecting after login

  // 🔑 Handle login
  const handleLogin = async () => {
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/auth/login", {
        username,
        password,
      });

      // Save token & profile state
      setToken(res.data.access_token);
      setProfile(res.data.user);

      // Save token & user to localStorage for persistence
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login successful! Token saved.");
      navigate("/chat"); // redirect to Chat page
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError(err.response?.data?.message || err.message || "Login failed.");
    }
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

          <button
            className="w-full bg-blue-600 text-white rounded py-2 px-4"
            onClick={handleLogin}
          >
            Login
          </button>

          {error && <p className="text-red-600 mt-3">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;
