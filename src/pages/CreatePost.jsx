import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

export default function CreatePost({ addPost, user }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    image: "",
    description: "",
    content: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [preview, setPreview] = useState(false);

  const schema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters long"),
    image: z
      .string()
      .url("Enter a valid image URL (starting with https://)")
      .or(z.literal("")),
    description: z
      .string()
      .min(10, "Description should be at least 10 characters"),
    content: z.string().min(30, "Content should be at least 30 characters long"),
  });

 const handleSubmit = (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  const validation = schema.safeParse(formData);

  if (!validation.success) {
    const firstError =
      validation.error?.issues?.[0]?.message ||
      "Invalid input. Please check your fields.";

    setError(firstError);
    return;
  }

  const newPost = {
    id: Date.now(),
    ...formData,
    author: user?.email || "Guest",
    date: new Date().toLocaleDateString(),
  };

  // Add post + navigate AFTER saving
  addPost(newPost, () => {
    navigate(`/post/${newPost.id}`);
  });

  setSuccess("Post Published Successfully!");
};


  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-10 w-full max-w-3xl border border-emerald-200">
        <h2 className="text-4xl font-bold text-emerald-700 mb-6 text-center">
         Write a New Post
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md mb-4 text-sm">
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-md mb-4 text-sm animate-pulse">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-400"
              placeholder="Enter blog title"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Image URL (optional)
            </label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-400"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Short Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-400"
              placeholder="A brief summary of your post"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Content</label>
            <textarea
              rows="6"
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-400"
              placeholder="Write your full story here..."
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-between mt-4">
            <button
              type="button"
              onClick={() => setPreview(!preview)}
              className="text-emerald-600 font-semibold hover:underline"
            >
              {preview ? "Hide Preview" : "Preview Post"}
            </button>

            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Publish
            </button>
          </div>
        </form>

        {/* Preview */}
        {preview && (
          <div className="mt-10 border-t border-gray-200 pt-6">
            <h3 className="text-2xl font-bold text-emerald-700 mb-2">
              {formData.title || "Post Title Preview"}
            </h3>
            {formData.image && (
              <img
                src={formData.image}
                alt="Preview"
                className="rounded-xl h-64 w-full object-cover mb-4 shadow-md"
              />
            )}
            <p className="text-gray-700 mb-2 italic">
              {formData.description || "Short description will appear here..."}
            </p>
            <div className="max-h-60 overflow-y-auto text-gray-800 leading-relaxed border border-gray-100 rounded-lg p-3 bg-gray-50">
              {formData.content || "Full post content will appear here..."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
