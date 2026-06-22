import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';
import { FaArrowRight, FaTicketAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

export default function BookingDetails() {
  const { bookingState } = useContext(BookingContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingState.selectedTicket) navigate(-1);
  }, [bookingState, navigate]);

  if (!bookingState.selectedTicket) return null;

  const { ticketType, selectedTicket, searchCriteria } = bookingState;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Progress Bar Placeholder */}
        <div className="mb-8 flex justify-between items-center px-4">
           <div className="text-blue-600 font-bold border-b-2 border-blue-600 pb-2">1. Itinerary</div>
           <div className="text-gray-400 pb-2">2. Passengers</div>
           <div className="text-gray-400 pb-2">3. Seats</div>
           <div className="text-gray-400 pb-2">4. Review</div>
           <div className="text-gray-400 pb-2">5. Pay</div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2"><FaTicketAlt /> Review Your Journey</h1>
          
          <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 flex flex-col md:flex-row justify-between items-center gap-6">
             <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-gray-800">{selectedTicket.operatorName}</h2>
                <p className="text-sm text-gray-500">{selectedTicket.flightNumber || selectedTicket.trainNumber || selectedTicket.busNumber} • {selectedTicket.travelClass}</p>
             </div>
             
             <div className="flex items-center gap-6">
                <div className="text-right">
                   <p className="text-2xl font-bold text-gray-800">{selectedTicket.departureTime}</p>
                   <p className="text-sm text-gray-500 font-medium">{searchCriteria?.from}</p>
                </div>
                <div className="flex flex-col items-center">
                   <p className="text-xs font-bold text-gray-400 mb-1">{selectedTicket.duration}</p>
                   <FaArrowRight className="text-blue-300" />
                </div>
                <div className="text-left">
                   <p className="text-2xl font-bold text-gray-800">{selectedTicket.arrivalTime}</p>
                   <p className="text-sm text-gray-500 font-medium">{searchCriteria?.to}</p>
                </div>
             </div>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="bg-gray-50 p-4 rounded-xl">
               <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Date</p>
               <p className="font-bold text-gray-800">{searchCriteria?.date}</p>
             </div>
             <div className="bg-gray-50 p-4 rounded-xl">
               <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Class</p>
               <p className="font-bold text-gray-800">{selectedTicket.travelClass || 'Standard'}</p>
             </div>
             <div className="bg-gray-50 p-4 rounded-xl">
               <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Availability</p>
               <p className="font-bold text-green-600">{selectedTicket.availableSeats} Seats Left</p>
             </div>
             <div className="bg-gray-50 p-4 rounded-xl">
               <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Base Price</p>
               <p className="font-bold text-blue-600 text-xl">₹{selectedTicket.price}</p>
             </div>
          </div>
        </div>

        <div className="flex justify-between items-center">
           <button onClick={() => navigate(-1)} className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">Back to Search</button>
           <button onClick={() => navigate('/booking/passenger')} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">Continue Booking</button>
        </div>

      </div>
    </div>
  );
}
