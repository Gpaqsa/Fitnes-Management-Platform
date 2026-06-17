import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password)
      return setError("Name, email and password are required");
    if (password !== confirm) return setError("Passwords do not match");
    setLoading(true);
    try {
      const res = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });
      const token = res?.data?.token;
      if (token) localStorage.setItem("token", token);
      navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Registration failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Register</h1>
        <p className="text-gray-600 mb-4">Create a new account.</p>

        {error && <div className="mb-4 text-sm text-red-600">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Full name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Confirm password</span>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <button
            type="submit"
            className="mt-2 w-full bg-primary text-white py-2 rounded-md hover:opacity-95 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </div>

        <div className="mt-3 text-sm text-center">
          <Link to="/" className="text-gray-500 hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default RegisterPage;
