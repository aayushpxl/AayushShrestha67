import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { IconCommand, IconUser, IconMail, IconMenu2, IconX } from '@tabler/icons-react';
import './GlassNavbar.css';

export default function GlassNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'work' },
    { label: 'Credentials', id: 'certificates' },
    { label: 'Contact', id: 'contact' },
  ];

  // Track scroll position & scroll direction for smart hide/show + glass state
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 25);

      if (currentScrollY > 120) {
        if (currentScrollY > lastScrollY + 6) {
          // Scrolling down -> hide navbar
          setNavHidden(true);
        } else if (lastScrollY - currentScrollY > 6) {
          // Scrolling up -> show navbar
          setNavHidden(false);
        }
      } else {
        // Near top of page -> always show navbar
        setNavHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for ScrollSpy active section detection
  useEffect(() => {
    const sectionIds = ['home', 'about', 'work', 'certificates', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -55% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth scroll handler with offset for floating navbar height
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setActiveSection(targetId);
    setMobileMenuOpen(false);

    const el = document.getElementById(targetId);
    if (el) {
      const offset = -85;
      const targetPosition = el.getBoundingClientRect().top + window.pageYOffset + offset;
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''} ${navHidden ? 'is-hidden' : ''}`}>
      <div className="navbar-container">
        <nav className="navbar-inner">

          {/* Left: Brand / Logo */}
          <a
            href="#home"
            className="navbar-logo"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <span className="navbar-logo-icon-box">
              <IconCommand className="navbar-logo-icon" size={15} strokeWidth={2.8} />
            </span>
            <span className="navbar-logo-text">Aayush Shrestha</span>
          </a>

          {/* Center: Nav links capsule with smooth spring sliding layout indicator */}
          <div className="navbar-links">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`navbar-link${isActive ? ' is-active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="navbar-link-label">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right: Quick Actions */}
          <div className="navbar-actions">
            <a
              href="#about"
              className="navbar-icon-btn"
              aria-label="About Aayush"
              onClick={(e) => handleNavClick(e, 'about')}
              title="About Me"
            >
              <IconUser size={15} strokeWidth={2} />
            </a>
            <a
              href="#contact"
              className="navbar-icon-btn navbar-icon-btn--primary"
              aria-label="Contact Aayush"
              onClick={(e) => handleNavClick(e, 'contact')}
              title="Get in touch"
            >
              <IconMail size={15} strokeWidth={2} />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="navbar-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <IconX size={18} /> : <IconMenu2 size={18} />}
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <div className="navbar-mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="navbar-mobile-header">
              <span className="navbar-mobile-title">Navigation</span>
              <button
                className="navbar-mobile-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <IconX size={16} />
              </button>
            </div>
            <div className="navbar-mobile-links">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`navbar-mobile-link${isActive ? ' is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="mobile-active-dot" />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
