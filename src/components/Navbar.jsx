import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b">
      <h1 className="text-2xl font-bold">Ryze</h1>

      <div className="flex items-center space-x-8">
        <Link to="/" className="hover:text-gray-600">
          Home
        </Link>
        <Link to="/features" className="hover:text-gray-600">
          Features
        </Link>
        <Link to="/pricing" className="hover:text-gray-600">
          Pricing
        </Link>
        <button className="bg-black text-white px-4 py-2 rounded">
          Book a Demo
        </button>
      </div>
    </nav>
  );
}
