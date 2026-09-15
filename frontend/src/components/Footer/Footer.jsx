import { useState, useEffect } from 'react';
import { IconCommand, IconArrowUp, IconHeartFilled } from '@tabler/icons-react';
import './Footer.css';

export default function Footer({ onNavigate }) {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in Asia/Kathmandu time zone or local time
      const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setLocalTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Credentials', href: '#credentials' },
    { label: 'Contact', href: '#contact' },
  ];

  const specialties = [
    'UI/UX & Product Design',
    'Creative Front-End Dev',
    'Design Systems & Type',
    'Motion & Interactions',
  ];

  const socialLinks = [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
    { label: 'Twitter / X', href: 'https://twitter.com' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Main Footer Top Grid */}
        <div className="footer-grid">
          
          {/* Brand & Bio Column */}
          <div className="footer-brand-col">
            <a href="#home" className="footer-logo">
              <IconCommand className="footer-logo-icon" size={20} strokeWidth={2.5} />
              <span>Aayush Shrestha</span>
            </a>
            <p className="footer-bio">
              Designer &amp; Creative Developer crafting clean visual systems, 
              digital product experiences, and interactive front-end solutions.
            </p>
            <div className="footer-availability">
              <span className="availability-dot" />
              <span>Based in Kathmandu, Nepal</span>
            </div>
          </div>

          {/* Nav Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-link-list">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Specialties</h4>
            <ul className="footer-link-list">
              {specialties.map((item) => (
                <li key={item} className="footer-static-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Connect</h4>
            <ul className="footer-link-list">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a 
                    href={item.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="footer-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-copy">
            <span>&copy; {new Date().getFullYear()} Aayush Shrestha. All rights reserved.</span>
            <span className="footer-heart-tag">
              Designed &amp; Built with <IconHeartFilled size={13} className="heart-icon" />
            </span>
          </div>

          {/* Time & Back to Top */}
          <div className="footer-bottom-right">
            {localTime && (
              <div className="footer-time-badge">
                <span className="time-dot" />
                <span>Kathmandu {localTime} (NPT)</span>
              </div>
            )}

            <button 
              onClick={scrollToTop} 
              className="footer-top-btn" 
              aria-label="Back to top"
              title="Back to top"
            >
              <span>Top</span>
              <IconArrowUp size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
