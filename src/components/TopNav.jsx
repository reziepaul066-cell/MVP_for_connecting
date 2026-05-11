import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import './TopNav.css';

const TopNav = ({ toggleSidebar, isMobile }) => {
  return (
    <header className="top-nav">
      <div className="nav-left">
        {isMobile && (
          <button className="menu-btn" onClick={toggleSidebar}>
            <Menu size={24} />
          </button>
        )}
      </div>
      <div className="nav-right">
        <NavLink to="/about" className={({ isActive }) => `top-nav-item ${isActive ? 'active' : ''}`}>
          About Us
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => `top-nav-item ${isActive ? 'active' : ''}`}>
          Contact Us
        </NavLink>
      </div>
    </header>
  );
};

export default TopNav;
