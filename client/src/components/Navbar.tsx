import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/vaccinations", label: "Vaccinations" },
    { to: "/notifications", label: "Notifications" },
  ];

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.navContent}>
          {/* Logo Section */}
          <Link to="/" className={styles.logoContainer}>
            <svg
              className={styles.logoIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span className={`${styles.logoText} ${isScrolled ? styles.logoTextScrolled : ''}`}>
              HealthTrack
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className={styles.desktopNav}>
            {navLinks.map((link) => {
              const linkClass = [
                styles.navLink,
                isActive(link.to) 
                  ? styles.navLinkActive 
                  : isScrolled 
                    ? styles.navLinkInactiveScrolled 
                    : styles.navLinkInactive
              ].join(' ');

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={linkClass}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop Auth Buttons */}
          <div className={styles.authButtons}>
            <Link
              to="/login"
              className={`${styles.loginButton} ${
                isScrolled ? styles.loginButtonScrolled : styles.loginButtonUnscrolled
              }`}
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className={styles.signupButton}
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${styles.mobileMenuButton} ${
              isScrolled ? styles.mobileMenuButtonScrolled : styles.mobileMenuButtonUnscrolled
            }`}
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileNav}>
            {navLinks.map((link) => {
              const linkClass = [
                styles.mobileNavLink,
                isActive(link.to) ? styles.mobileNavLinkActive : styles.mobileNavLinkInactive
              ].join(' ');

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={linkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className={styles.mobileAuthButtons}>
            <Link
              to="/login"
              className={styles.mobileLoginButton}
              onClick={() => setMobileMenuOpen(false)}
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className={styles.mobileSignupButton}
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
