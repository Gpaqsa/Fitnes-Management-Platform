import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold text-gray-900">Login</h1>
      <p className="text-gray-600">Sign in to your account.</p>
      <Link to="/" className="text-primary hover:underline">
        Back to home
      </Link>
    </main>
  );
}

export default LoginPage;
