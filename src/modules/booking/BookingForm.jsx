import { useContext, useState, useEffect } from 'react';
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
