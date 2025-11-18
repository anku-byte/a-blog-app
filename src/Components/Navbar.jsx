import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // ← icons

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
    setOpen(false);
  };

  return (
    <nav className="bg-emerald-700 bg-opacity-95 text-white fixed top-0 left-0 w-full shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold whitespace-nowrap hover:text-emerald-300 transition"
          onClick={() => setOpen(false)}
        >
          BlogWorld
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center text-lg font-medium">
          <Link to="/" className="hover:text-emerald-200 transition">
            Home
          </Link>

          {!user ? (
            <Link to="/login" className="hover:text-emerald-200 transition">
              Login
            </Link>
          ) : (
            <>
              <Link to="/create" className="hover:text-emerald-200 transition">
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

        {/* Hamburger Icon (Mobile) */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-emerald-800 bg-opacity-95 px-6 pb-4 flex flex-col gap-4 text-lg font-medium">

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="hover:text-emerald-200 transition py-1"
          >
            Home
          </Link>

          {!user ? (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="hover:text-emerald-200 transition py-1"
            >
              Login
            </Link>
          ) : (
            <>
              <Link
                to="/create"
                onClick={() => setOpen(false)}
                className="hover:text-emerald-200 transition py-1"
              >
                Write a Post
              </Link>

              <button
                onClick={handleLogout}
                className="text-left hover:text-red-300 transition py-1"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
