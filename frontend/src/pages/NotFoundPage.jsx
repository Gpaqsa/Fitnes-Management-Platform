import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-semibold text-gray-900">404</h1>
      <p className="text-gray-600">Page not found.</p>
      <Link to="/" className="text-primary hover:underline">
        Go home
      </Link>
    </main>
  );
}

export default NotFoundPage;
