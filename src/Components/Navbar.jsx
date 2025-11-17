import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-emerald-700 bg-opacity-90 text-white py-4 px-8 flex justify-between items-center shadow-md fixed top-0 left-0 w-full z-50">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold tracking-wide hover:text-emerald-300 transition"
      >
        BlogWorld 
      </Link>

      {/* Navigation Links */}
      <div className="flex space-x-6 text-lg font-medium">
        <Link
          to="/"
          className="hover:text-emerald-200 transition"
        >
          Home
        </Link>

        {!user ? (
          // Show Login before login
          <Link
            to="/login"
            className="hover:text-emerald-200 transition"
          >
            Login
          </Link>
        ) : (
          <>
            <Link
              to="/create"
              className="hover:text-emerald-200 transition"
            >
              Write a Post
            </Link>
            <button
              onClick={handleLogout}
              className="hover:text-red-300 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
