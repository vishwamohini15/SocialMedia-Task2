import React, { useState } from "react";

export default function ForgotPassword({ onRouteChange }) {
  const [username, setUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("⚠️ Passwords do not match");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const idx = users.findIndex((u) => u.username === username);
    if (idx === -1) {
      setMessage("❌ User not found");
      return;
    }
    users[idx].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));
    setMessage("✅ Password updated successfully! You can login now.");
    setTimeout(() => onRouteChange("login"), 1200);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-50 to-pink-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6 text-yellow-600">
          Reset Password 🔒
        </h2>

        {message && (
          <div className="text-center mb-4 font-medium text-gray-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <input
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            type="password"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <input
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            type="password"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-400 text-white py-2 rounded-lg font-semibold hover:scale-[1.02] transition-transform">
            Update Password
          </button>
        </form>

        <div className="mt-6 text-sm text-center text-gray-700">
          <button
            onClick={() => onRouteChange("login")}
            className="text-yellow-600 hover:underline"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
