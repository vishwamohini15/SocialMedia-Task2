import React, { useState } from "react";

export default function PostCard({ post, currentUser, onDelete, onEdit, onUpdate }) {
  const [liked, setLiked] = useState(post.likes.includes(currentUser?.username));
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  function toggleLike() {
    if (!currentUser) return;
    let newLikes = [...post.likes];
    if (newLikes.includes(currentUser.username)) {
      newLikes = newLikes.filter((u) => u !== currentUser.username);
      setLiked(false);
    } else {
      newLikes.push(currentUser.username);
      setLiked(true);
    }
    setLikesCount(newLikes.length);
    onUpdate({ ...post, likes: newLikes });
  }

  function addComment(e) {
    e.preventDefault();
    if (!commentText.trim() || !currentUser) return;
    const nextComments = [
      ...post.comments,
      { id: Date.now(), author: currentUser.username, text: commentText },
    ];
    onUpdate({ ...post, comments: nextComments });
    setCommentText("");
    setShowComments(true);
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 overflow-hidden border border-gray-100">
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <img
            src={`https://i.pravatar.cc/50?u=${post.author.username}`}
            alt="avatar"
            className="rounded-full border"
          />
          <div>
            <div className="font-semibold text-gray-800">{post.author.name}</div>
            <div className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleString()}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={onEdit} className="text-sm text-blue-600 hover:underline">
            Edit
          </button>
          <button onClick={onDelete} className="text-sm text-red-600 hover:underline">
            Delete
          </button>
        </div>
      </div>

      {post.imgId !== undefined && (
        <img
          src={`https://picsum.photos/id/${post.imgId}/600/400`}
          alt="post"
          className="w-full object-cover"
        />
      )}

      <div className="p-3">
        <p className="mb-2 text-gray-700">{post.text}</p>

        <div className="flex items-center gap-4 text-sm">
          <button onClick={toggleLike} className="flex items-center gap-1 hover:text-pink-500">
            <HeartIcon filled={liked} /> {likesCount}
          </button>
          <button
            onClick={() => setShowComments((s) => !s)}
            className="hover:text-blue-500"
          >
            💬 {post.comments.length} Comments
          </button>
        </div>

        {showComments && (
          <div className="mt-3 border-t pt-3">
            {post.comments.map((c) => (
              <div key={c.id} className="mb-2">
                <div className="text-sm font-semibold">{c.author}</div>
                <div className="text-sm text-gray-700">{c.text}</div>
              </div>
            ))}

            <form onSubmit={addComment} className="mt-2 flex gap-2">
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 border px-3 py-1 rounded-lg"
              />
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Post
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill={filled ? "red" : "none"}
      stroke={filled ? "red" : "currentColor"}
      strokeWidth="1.5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.8 7.2C20.2 5.6 18.9 4.5 17.3 4.2C15.9 3.9 14.4 4.6 13.6 5.7L12 7.6L10.4 5.7C9.6 4.6 8.1 3.9 6.7 4.2C5.1 4.5 3.8 5.6 3.2 7.2C2.1 9.8 3.3 13 6.5 15.6L12 20L17.5 15.6C20.7 13 21.9 9.8 20.8 7.2Z" />
    </svg>
  );
}
