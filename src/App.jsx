import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import CreatePost from "./pages/CreatePost";
import PostDetails from "./pages/PostDetails";
import { useState, useEffect } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(localStorage.getItem("user") || null);

  // Load posts on start
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(saved);
  }, []);

 const addPost = (newPost, callback) => {
  const updated = [...posts, newPost];
  setPosts(updated);
  localStorage.setItem("posts", JSON.stringify(updated));

  if (callback) callback(); // Navigate only AFTER save
};


  return (
    <Router>
      {/* Background gradient wrapper */}
      <div
        className="min-h-screen w-full flex flex-col"
        style={{
          background: "linear-gradient(65deg, #064E3B, #c7d2fe,#BFDBFE)",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
        }}
      >
        <Navbar user={user} setUser={setUser} />

        {/* Page Content */}
        <div className="flex-1 w-full max-w-6xl mx-auto px-6 py-10">
          <Routes>
            <Route
              path="/"
              element={<Home posts={posts} user={user} />}
            />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route
              path="/create"
              element={<CreatePost addPost={addPost} user={user} />}
            />
            <Route path="/post/:id" element={<PostDetails posts={posts} />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="text-center py-4 text-gray-700 font-medium border-t border-gray-300">
          © {new Date().getFullYear()} Made with ❤️ by Ankita
        </footer>
      </div>
    </Router>
  );
}
