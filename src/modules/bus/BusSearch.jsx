import { useState, useContext } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaBus } from 'react-icons/fa';
import { searchBuses } from '../../services/bus.service';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';

export default function BusSearch() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { updateBooking } = useContext(BookingContext);

  const dummyBuses = [
    { id: 1, operatorName: "Parveen Travels", busNumber: "PV101", from: "Salem", to: "Coimbatore", departureTime: "08:00 AM", arrivalTime: "12:00 PM", duration: "4h", availableSeats: 18, price: 650, travelClass: "A/C Sleeper" },
    { id: 2, operatorName: "KPN Travels", busNumber: "KPN202", from: "Salem", to: "Coimbatore", departureTime: "10:00 AM", arrivalTime: "02:30 PM", duration: "4h 30m", availableSeats: 12, price: 720, travelClass: "Non A/C Seater" },
    { id: 3, operatorName: "SRS Travels", busNumber: "SRS303", from: "Chennai", to: "Bangalore", departureTime: "11:00 PM", arrivalTime: "05:00 AM", duration: "6h", availableSeats: 4, price: 850, travelClass: "Volvo Multi-Axle" },
    { id: 4, operatorName: "YBM Travels", busNumber: "YBM404", from: "Chennai", to: "Bangalore", departureTime: "10:30 PM", arrivalTime: "04:30 AM", duration: "6h", availableSeats: 20, price: 600, travelClass: "A/C Seater" },
    { id: 5, operatorName: "National Travels", busNumber: "NAT505", from: "Madurai", to: "Chennai", departureTime: "09:00 PM", arrivalTime: "05:30 AM", duration: "8h 30m", availableSeats: 2, price: 950, travelClass: "A/C Sleeper" },
    { id: 6, operatorName: "KPN Travels", busNumber: "KPN606", from: "Madurai", to: "Chennai", departureTime: "08:30 PM", arrivalTime: "05:00 AM", duration: "8h 30m", availableSeats: 15, price: 780, travelClass: "Non A/C Sleeper" },
    { id: 7, operatorName: "Parveen Travels", busNumber: "PV707", from: "Trichy", to: "Chennai", departureTime: "11:30 PM", arrivalTime: "05:00 AM", duration: "5h 30m", availableSeats: 25, price: 550, travelClass: "A/C Seater" },
    { id: 8, operatorName: "SRS Travels", busNumber: "SRS808", from: "Trichy", to: "Chennai", departureTime: "11:45 PM", arrivalTime: "05:30 AM", duration: "5h 45m", availableSeats: 8, price: 600, travelClass: "Volvo Multi-Axle" },
    { id: 9, operatorName: "YBM Travels", busNumber: "YBM909", from: "Coimbatore", to: "Bangalore", departureTime: "10:00 PM", arrivalTime: "05:00 AM", duration: "7h", availableSeats: 10, price: 800, travelClass: "A/C Sleeper" },
    { id: 10, operatorName: "National Travels", busNumber: "NAT101", from: "Coimbatore", to: "Bangalore", departureTime: "09:30 PM", arrivalTime: "04:30 AM", duration: "7h", availableSeats: 5, price: 750, travelClass: "Non A/C Sleeper" }
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsSearching(true);
    setError('');
    setResults(null);

    // Simulate API delay
    setTimeout(() => {
      const qFrom = from.trim().toLowerCase();
      const qTo = to.trim().toLowerCase();
      
      const filtered = dummyBuses.filter(b => 
        b.from.toLowerCase() === qFrom && b.to.toLowerCase() === qTo
      );
      
      setResults(filtered);
      setIsSearching(false);
    }, 800);
  };

  const handleBookNow = (bus) => {
    updateBooking({
      ticketType: 'bus',
      selectedTicket: bus,
      searchCriteria: { from, to, date }
    });
    navigate('/booking/details');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-green-600 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <FaBus /> Book Bus Tickets
            </h1>
            <p className="text-green-100">Find the most comfortable buses for your road trip.</p>
          </div>
          <FaBus className="absolute -right-8 -bottom-8 text-9xl text-green-500 opacity-30" />
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaMapMarkerAlt />
                </div>
                <input 
                  type="text" 
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Departure City" 
                  className="pl-10 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex-1 w-full relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaMapMarkerAlt />
                </div>
                <input 
                  type="text" 
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Arrival City" 
                  className="pl-10 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex-1 w-full relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <FaCalendarAlt />
                </div>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="pl-10 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all text-gray-700"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full md:w-auto px-8 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              disabled={isSearching}
            >
              {isSearching ? 'Searching...' : <><FaSearch /> Search</>}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {isSearching && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-500 font-medium">Fetching available buses...</p>
          </div>
        )}

        {error && !isSearching && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center font-medium border border-red-100">
            {error}
          </div>
        )}

        {results !== null && !isSearching && !error && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Available Buses</h2>
            
            {results.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center text-gray-500 shadow-sm">
                <FaBus className="text-5xl mx-auto mb-4 text-gray-300" />
                <p className="text-lg">No tickets available for the selected route and date.</p>
              </div>
            ) : (
              results.map((bus) => (
                <div key={bus.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-4 gap-4 items-center text-center sm:text-left">
                    {/* Operator Info */}
                    <div className="sm:col-span-1">
                      <h3 className="font-bold text-lg text-gray-800">{bus.operatorName}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{bus.busNumber || 'BUS'} • {bus.travelClass || 'Standard'}</p>
                    </div>

                    {/* Timings */}
                    <div className="sm:col-span-2 flex items-center justify-center sm:justify-start gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-800">{bus.departureTime}</p>
                        <p className="text-xs text-gray-500">{from}</p>
                      </div>
                      <div className="flex flex-col items-center px-4">
                        <p className="text-xs text-gray-400 mb-1">{bus.duration}</p>
                        <div className="w-16 h-[2px] bg-gray-200 relative">
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="text-xl font-bold text-gray-800">{bus.arrivalTime}</p>
                        <p className="text-xs text-gray-500">{to}</p>
                      </div>
                    </div>

                    {/* Seats */}
                    <div className="sm:col-span-1 text-center sm:text-right">
                      <span className={`text-sm font-bold px-3 py-1 rounded-full ${bus.availableSeats < 5 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                        {bus.availableSeats} Seats Left
                      </span>
                    </div>
                  </div>

                  {/* Pricing & Action */}
                  <div className="text-center md:text-right border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
                    <div className="text-3xl font-extrabold text-gray-800 mb-1">
                      ₹{bus.price}
                    </div>
                    <button onClick={() => handleBookNow(bus)} className="w-full md:w-auto px-8 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors">
                      Book Now
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>
        )}

        {!results && !isSearching && !error && (
          <div className="text-center py-16 text-gray-400">
            <FaSearch className="text-5xl mx-auto mb-4 opacity-50" />
            <p>Enter your destination and dates to find buses.</p>
          </div>
        )}
      </div>
    </div>
  );
}