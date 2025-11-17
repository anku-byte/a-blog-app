import PostCard from "./PostCard";

export default function PostList({ posts, deletePost }) {
  if (posts.length === 0) {
    return <p className="text-gray-500 text-center mt-8">No posts yet. Create one!</p>;
  }

  return (
    <div className="mt-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} deletePost={deletePost} />
      ))}
    </div>
  );
}
