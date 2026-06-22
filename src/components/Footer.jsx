import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 md:px-8 mt-auto border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-white text-xl font-bold tracking-tight">AI Ticket Supporter</h3>
          <p className="text-sm text-gray-400">
            Simplifying travel with the power of Artificial Intelligence. Book smarter, travel better.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/train" className="hover:text-white transition-colors">Book Trains</Link></li>
            <li><Link to="/bus" className="hover:text-white transition-colors">Book Buses</Link></li>
            <li><Link to="/flight" className="hover:text-white transition-colors">Book Flights</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition-colors">My Dashboard</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="#" className="hover:text-white transition-colors">Help Center</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Cancellation Policy</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">FAQs</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white font-semibold mb-4">Connect with us</h4>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors"><FaFacebook /></a>
            <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors"><FaTwitter /></a>
            <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors"><FaInstagram /></a>
            <a href="#" className="text-gray-400 hover:text-white text-xl transition-colors"><FaLinkedin /></a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} AI Ticket Supporter. All rights reserved.
      </div>
    </footer>
  );
}