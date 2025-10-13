import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
import {
  Dashboard as DashboardIcon,
  PersonAdd as PersonAddIcon,
  Pets as PetsIcon,
  Vaccines as VaccinesIcon,
  MedicalServices as MedicalServicesIcon,
  Notifications as NotificationsIcon,
  Assessment as AssessmentIcon,
  Description as DescriptionIcon,
  Info as InfoIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  Home as HomeIcon,
} from '@mui/icons-material';
import Header from './Header';

const Navbar: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: 'Home', icon: <HomeIcon /> },
    { to: '/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { to: '/add-child', label: 'Add Child', icon: <PersonAddIcon /> },
    { to: '/add-pet', label: 'Add Pet', icon: <PetsIcon /> },
    { to: '/vaccinations', label: 'Vaccinations', icon: <VaccinesIcon /> },
    { to: '/records', label: 'Health Records', icon: <MedicalServicesIcon /> },
    { to: '/reminders', label: 'Reminders', icon: <NotificationsIcon /> },
    { to: '/reports', label: 'Reports', icon: <AssessmentIcon /> },
    { to: '/certificates', label: 'Certificates', icon: <DescriptionIcon /> },
    { to: '/about', label: 'About', icon: <InfoIcon /> },
  ];

  const isActive = (path: string) => location.pathname === path;
  const handleLogout = () => navigate('/login');

  return (
    <>
          {/* <div className={styles.staticHeader}>
            <h1 className={styles.pageTitle}>HealthGuard | Smart Vaccination Tracker</h1>
            <p className={styles.pageDescription}>Track vaccination schedules for children and pets.</p>
          </div> */}
      {/* --- MENU BUTTON (Always visible outside sidebar) --- */}
      {!sidebarOpen && (
        <button
          className={styles.menuButtonOutside}
          onClick={() => setSidebarOpen(true)}
        >
          <MenuIcon />
        </button>
      )}
      {/* --- SIDEBAR --- */}
      <div className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.logo}>HealthGuard</h2>

          {/* --- CLOSE BUTTON (inside sidebar header) --- */}
          <button
            className={styles.closeButton}
            onClick={() => setSidebarOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className={styles.sidebarNav}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`${styles.sidebarLink} ${
                isActive(item.to) ? styles.sidebarLinkActive : ''
              }`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className={styles.sidebarLinkIcon}>{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <button
            onClick={() => {
              handleLogout();
              setSidebarOpen(false);
            }}
            className={`${styles.sidebarLink} ${styles.logoutButton}`}
          >
            <LogoutIcon className={styles.sidebarLinkIcon} />
            Logout
          </button>
        </nav>
      </div>

      {/* --- OVERLAY --- */}
      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.open : ''}`}
        onClick={() => setSidebarOpen(false)}
      ></div>
    </>
  );
};

export default Navbar;