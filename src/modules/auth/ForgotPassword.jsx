import { Link } from 'react-router-dom';
export default function ForgotPassword() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Reset Password</h1>
        <p className="text-gray-500 mb-6 text-sm">Enter your email and we'll send you a link to reset your password.</p>
        <input type="email" placeholder="Email Address" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none mb-4" />
        <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors mb-4">Send Link</button>
        <Link to="/login" className="text-blue-600 text-sm hover:underline">Back to Login</Link>
      </div>
    </div>
  );
}