import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="max-w-5xl mx-auto flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </div>
    </nav>
  );
}
