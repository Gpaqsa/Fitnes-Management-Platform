import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold text-gray-900">Register</h1>
      <p className="text-gray-600">Create a new account.</p>
      <Link to="/" className="text-primary hover:underline">
        Back to home
      </Link>
    </main>
  );
}

export default RegisterPage;
