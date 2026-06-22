import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const srcDir = path.join(__dirname, 'src');

const files = {
  // 4. Seat Selection (Step 3)
  'modules/booking/SeatSelection.jsx': `import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';

export default function SeatSelection() {
  const { bookingState, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();
  const [selectedSeat, setSelectedSeat] = useState(null);

  useEffect(() => {
    if (!bookingState.selectedTicket) navigate(-1);
  }, [bookingState, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedSeat) return alert('Please select a seat');
    updateBooking({ selectedSeats: [selectedSeat] });
    navigate('/booking/review');
  };

  if (!bookingState.selectedTicket) return null;

  // Generate dummy seats layout based on vehicle type
  const isTrain = bookingState.ticketType === 'train';
  const isFlight = bookingState.ticketType === 'flight';
  
  const generateSeats = () => {
    const seats = [];
    if (isFlight) {
       for(let r=1; r<=10; r++) {
          seats.push({ id: \`\${r}A\`, available: Math.random() > 0.3 });
          seats.push({ id: \`\${r}B\`, available: Math.random() > 0.3 });
          seats.push({ id: \`\${r}C\`, available: Math.random() > 0.3 });
       }
    } else {
       for(let r=1; r<=10; r++) {
          seats.push({ id: \`S\${r}-1\`, available: Math.random() > 0.3 });
          seats.push({ id: \`S\${r}-2\`, available: Math.random() > 0.3 });
          seats.push({ id: \`S\${r}-3\`, available: Math.random() > 0.3 });
          seats.push({ id: \`S\${r}-4\`, available: Math.random() > 0.3 });
       }
    }
    return seats;
  };

  const [seatsLayout] = useState(generateSeats());

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-between items-center px-4">
           <div className="text-gray-400 pb-2">1. Itinerary</div>
           <div className="text-gray-400 pb-2">2. Passengers</div>
           <div className="text-blue-600 font-bold border-b-2 border-blue-600 pb-2">3. Seats</div>
           <div className="text-gray-400 pb-2">4. Review</div>
           <div className="text-gray-400 pb-2">5. Pay</div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Select Your Seat</h1>
          
          <div className="flex justify-center gap-6 mb-8">
             <div className="flex items-center gap-2"><div className="w-6 h-6 rounded border border-gray-300"></div> <span className="text-sm text-gray-600">Available</span></div>
             <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-gray-200"></div> <span className="text-sm text-gray-600">Booked</span></div>
             <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-blue-600"></div> <span className="text-sm text-gray-600">Selected</span></div>
          </div>

          <div className="inline-block p-8 border-4 border-gray-100 rounded-3xl bg-gray-50">
             <div className={\`grid gap-3 \${isFlight ? 'grid-cols-3' : 'grid-cols-4'}\`}>
                {seatsLayout.map(s => (
                   <div 
                      key={s.id} 
                      onClick={() => s.available && setSelectedSeat(s.id)}
                      className={\`w-12 h-12 flex items-center justify-center rounded-lg text-xs font-bold cursor-pointer transition-colors \${!s.available ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : selectedSeat === s.id ? 'bg-blue-600 text-white shadow-md' : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-blue-400'}\`}
                   >
                      {s.id}
                   </div>
                ))}
             </div>
          </div>

          <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-100">
             <button onClick={() => navigate(-1)} className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">Back</button>
             <button onClick={handleSubmit} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">Continue to Review</button>
          </div>
        </div>
      </div>
    </div>
  );
}
`,

  // 5. Booking Review (Step 4)
  'modules/booking/BookingReview.jsx': `import { useContext, useEffect } from 'react';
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
`,

  // 6. Payment (Step 5)
  'modules/booking/Payment.jsx': `import { useContext, useState, useEffect } from 'react';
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
              <button onClick={() => setMethod('card')} className={\`flex-1 py-3 rounded-xl font-bold transition-colors \${method === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}\`}>Credit/Debit Card</button>
              <button onClick={() => setMethod('upi')} className={\`flex-1 py-3 rounded-xl font-bold transition-colors \${method === 'upi' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}\`}>UPI</button>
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
`,

  // 7. Ticket Confirmation (Step 6)
  'modules/booking/TicketConfirmation.jsx': `import { useContext, useEffect } from 'react';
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
`,

  // 8. My Bookings Dashboard (Step 7)
  'modules/booking/MyBookings.jsx': `import { useState } from 'react';

export default function MyBookings() {
  const [tab, setTab] = useState('upcoming');
  
  // Dummy saved booking for demonstration since we reset context after success
  const dummyBookings = [
    { id: 'BKG-88912', pnr: 'A8B9C1', name: 'John Doe', date: '23-06-2026', source: 'Coimbatore', dest: 'Salem', status: 'Confirmed', type: 'Upcoming' },
    { id: 'BKG-11234', pnr: 'X9Y8Z7', name: 'John Doe', date: '10-01-2026', source: 'London', dest: 'Paris', status: 'Completed', type: 'Completed' }
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
         <h1 className="text-3xl font-bold text-gray-800 mb-8">My Bookings</h1>

         <div className="flex gap-4 mb-8 border-b border-gray-200">
            <button onClick={() => setTab('upcoming')} className={\`pb-4 px-2 font-bold \${tab==='upcoming' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}\`}>Upcoming Trips</button>
            <button onClick={() => setTab('completed')} className={\`pb-4 px-2 font-bold \${tab==='completed' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}\`}>Completed Trips</button>
            <button onClick={() => setTab('cancelled')} className={\`pb-4 px-2 font-bold \${tab==='cancelled' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}\`}>Cancelled Trips</button>
         </div>

         <div className="space-y-4">
            {dummyBookings.filter(b => b.type.toLowerCase() === tab).length === 0 ? (
               <div className="bg-white p-12 text-center rounded-3xl border border-gray-100 text-gray-500 shadow-sm">No bookings found in this category.</div>
            ) : (
               dummyBookings.filter(b => b.type.toLowerCase() === tab).map(b => (
                  <div key={b.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                     <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div><p className="text-xs text-gray-500 uppercase">Booking ID / PNR</p><p className="font-bold text-gray-800">{b.id} / <span className="text-blue-600">{b.pnr}</span></p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Route</p><p className="font-bold text-gray-800">{b.source} &rarr; {b.dest}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Date</p><p className="font-bold text-gray-800">{b.date}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Status</p><span className={\`inline-block px-3 py-1 rounded-full text-xs font-bold \${b.status==='Confirmed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}\`}>{b.status}</span></div>
                     </div>
                     <div className="flex gap-3">
                        <button className="px-4 py-2 border border-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-colors text-sm">View Ticket</button>
                        {b.status === 'Confirmed' && <button className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition-colors text-sm">Cancel</button>}
                     </div>
                  </div>
               ))
            )}
         </div>
      </div>
    </div>
  );
}
`
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(srcDir, filepath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
});

console.log("Scaffold batch 2 complete.");
