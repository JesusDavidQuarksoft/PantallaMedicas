import { useState } from 'react';
import './Navbar.css';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const [searchValue, setSearchValue] = useState('');

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-button" onClick={onToggleSidebar} aria-label="Toggle menu">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button className="search-button" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M7 12a5 5 0 100-10 5 5 0 000 10zM12 12l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="navbar-right">
        <button className="notification-button" aria-label="Notifications">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2a4 4 0 014 4v2.5c0 .5.5 1.5 1 2H3c.5-.5 1-1.5 1-2V6a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M6.5 14a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="notification-badge">21</span>
        </button>

        <div className="avatar">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 9a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 15.5c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </nav>
  );
};
