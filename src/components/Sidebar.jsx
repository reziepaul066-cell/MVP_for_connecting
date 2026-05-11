import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarPlus, Clock, Navigation, Zap, Menu, X } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsOpen]);

  const navItems = [
    { name: 'Home', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Bookings', path: '/bookings', icon: <CalendarPlus size={20} /> },
    { name: 'Order History', path: '/history', icon: <Clock size={20} /> },
    { name: 'Track Booking', path: '/track', icon: <Navigation size={20} /> },
    { name: 'Other Services', path: '/services', icon: <Zap size={20} /> },
  ];

  return (
    <>
      {isMobile && isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>
      )}
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="brand">
            <img src="/logo.png" alt="Logo" className="brand-icon" style={{ width: '28px', height: 'auto' }} />
            {isOpen && <span className="brand-text">Terra Nova</span>}
          </div>
          {isMobile && (
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => isMobile && setIsOpen(false)}
            >
              {item.icon}
              {isOpen && <span className="nav-label">{item.name}</span>}
            </NavLink>
          ))}
        </nav>
        
        {isOpen && (
          <div className="sidebar-footer">
            <div className="status-indicator">
              <span className="dot online"></span> All Systems Normal
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
