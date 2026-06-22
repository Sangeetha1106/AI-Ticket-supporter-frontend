import { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';
import { FaCheckCircle, FaDownload } from 'react-icons/fa';

export default function TicketConfirmation() {
  const { bookingState, resetBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (bookingState.paymentStatus !== 'success') navigate('/');
    // In a real app, we'd save to DB here before unmounting, but we simulate it contextually.
  }, [bookingState, navigate]);

  if (bookingState.paymentStatus !== 'success') return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center">
         <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-6" />
         <h1 className="text-3xl font-bold text-gray-800 mb-2">Booking Successful!</h1>
         <p className="text-gray-500 mb-8">Your ticket has been booked and sent to your email.</p>

         <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-left mb-8 space-y-4">
            <div className="flex justify-between border-b border-gray-200 pb-4">
               <div><p className="text-xs text-gray-500 uppercase">Booking ID</p><p className="font-bold">BKG-{Math.floor(Math.random()*100000)}</p></div>
               <div className="text-right"><p className="text-xs text-gray-500 uppercase">PNR Number</p><p className="font-bold text-blue-600">{bookingState.pnr}</p></div>
            </div>
            <div className="flex justify-between pb-2">
               <div><p className="text-xs text-gray-500 uppercase">Passenger</p><p className="font-bold">{bookingState.passengers[0]?.fullName}</p></div>
               <div className="text-right"><p className="text-xs text-gray-500 uppercase">Seat</p><p className="font-bold">{bookingState.selectedSeats[0]}</p></div>
            </div>
            <div className="flex justify-between">
               <div><p className="text-xs text-gray-500 uppercase">Amount Paid</p><p className="font-bold">₹{bookingState.pricingDetails?.totalAmount}</p></div>
            </div>
         </div>

         <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors flex justify-center items-center gap-2"><FaDownload /> Download Ticket</button>
            <Link to="/my-bookings" onClick={resetBooking} className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors">View My Bookings</Link>
         </div>
      </div>
    </div>
  );
}
