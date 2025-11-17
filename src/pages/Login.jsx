import { useState } from "react";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

/**
 * Strong validation schema:
 * - username (optional on login view, required on signup)
 * - email (valid email)
 * - password (min 6, must have letter & number)
 */
const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be <= 30 characters")
    .optional(),
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Za-z]/, "Password must include at least one letter")
    .regex(/[0-9]/, "Password must include at least one number"),
});

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Validate input with Zod
    const parsed = loginSchema.safeParse({
      // username is optional for login, but schema expects optional - we'll provide value anyway
      username: formData.username || undefined,
      email: formData.email,
      password: formData.password,
    });

    if (!parsed.success) {
      // Build a friendly message from zod issues (show first error)
      const issues = parsed.error.issues;
      const first = issues[0];
      const field = first.path?.[0] ?? "field";
      setError(`${field}: ${first.message}`);
      return;
    }

    try {
      // Signup flow
      if (!isLogin) {
        // check if a user with same email already exists
        const existing = JSON.parse(localStorage.getItem("user"));
        if (existing && existing.email === formData.email) {
          setError("An account with this email already exists. Please log in instead.");
          return;
        }

        // Save user (for simplicity we keep single user object)
        const saved = {
          username: formData.username || formData.email.split("@")[0],
          email: formData.email,
          password: formData.password,
        };
        localStorage.setItem("user", JSON.stringify(saved));
        localStorage.setItem("loggedIn", "true");
        setUser(saved);
        navigate("/");
        return;
      }

      // Login flow
      const storedRaw = localStorage.getItem("user");
      if (!storedRaw) {
        setError("No account found. Please sign up first.");
        return;
      }

      const stored = JSON.parse(storedRaw);

      if (stored.email !== formData.email) {
        setError("No account found with this email. Please check the email or sign up.");
        return;
      }

      if (stored.password !== formData.password) {
        setError("Incorrect password. Try again or reset your password.");
        return;
      }

      // Successful login
      localStorage.setItem("loggedIn", "true");
      setUser(stored);
      navigate("/");
    } catch (err) {
      // Unexpected error — give a useful message for debugging while user-friendly
      console.error("Login error:", err);
      setError(
        err?.message ? `Unexpected error: ${err.message}` : "An unexpected error occurred. Please try again."
      );
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4">
      <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
          {isLogin ? "Login to BlogWorld" : "Create your account"}
        </h2>

        <p className="text-center text-gray-600 mb-4">
          {isLogin ? "Enter your email and password." : "Choose a username, provide an email and secure password."}
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username (min 3 chars)"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none"
            />
          )}

          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none"
          />

          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password (min 6, letters + numbers)"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-semibold"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="text-center mt-4 text-gray-700">
          {isLogin ? (
            <>
              New here?{" "}
              <button
                onClick={() => {
                  setIsLogin(false);
                  setError("");
                }}
                className="text-emerald-600 font-semibold hover:underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => {
                  setIsLogin(true);
                  setError("");
                }}
                className="text-emerald-600 font-semibold hover:underline"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
