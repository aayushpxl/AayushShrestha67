import { useState, useEffect } from 'react';
import { IconCommand, IconUser, IconSettings } from '@tabler/icons-react';
import './GlassNavbar.css';

export default function GlassNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  const navItems = ['Home', 'About', 'Work', 'Contact'];

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* Left: Brand */}
        <a href="#home" className="navbar-logo" onClick={() => setActiveItem('Home')}>
          <IconCommand className="navbar-logo-icon" size={16} strokeWidth={3} />
          Aayush Shrestha
        </a>

        {/* Center: Nav links */}
        <div className="navbar-links">
          {navItems.map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`navbar-link${activeItem === item ? ' is-active' : ''}`}
              onClick={() => {
                setActiveItem(item);
                setMobileMenuOpen(false);
              }}
            >
              {i === 1 && <span className="navbar-link-dot" aria-hidden="true" />}
              {item}
            </a>
          ))}
        </div>

        {/* Right: Icon buttons */}
        <div className="navbar-actions">
          <a href="#about" className="navbar-icon-btn" aria-label="About">
            <IconUser size={15} strokeWidth={2} />
          </a>
          <a href="#contact" className="navbar-icon-btn" aria-label="Contact">
            <IconSettings size={15} strokeWidth={2} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="navbar-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`navbar-mobile-link${activeItem === item ? ' is-active' : ''}`}
              onClick={() => {
                setActiveItem(item);
                setMobileMenuOpen(false);
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
