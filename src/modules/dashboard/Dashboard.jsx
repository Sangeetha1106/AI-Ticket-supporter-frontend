import { Link } from 'react-router-dom';
import { FaTicketAlt, FaHistory, FaUserCircle, FaRobot, FaTrain, FaBus, FaPlane } from 'react-icons/fa';

export default function Dashboard() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
              <FaUserCircle />
            </div>
            <h2 className="text-xl font-bold text-gray-800">John Doe</h2>
            <p className="text-gray-500 text-sm">john.doe@example.com</p>
            <Link to="/profile" className="mt-4 block w-full py-2 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors">
              Edit Profile
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <nav className="space-y-2">
              <Link to="/my-bookings" className="flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-xl font-medium">
                <FaTicketAlt /> My Bookings
              </Link>
              <Link to="/my-bookings" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
                <FaHistory /> Travel History
              </Link>
              <Link to="/ai-assistant" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
                <FaRobot /> AI Assistant
              </Link>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3 space-y-8">
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Upcoming Trips</h2>
              <Link to="/train" className="text-blue-600 font-medium hover:underline text-sm">Book New Trip</Link>
            </div>

            <div className="space-y-4">
              {/* Dummy Booking 1 */}
              <div className="border border-gray-100 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl">
                  <FaTrain />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-md font-bold uppercase">Confirmed</span>
                    <span className="text-gray-400 text-sm">#TRN-89210</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">London to Paris (Express 101)</h3>
                  <p className="text-gray-500 text-sm">Departs: Oct 24, 2026 at 08:00 AM</p>
                </div>
                <div>
                  <Link to="/my-bookings" className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium inline-block">
                    View Details
                  </Link>
                </div>
              </div>

              {/* Dummy Booking 2 */}
              <div className="border border-gray-100 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center text-2xl">
                  <FaPlane />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-md font-bold uppercase">Processing</span>
                    <span className="text-gray-400 text-sm">#FLT-44321</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">New York to London (Skyways)</h3>
                  <p className="text-gray-500 text-sm">Departs: Nov 05, 2026 at 06:00 PM</p>
                </div>
                <div>
                  <Link to="/my-bookings" className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium inline-block">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to="/train" className="bg-blue-600 text-white p-6 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-blue-700 transition-colors shadow-sm">
              <FaTrain className="text-3xl" />
              <span className="font-medium">Book Train</span>
            </Link>
            <Link to="/bus" className="bg-green-600 text-white p-6 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-green-700 transition-colors shadow-sm">
              <FaBus className="text-3xl" />
              <span className="font-medium">Book Bus</span>
            </Link>
            <Link to="/flight" className="bg-purple-600 text-white p-6 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-purple-700 transition-colors shadow-sm">
              <FaPlane className="text-3xl" />
              <span className="font-medium">Book Flight</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}