import { Link } from 'react-router-dom';
import { FaUserCircle, FaRobot } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-tight">
          <FaRobot className="text-2xl" />
          <span>AI Ticket Supporter</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <Link to="/train" className="hover:text-blue-600 transition-colors">Trains</Link>
          <Link to="/bus" className="hover:text-blue-600 transition-colors">Buses</Link>
          <Link to="/flight" className="hover:text-blue-600 transition-colors">Flights</Link>
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
        </div>

        {/* Auth / Profile Actions */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium hidden sm:block">
            Log in
          </Link>
          <Link to="/profile" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors">
            <FaUserCircle className="text-xl" />
            <span>Profile</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}