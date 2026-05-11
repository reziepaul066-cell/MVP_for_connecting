import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';

// Pages
import Home from './pages/Home';
import Bookings from './pages/Bookings';
import OrderHistory from './pages/OrderHistory';
import TrackBooking from './pages/TrackBooking';
import OtherServices from './pages/OtherServices';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <Router>
      <div className="app-container">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <main className={`main-content ${!isSidebarOpen && !isMobile ? 'collapsed' : ''}`}>
          <TopNav toggleSidebar={toggleSidebar} isMobile={isMobile} />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/history" element={<OrderHistory />} />
              <Route path="/track" element={<TrackBooking />} />
              <Route path="/services" element={<OtherServices />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
