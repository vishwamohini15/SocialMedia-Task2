import React, { useState } from "react";

export default function Login({ onRouteChange, onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      setError("");
      onLogin(user);
    } else {
      setError("❌ Invalid credentials. Please check username and password.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6 text-purple-600">
          Welcome Back 👋
        </h2>

        {error && <div className="text-red-600 mb-4 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg font-semibold hover:scale-[1.02] transition-transform">
            Login
          </button>
        </form>

        <div className="mt-6 text-sm text-center text-gray-700">
          <button
            onClick={() => onRouteChange("forgot")}
            className="text-purple-600 hover:underline mr-3"
          >
            Forgot password?
          </button>
          <div className="mt-2">
            Don’t have an account?{" "}
            <button
              onClick={() => onRouteChange("signup")}
              className="text-pink-600 hover:underline ml-1"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
