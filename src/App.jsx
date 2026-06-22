import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';
import { BookingProvider } from './context/BookingContext';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <BookingProvider>
          <BrowserRouter>
            <div className='flex flex-col min-h-screen'>
              <Navbar />
              <main className='flex-grow'>
                <AppRoutes />
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </BookingProvider>
      </ChatProvider>
    </AuthProvider>
  );
}
export default App;