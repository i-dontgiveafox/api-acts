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
    <div className="min-h-screen bg-[#151B23] flex items-center justify-center p-4 text-white">
      <div className="w-full max-w-md flex flex-col items-center space-y-6">
        {/* Logo */}
        <i className="bx bxs-conversation text-8xl mb-2"></i>

        {/* App Name */}
        <h1 className="text-3xl font-bold m-0">Chatterly</h1>
        <h5 className="mb-6">Sign in to Chatterly</h5>

        {/* Login Form */}
        <div className="w-full rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-[#FAFAFA] mb-1 font-medium">Username</label>
            <input
              className="w-full px-4 py-2 rounded bg-[#5A5F66] border border-[#777777] text-white focus:outline-none focus:ring-0 focus:border-[#777777]"
              type="text"
              value={username}
              placeholder="..."
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[#FAFAFA] mb-1 font-medium">Password</label>
            <input
              className="w-full px-4 py-2 rounded bg-[#5A5F66] border border-[#777777] text-white focus:outline-none focus:ring-0 focus:border-[#777777]"
              type="password"
              value={password}
              placeholder="..."
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="w-full bg-green-600 text-[#FAFAFA] font-semibold rounded py-2 px-4 hover:bg-green-500 transition"
            onClick={handleLogin}
          >
            Login
          </button>

          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>

      </div>
    </div>
  );
}

export default Login;
