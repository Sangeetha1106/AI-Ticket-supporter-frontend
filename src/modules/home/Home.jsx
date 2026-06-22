import { Link } from 'react-router-dom';
import { FaTrain, FaBus, FaPlane, FaRobot } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white flex-1 flex flex-col items-center justify-center p-8 md:p-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-md">
            AI Ticket Supporter
          </h1>
          <p className="text-xl md:text-2xl font-light text-blue-100 max-w-2xl mx-auto">
            Your intelligent companion for booking trains, buses, and flights seamlessly.
          </p>
          <div className="pt-6">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-full shadow-lg hover:bg-blue-50 transition-all transform hover:scale-105"
            >
              <FaRobot className="text-xl" />
              Start Planning with AI
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">What would you like to book today?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Train Card */}
          <Link to="/train" className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
            <div className="h-48 bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <FaTrain className="text-6xl text-blue-600" />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold mb-2">Trains</h3>
              <p className="text-gray-500">Fast and comfortable rail journeys across the country.</p>
            </div>
          </Link>

          {/* Bus Card */}
          <Link to="/bus" className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
            <div className="h-48 bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <FaBus className="text-6xl text-green-600" />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold mb-2">Buses</h3>
              <p className="text-gray-500">Affordable and flexible road travel to any destination.</p>
            </div>
          </Link>

          {/* Flight Card */}
          <Link to="/flight" className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
            <div className="h-48 bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
              <FaPlane className="text-6xl text-purple-600" />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold mb-2">Flights</h3>
              <p className="text-gray-500">Quick and convenient air travel worldwide.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* AI Feature Highlight */}
      <section className="bg-blue-50 py-16 px-4 md:px-8 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Powered by AI</h2>
            <p className="text-lg text-gray-600">
              Not sure where to go? Or looking for the best multi-modal route? Our built-in AI Assistant can plan your entire trip, find the best prices, and handle the booking for you.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-700">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">✓</div>
                Smart recommendations
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">✓</div>
                Automated price comparisons
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">✓</div>
                24/7 chat support
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full bg-white rounded-2xl shadow-lg p-6 border border-gray-100 relative">
            <div className="flex items-center gap-4 mb-6 border-b pb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white">
                <FaRobot className="text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">AI Assistant</h4>
                <span className="text-sm text-green-500 flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full"></div> Online</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none max-w-[80%]">
                Hi! Where would you like to travel today?
              </div>
              <div className="bg-blue-600 text-white p-3 rounded-lg rounded-tr-none max-w-[80%] ml-auto">
                I want to go to Paris from London next Friday.
              </div>
              <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none max-w-[80%]">
                Great! I've found a Eurostar train taking 2h 16m for £78. Would you like me to book it?
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}