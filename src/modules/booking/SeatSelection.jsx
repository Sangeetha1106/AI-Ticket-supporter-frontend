import { useContext, useState, useEffect } from 'react';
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
          seats.push({ id: `${r}A`, available: Math.random() > 0.3 });
          seats.push({ id: `${r}B`, available: Math.random() > 0.3 });
          seats.push({ id: `${r}C`, available: Math.random() > 0.3 });
       }
    } else {
       for(let r=1; r<=10; r++) {
          seats.push({ id: `S${r}-1`, available: Math.random() > 0.3 });
          seats.push({ id: `S${r}-2`, available: Math.random() > 0.3 });
          seats.push({ id: `S${r}-3`, available: Math.random() > 0.3 });
          seats.push({ id: `S${r}-4`, available: Math.random() > 0.3 });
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
             <div className={`grid gap-3 ${isFlight ? 'grid-cols-3' : 'grid-cols-4'}`}>
                {seatsLayout.map(s => (
                   <div 
                      key={s.id} 
                      onClick={() => s.available && setSelectedSeat(s.id)}
                      className={`w-12 h-12 flex items-center justify-center rounded-lg text-xs font-bold cursor-pointer transition-colors ${!s.available ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : selectedSeat === s.id ? 'bg-blue-600 text-white shadow-md' : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-blue-400'}`}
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
