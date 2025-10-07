import React, { useState } from "react";

export default function Signup({ onRouteChange }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.username === username)) {
      setError("⚠️ Username already taken. Try another.");
      return;
    }

    const newUser = {
      id: Date.now(),
      email,
      username,
      password,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    setSuccess("🎉 Signup successful! You can login now.");
    setError("");
    setEmail("");
    setUsername("");
    setPassword("");

    setTimeout(() => onRouteChange("login"), 1200);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-50 to-blue-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6 text-green-600">
          Create Account 🌿
        </h2>

        {error && <div className="text-red-600 mb-4 text-center">{error}</div>}
        {success && (
          <div className="text-green-600 mb-4 text-center">{success}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2 rounded-lg font-semibold hover:scale-[1.02] transition-transform">
            Create Account
          </button>
        </form>

        <div className="mt-6 text-sm text-center text-gray-700">
          Already have an account?{" "}
          <button
            onClick={() => onRouteChange("login")}
            className="text-green-600 hover:underline ml-1"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
