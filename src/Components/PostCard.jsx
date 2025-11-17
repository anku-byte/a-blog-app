import { Link } from "react-router-dom";

export default function PostCard({ post, deletePost }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 mb-4">
      <h2 className="text-xl font-semibold text-purple-600 mb-2">{post.title}</h2>
      <p className="text-gray-600 mb-3">{post.description}</p>
      <div className="flex justify-between items-center">
        <Link
          to={`/post/${post.id}`}
          className="text-purple-500 font-medium hover:underline"
        >
          Read More
        </Link>
        <button
          onClick={() => deletePost(post.id)}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
