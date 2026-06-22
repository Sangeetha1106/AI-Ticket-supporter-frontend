import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const srcDir = path.join(__dirname, 'src');

const files = {
  // 1. Context
  'context/BookingContext.jsx': `/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookingState, setBookingState] = useState({
    ticketType: null, // 'train', 'bus', 'flight'
    selectedTicket: null,
    searchCriteria: null,
    passengers: [],
    selectedSeats: [],
    paymentStatus: null, // 'pending', 'success'
    pnr: null
  });

  const updateBooking = (newData) => {
    setBookingState(prev => ({ ...prev, ...newData }));
  };

  const resetBooking = () => {
    setBookingState({
      ticketType: null,
      selectedTicket: null,
      searchCriteria: null,
      passengers: [],
      selectedSeats: [],
      paymentStatus: null,
      pnr: null
    });
  };

  return (
    <BookingContext.Provider value={{ bookingState, updateBooking, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
};
`,

  // 2. Booking Details (Step 1)
  'modules/booking/BookingDetails.jsx': `import { useContext, useEffect } from 'react';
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
`,

  // 3. Passenger Form (Step 2)
  'modules/booking/BookingForm.jsx': `import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../../context/BookingContext';
import { FaUser, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function BookingForm() {
  const { bookingState, updateBooking } = useContext(BookingContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingState.selectedTicket) navigate(-1);
  }, [bookingState, navigate]);

  const [passenger, setPassenger] = useState({
    fullName: '',
    age: '',
    gender: 'Male',
    mobile: '',
    email: '',
    passport: '' // optional
  });

  const handleChange = (e) => setPassenger({...passenger, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBooking({ passengers: [passenger] });
    navigate('/booking/seats');
  };

  if (!bookingState.selectedTicket) return null;
  const isFlight = bookingState.ticketType === 'flight';

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-between items-center px-4">
           <div className="text-gray-400 pb-2">1. Itinerary</div>
           <div className="text-blue-600 font-bold border-b-2 border-blue-600 pb-2">2. Passengers</div>
           <div className="text-gray-400 pb-2">3. Seats</div>
           <div className="text-gray-400 pb-2">4. Review</div>
           <div className="text-gray-400 pb-2">5. Pay</div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Passenger Details</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input required name="fullName" value={passenger.fullName} onChange={handleChange} type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="As per official ID" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input required name="age" value={passenger.age} onChange={handleChange} type="number" min="1" max="120" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Years" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select name="gender" value={passenger.gender} onChange={handleChange} className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><FaPhone className="text-xs" /></div>
                  <input required name="mobile" value={passenger.mobile} onChange={handleChange} type="tel" className="pl-9 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+1 234 567 8900" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><FaEnvelope className="text-xs" /></div>
                  <input required name="email" value={passenger.email} onChange={handleChange} type="email" className="pl-9 w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ticket@example.com" />
                </div>
              </div>

              {isFlight && (
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Passport Number <span className="text-gray-400 font-normal">(Optional)</span></label>
                   <input name="passport" value={passenger.passport} onChange={handleChange} type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="A1234567" />
                 </div>
              )}

            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-100">
               <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">Back</button>
               <button type="submit" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">Proceed to Seat Selection</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
`,

};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(srcDir, filepath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
});

console.log("Scaffold batch 1 complete.");
