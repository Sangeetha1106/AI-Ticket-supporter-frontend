import { useState, useContext } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaTrain } from 'react-icons/fa';
import { searchTrains } from '../../services/train.service';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';

export default function TrainSearch() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { updateBooking } = useContext(BookingContext);

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsSearching(true);
    setError('');
    setResults(null);

    try {
      const response = await searchTrains({ from, to, date });
      if (response.data && response.data.success) {
        setResults(response.data.data);
      } else {
        setResults([]);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch trains. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleBookNow = (train) => {
    updateBooking({
      ticketType: 'train',
      selectedTicket: train,
      searchCriteria: { from, to, date }
    });
    navigate('/booking/details');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <FaTrain /> Book Train Tickets
            </h1>
            <p className="text-blue-100">Find the best routes and prices for your rail journey.</p>
          </div>
          <FaTrain className="absolute -right-8 -bottom-8 text-9xl text-blue-500 opacity-30" />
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
                  placeholder="Departure Station" 
                  className="pl-10 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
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
                  placeholder="Arrival Station" 
                  className="pl-10 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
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
                  className="pl-10 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-700"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              disabled={isSearching}
            >
              {isSearching ? 'Searching...' : <><FaSearch /> Search</>}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {isSearching && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-500 font-medium">Fetching available trains...</p>
          </div>
        )}

        {error && !isSearching && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center font-medium border border-red-100">
            {error}
          </div>
        )}

        {results !== null && !isSearching && !error && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Available Trains</h2>
            
            {results.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center text-gray-500 shadow-sm">
                <FaTrain className="text-5xl mx-auto mb-4 text-gray-300" />
                <p className="text-lg">No tickets available for the selected route and date.</p>
              </div>
            ) : (
              results.map((train) => (
                <div key={train.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-4 gap-4 items-center text-center sm:text-left">
                    {/* Operator Info */}
                    <div className="sm:col-span-1">
                      <h3 className="font-bold text-lg text-gray-800">{train.operatorName || 'Indian Railways'}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{train.trainNumber || 'TRN'} • {train.travelClass || 'SL'}</p>
                    </div>

                    {/* Timings */}
                    <div className="sm:col-span-2 flex items-center justify-center sm:justify-start gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-800">{train.departureTime}</p>
                        <p className="text-xs text-gray-500">{from}</p>
                      </div>
                      <div className="flex flex-col items-center px-4">
                        <p className="text-xs text-gray-400 mb-1">{train.duration}</p>
                        <div className="w-16 h-[2px] bg-gray-200 relative">
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="text-xl font-bold text-gray-800">{train.arrivalTime}</p>
                        <p className="text-xs text-gray-500">{to}</p>
                      </div>
                    </div>

                    {/* Seats */}
                    <div className="sm:col-span-1 text-center sm:text-right">
                      <span className={`text-sm font-bold px-3 py-1 rounded-full ${train.availableSeats < 10 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                        {train.availableSeats > 0 ? `AVL - ${train.availableSeats}` : 'WL'} 
                      </span>
                    </div>
                  </div>

                  {/* Pricing & Action */}
                  <div className="text-center md:text-right border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
                    <div className="text-3xl font-extrabold text-gray-800 mb-1">
                      ₹{train.price}
                    </div>
                    <button onClick={() => handleBookNow(train)} className="w-full md:w-auto px-8 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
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
            <p>Enter your destination and dates to find trains.</p>
          </div>
        )}
      </div>
    </div>
  );
}