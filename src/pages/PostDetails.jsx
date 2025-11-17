import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function PostDetails({ posts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    const found = posts.find((p) => p.id === Number(id));
    setPost(found);

    const savedLikes = JSON.parse(localStorage.getItem("likes")) || {};
    if (savedLikes[id]) setLikes(savedLikes[id]);
  }, [id, posts]);

  const handleLike = () => {
    const updated = likes + 1;
    setLikes(updated);

    const saved = JSON.parse(localStorage.getItem("likes")) || {};
    saved[id] = updated;
    localStorage.setItem("likes", JSON.stringify(saved));
  };

  if (!post) {
    return (
      <div className="min-h-screen flex justify-center items-center text-white text-2xl">
        Post not found
      </div>
    );
  }

  return (
    <div className="bg-white/90 p-10 rounded-2xl shadow-lg max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-emerald-700">{post.title}</h1>

      {post.image && (
        <img
          src={post.image}
          className="w-full h-72 object-cover rounded-xl mt-4 shadow-md"
        />
      )}

      <p className="text-gray-600 mt-2">
        ✍️ {post.author} • 📅 {post.date}
      </p>

      <p className="text-lg text-gray-700 mt-4 italic">{post.description}</p>

      <div className="mt-4 text-gray-800 leading-relaxed">
        {post.content}
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={handleLike}
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg"
        >
          ❤️ Like ({likes})
        </button>

        <button
          onClick={() => navigate("/")}
          className="text-emerald-700 font-semibold hover:underline"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
