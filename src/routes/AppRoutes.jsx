import { Routes, Route } from 'react-router-dom';
import Home from '../modules/home/Home';
import Dashboard from '../modules/dashboard/Dashboard';
import Login from '../modules/auth/Login';
import Register from '../modules/auth/Register';
import ForgotPassword from '../modules/auth/ForgotPassword';
import Profile from '../modules/profile/Profile';

import TrainSearch from '../modules/train/TrainSearch';
import BusSearch from '../modules/bus/BusSearch';
import FlightSearch from '../modules/flight/FlightSearch';

import ChatAssistant from '../modules/aiAssistant/ChatAssistant';

import BookingDetails from '../modules/booking/BookingDetails';
import BookingForm from '../modules/booking/BookingForm';
import SeatSelection from '../modules/booking/SeatSelection';
import BookingReview from '../modules/booking/BookingReview';
import Payment from '../modules/booking/Payment';
import TicketConfirmation from '../modules/booking/TicketConfirmation';
import MyBookings from '../modules/booking/MyBookings';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Main Feature Routes */}
      <Route path="/train" element={<TrainSearch />} />
      <Route path="/bus" element={<BusSearch />} />
      <Route path="/flight" element={<FlightSearch />} />
      
      {/* Dashboard & Profile */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/ai-assistant" element={<ChatAssistant />} />

      {/* Booking Flow */}
      <Route path="/booking/details" element={<BookingDetails />} />
      <Route path="/booking/passenger" element={<BookingForm />} />
      <Route path="/booking/seats" element={<SeatSelection />} />
      <Route path="/booking/review" element={<BookingReview />} />
      <Route path="/booking/payment" element={<Payment />} />
      <Route path="/booking/confirmation" element={<TicketConfirmation />} />
      <Route path="/my-bookings" element={<MyBookings />} />

      {/* Fallback */}
      <Route path="*" element={<div className="p-8 text-center text-xl">404 - Page Not Found</div>} />
    </Routes>
  );
}