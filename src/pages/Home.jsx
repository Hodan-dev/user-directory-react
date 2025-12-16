import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto p-4 text-center">
      <h1 className="text-2xl font-semibold mb-4">
        User Directory App
      </h1>

      <p className="mb-6">
        This project demonstrates React basics with Tailwind CSS.
      </p>

      <Link
        to="/users"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        View Users
      </Link>
    </div>
  );
}
