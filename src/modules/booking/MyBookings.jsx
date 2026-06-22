import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

export default function MyBookings() {
  const [tab, setTab] = useState('upcoming');
  const [selectedTicket, setSelectedTicket] = useState(null);
  
  const [bookings, setBookings] = useState([
    { id: 'BKG-88912', pnr: 'A8B9C1', name: 'John Doe', date: '23-06-2026', source: 'Coimbatore', dest: 'Salem', status: 'Confirmed', type: 'Upcoming' },
    { id: 'BKG-11234', pnr: 'X9Y8Z7', name: 'John Doe', date: '10-01-2026', source: 'London', dest: 'Paris', status: 'Completed', type: 'Completed' }
  ]);

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this ticket?')) {
      setBookings(prev => prev.map(b => 
        b.id === id ? { ...b, status: 'Cancelled', type: 'Cancelled' } : b
      ));
      // Optionally switch to cancelled tab
      setTab('cancelled');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
         <h1 className="text-3xl font-bold text-gray-800 mb-8">My Bookings</h1>

         <div className="flex gap-4 mb-8 border-b border-gray-200">
            <button onClick={() => setTab('upcoming')} className={`pb-4 px-2 font-bold ${tab==='upcoming' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>Upcoming Trips</button>
            <button onClick={() => setTab('completed')} className={`pb-4 px-2 font-bold ${tab==='completed' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>Completed Trips</button>
            <button onClick={() => setTab('cancelled')} className={`pb-4 px-2 font-bold ${tab==='cancelled' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>Cancelled Trips</button>
         </div>

         <div className="space-y-4">
            {bookings.filter(b => b.type.toLowerCase() === tab).length === 0 ? (
               <div className="bg-white p-12 text-center rounded-3xl border border-gray-100 text-gray-500 shadow-sm">No bookings found in this category.</div>
            ) : (
               bookings.filter(b => b.type.toLowerCase() === tab).map(b => (
                  <div key={b.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                     <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div><p className="text-xs text-gray-500 uppercase">Booking ID / PNR</p><p className="font-bold text-gray-800">{b.id} / <span className="text-blue-600">{b.pnr}</span></p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Route</p><p className="font-bold text-gray-800">{b.source} &rarr; {b.dest}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Date</p><p className="font-bold text-gray-800">{b.date}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Status</p><span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${b.status==='Confirmed' ? 'bg-green-100 text-green-700' : b.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>{b.status}</span></div>
                     </div>
                     <div className="flex gap-3">
                        <button onClick={() => setSelectedTicket(b)} className="px-4 py-2 border border-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-colors text-sm">View Ticket</button>
                        {b.status === 'Confirmed' && <button onClick={() => handleCancel(b.id)} className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition-colors text-sm">Cancel</button>}
                     </div>
                  </div>
               ))
            )}
         </div>
      </div>

      {/* Ticket Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
           <div className="bg-white rounded-3xl p-8 max-w-md w-full relative">
              <button onClick={() => setSelectedTicket(null)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><FaTimes className="text-xl" /></button>
              <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">Ticket Details</h2>
              <div className="space-y-4 text-gray-700">
                 <div className="flex justify-between"><span className="text-gray-500 text-sm">Passenger</span> <span className="font-bold">{selectedTicket.name}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500 text-sm">Booking ID</span> <span className="font-bold">{selectedTicket.id}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500 text-sm">PNR</span> <span className="font-bold text-blue-600">{selectedTicket.pnr}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500 text-sm">Route</span> <span className="font-bold">{selectedTicket.source} &rarr; {selectedTicket.dest}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500 text-sm">Date</span> <span className="font-bold">{selectedTicket.date}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500 text-sm">Status</span> <span className="font-bold">{selectedTicket.status}</span></div>
              </div>
              <div className="mt-8">
                 <button onClick={() => setSelectedTicket(null)} className="w-full py-3 bg-gray-100 font-bold text-gray-700 rounded-xl hover:bg-gray-200">Close</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
