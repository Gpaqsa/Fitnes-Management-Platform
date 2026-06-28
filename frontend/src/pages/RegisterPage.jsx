import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("maintain");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !email || !password || !age || !height || !weight)
      return setError("Please fill in all required fields");
    if (password !== confirm) return setError("Passwords do not match");

    setLoading(true);
    try {
      await api.post("/api/accounts/register/", {
        username,
        email,
        password,
        password2: confirm,
        age: Number(age),
        gender,
        height: Number(height),
        weight: Number(weight),
        goal,
      });

      const loginRes = await api.post("/api/accounts/login/", {
        username,
        password,
      });
      const accessToken = loginRes?.data?.access || loginRes?.data?.token;
      const refreshToken = loginRes?.data?.refresh;

      if (accessToken) localStorage.setItem("accessToken", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);

      navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
          err?.response?.data?.message ||
          err?.response?.data?.non_field_errors?.[0] ||
          err.message ||
          "Registration failed",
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
            <span className="text-sm text-gray-700">Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Confirm password</span>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Age</span>
            <input
              type="number"
              min="1"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Gender</span>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Height (cm)</span>
            <input
              type="number"
              min="0"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Weight (kg)</span>
            <input
              type="number"
              min="0"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Goal</span>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="mt-1 p-2 border rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="lose">Lose Weight</option>
              <option value="maintain">Maintain Weight</option>
              <option value="gain">Gain Muscle</option>
            </select>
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
