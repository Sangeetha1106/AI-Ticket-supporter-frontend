/* eslint-disable react-refresh/only-export-components */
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
