import React, { useEffect, useState } from "react";
import PostCard from "../shared/PostCard";

export default function Home({ user, onLogout }) {
  const [posts, setPosts] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  // Random names for seeded users
  const randomNames = [
    "Amit", "Riya", "Rohan", "Sita", "Karan", "Priya", "Neha", "Vikram", "Tara", "Manish",
    "Ananya", "Kabir", "Simran", "Arjun", "Sneha", "Rahul", "Isha", "Nikhil", "Ravina", "Aarav",
    "Diya", "Kunal", "Anjali", "Rakesh", "Meera", "Tanvi", "Vivek", "Pooja", "Gaurav", "Mitali"
  ];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("posts") || "[]");
    if (stored.length === 0) {
      const seeded = Array.from({ length: 30 }).map((_, i) => ({
        id: Date.now() + i,
        author: { username: `user${i + 1}`, name: randomNames[i % randomNames.length] },
        text: `🌈 “${randomNames[i % randomNames.length]}” just posted this beautiful moment #${i + 1}!`,
        imgId: (i * 3 + 10) % 200,
        likes: [],
        comments: [],
        createdAt: new Date().toISOString(),
      }));
      localStorage.setItem("posts", JSON.stringify(seeded));
      setPosts(seeded);
    } else {
      setPosts(stored);
    }
  }, []);

  function savePosts(next) {
    setPosts(next);
    localStorage.setItem("posts", JSON.stringify(next));
  }

  function handleCreate(newPost) {
    savePosts([newPost, ...posts]);
    setShowCreate(false);
  }

  function handleDelete(postId) {
    savePosts(posts.filter((p) => p.id !== postId));
  }

 function handleUpdate(updated) {
  const next = posts.map((p) => (p.id === updated.id ? { ...p, ...updated } : p));
  savePosts(next);
  setEditingPost(null);
}

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-pink-50 to-white">
      {/* Sticky Gradient Header */}
      <header className="sticky top-0 z-10 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white shadow-lg p-4 flex items-center justify-between rounded-b-lg">
        <div>
          <h1 className="lg:text-2xl font-bold "> Social Media</h1>
          <div className="text-sm opacity-90  ml-5">Hello, {user?.username}</div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCreate(true)}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full transition"
          >
            + Create Post
          </button>
          <button
            onClick={onLogout}
            className="px-3 py-2 bg-white/20 hover:bg-white/30 rounded-full transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Create Form */}
      <div className="max-w-7xl mx-auto p-4">
        {showCreate && (
          <CreatePostForm
            onCreate={handleCreate}
            onCancel={() => setShowCreate(false)}
            user={user}
          />
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={user}
              onDelete={() => handleDelete(post.id)}
              onEdit={() => setEditingPost(post)}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      {editingPost && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-20">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-lg relative">
            <h3 className="text-lg font-semibold mb-3">✏️ Edit Post</h3>
            <CreatePostForm
              initial={editingPost}
              onCreate={(val) => handleUpdate(val)}
              onCancel={() => setEditingPost(null)}
              isEdit
            />
          </div>
        </div>
      )}
    </div>
  );
}

function CreatePostForm({ onCreate, onCancel, user, initial = null, isEdit = false }) {
  const [text, setText] = useState(initial?.text || "");
  const [imgId, setImgId] = useState(initial?.imgId || Math.floor(Math.random() * 200));

 function handleSubmit(e) {
  e.preventDefault();

  const post = {
    ...initial, // ✅ keep old data like id, likes, comments
    id: initial?.id || Date.now(),
    author: initial?.author || { username: user.username, name: user.username },
    text,
    imgId,
    likes: initial?.likes || [],
    comments: initial?.comments || [],
    createdAt: initial?.createdAt || new Date().toISOString(),
  };

  onCreate(post);
}


  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-lg space-y-3 border border-gray-100"
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="💭 What's on your mind?"
        className="w-full border p-2 rounded-lg focus:outline-none focus:ring focus:ring-pink-300"
        required
      />
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <input
          value={imgId}
          onChange={(e) => setImgId(Number(e.target.value))}
          type="number"
          className="border rounded px-2 py-1 w-24"
        />
        <span>🖼️ Use picsum ID (1–200)</span>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => setImgId(Math.floor(Math.random() * 200))}
            className="px-3 py-1 border rounded-lg hover:bg-gray-100"
          >
            Random
          </button>
          <button
            type="submit"
            className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg"
          >
            {isEdit ? "Update" : "Post"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
