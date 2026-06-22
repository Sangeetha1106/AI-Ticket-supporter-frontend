import { FaUserCircle, FaEdit, FaSave } from 'react-icons/fa';
export default function Profile() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-6xl shadow-inner relative">
            <FaUserCircle />
            <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg border-2 border-white hover:bg-blue-700"><FaEdit className="text-sm" /></button>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800">John Doe</h1>
            <p className="text-gray-500">john.doe@example.com</p>
            <div className="mt-4 flex gap-4 justify-center md:justify-start">
              <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">Verified User</span>
              <span className="px-4 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-bold">12 Trips</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Personal Information</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm text-gray-500 mb-1">First Name</label><input type="text" defaultValue="John" className="w-full p-3 border rounded-xl" /></div>
            <div><label className="block text-sm text-gray-500 mb-1">Last Name</label><input type="text" defaultValue="Doe" className="w-full p-3 border rounded-xl" /></div>
            <div><label className="block text-sm text-gray-500 mb-1">Email</label><input type="email" defaultValue="john.doe@example.com" className="w-full p-3 border rounded-xl" /></div>
            <div><label className="block text-sm text-gray-500 mb-1">Phone</label><input type="text" defaultValue="+1 234 567 890" className="w-full p-3 border rounded-xl" /></div>
            <div className="md:col-span-2 flex justify-end">
              <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700"><FaSave /> Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}