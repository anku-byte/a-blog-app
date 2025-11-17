import { Link } from "react-router-dom";

export default function Home({ posts, user }) {
  const samplePosts = [
    {
      id: 1,
      title: "Exploring the Magic of Nature",
      description:
        "Nature is the ultimate source of peace and beauty. In this post, we explore how spending time outdoors improves well-being...",
    },
    {
      id: 2,
      title: "Top 5 Books That Changed My Life",
      description:
        "Books can reshape the way we think and feel. Here are five must-read books that deeply influenced my perspective...",
    },
    {
      id: 3,
      title: "A Journey Through Minimalism",
      description:
        "Simplifying life can bring clarity and purpose. Let’s explore how minimalism impacts productivity and happiness...",
    },
  ];

  const displayedPosts = posts.length ? posts : samplePosts;

  return (
    <div className="py-16 px-6 text-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="mt-10 mb-10">
        <h1 className="text-5xl font-bold mb-4 text-left">Welcome to BlogWorld</h1>
        <p className="text-lg mb-6 text-left max-w-2xl">
          Discover inspiring stories, personal experiences, and creative ideas shared by people around the world.
        </p>
        {user ? (
          <Link
            to="/create"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
          >
            Write a Post
          </Link>
        ) : (
          <Link
            to="/login"
            className="bg-green-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition"
          >
            Join Community
          </Link>
        )}
      </section>

      {/* Posts Section */}
      <section className="flex gap-6 mt-40 overflow-x-auto pb-6 snap-x snap-mandatory">
        {displayedPosts.map((post) => (
          <div
            key={post.id}
            className="min-w-[300px] max-w-sm bg-blue-100 shadow-md rounded-2xl p-6 flex-shrink-0 hover:shadow-lg transition-all duration-300 snap-start"
          >
            <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4 line-clamp-3">{post.description}</p>
            {user ? (
              <Link
                to={`/post/${post.id}`}
                className="text-blue-600 font-medium hover:underline"
              >
                Read More →
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-green-600 font-medium hover:underline"
              >
                 Read →
              </Link>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
