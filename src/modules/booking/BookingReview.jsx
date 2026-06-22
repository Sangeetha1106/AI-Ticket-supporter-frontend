import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';

export default function BookingReview() {
  const { bookingState, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingState.selectedTicket || bookingState.passengers.length === 0 || bookingState.selectedSeats.length === 0) {
      navigate(-1);
    }
  }, [bookingState, navigate]);

  if (!bookingState.selectedTicket) return null;

  const { selectedTicket, searchCriteria, passengers, selectedSeats } = bookingState;
  
  const baseFare = selectedTicket.price;
  const taxes = Math.round(baseFare * 0.18);
  const convenienceFee = 50;
  const totalAmount = baseFare + taxes + convenienceFee;

  const handleProceed = () => {
    updateBooking({ pricingDetails: { baseFare, taxes, convenienceFee, totalAmount } });
    navigate('/booking/payment');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-between items-center px-4">
           <div className="text-gray-400 pb-2">1. Itinerary</div>
           <div className="text-gray-400 pb-2">2. Passengers</div>
           <div className="text-gray-400 pb-2">3. Seats</div>
           <div className="text-blue-600 font-bold border-b-2 border-blue-600 pb-2">4. Review</div>
           <div className="text-gray-400 pb-2">5. Pay</div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
             <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4 mb-4">Journey Details</h2>
             <div className="flex justify-between items-center">
                <div>
                   <p className="font-bold text-lg text-gray-800">{selectedTicket.operatorName}</p>
                   <p className="text-sm text-gray-500">{searchCriteria?.from} to {searchCriteria?.to} | {searchCriteria?.date}</p>
                   <p className="text-sm text-gray-500">{selectedTicket.departureTime} - {selectedTicket.arrivalTime}</p>
                </div>
                <div className="text-right">
                   <p className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Seat: {selectedSeats[0]}</p>
                </div>
             </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
             <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4 mb-4">Passenger Details</h2>
             <p className="font-bold text-gray-800">{passengers[0]?.fullName}</p>
             <p className="text-sm text-gray-500">{passengers[0]?.age} yrs | {passengers[0]?.gender}</p>
             <p className="text-sm text-gray-500">{passengers[0]?.email} | {passengers[0]?.mobile}</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
             <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4 mb-4">Fare Breakdown</h2>
             <div className="space-y-3 text-gray-600">
                <div className="flex justify-between"><p>Base Fare</p><p>₹{baseFare}</p></div>
                <div className="flex justify-between"><p>Taxes (18%)</p><p>₹{taxes}</p></div>
                <div className="flex justify-between"><p>Convenience Fee</p><p>₹{convenienceFee}</p></div>
                <div className="flex justify-between pt-4 border-t border-gray-100 text-lg font-bold text-gray-800"><p>Total Amount</p><p>₹{totalAmount}</p></div>
             </div>
          </div>
          
          <div className="flex justify-between items-center pt-4">
             <button onClick={() => navigate(-1)} className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">Back</button>
             <button onClick={handleProceed} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">Proceed to Payment (₹{totalAmount})</button>
          </div>
        </div>
      </div>
    </div>
  );
}
