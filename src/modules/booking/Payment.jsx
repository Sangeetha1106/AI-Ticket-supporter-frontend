import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';

export default function Payment() {
  const { bookingState, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();
  const [method, setMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!bookingState.pricingDetails) navigate(-1);
  }, [bookingState, navigate]);

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
       const pnr = Math.random().toString(36).substring(2, 10).toUpperCase();
       updateBooking({ paymentStatus: 'success', pnr });
       navigate('/booking/confirmation');
    }, 2000);
  };

  if (!bookingState.pricingDetails) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-between items-center px-4">
           <div className="text-gray-400 pb-2">1. Itinerary</div>
           <div className="text-gray-400 pb-2">2. Passengers</div>
           <div className="text-gray-400 pb-2">3. Seats</div>
           <div className="text-gray-400 pb-2">4. Review</div>
           <div className="text-blue-600 font-bold border-b-2 border-blue-600 pb-2">5. Pay</div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-8 bg-blue-50 p-4 rounded-xl">
             <h2 className="text-lg font-bold text-blue-800">Total Payable</h2>
             <h2 className="text-2xl font-extrabold text-blue-800">₹{bookingState.pricingDetails.totalAmount}</h2>
           </div>

           <div className="flex gap-4 mb-6">
              <button onClick={() => setMethod('card')} className={`flex-1 py-3 rounded-xl font-bold transition-colors ${method === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Credit/Debit Card</button>
              <button onClick={() => setMethod('upi')} className={`flex-1 py-3 rounded-xl font-bold transition-colors ${method === 'upi' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>UPI</button>
           </div>

           <form onSubmit={handlePay} className="space-y-6">
              {method === 'card' ? (
                <div className="space-y-4">
                  <input required type="text" placeholder="Card Number" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                  <div className="grid grid-cols-2 gap-4">
                     <input required type="text" placeholder="MM/YY" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                     <input required type="password" placeholder="CVV" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <input required type="text" placeholder="Enter UPI ID (e.g. user@okhdfc)" className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              )}

              <button type="submit" disabled={isProcessing} className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors shadow-md text-lg mt-8 flex items-center justify-center gap-2">
                 {isProcessing ? <div className="animate-spin w-5 h-5 border-b-2 border-white rounded-full"></div> : 'Pay Securely'}
              </button>
           </form>
        </div>
      </div>
    </div>
  );
}
