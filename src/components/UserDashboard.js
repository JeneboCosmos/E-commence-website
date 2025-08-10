import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStore, faTachometerAlt, faBoxOpen, faTags, faUsers, faCog, faBell } from '@fortawesome/free-solid-svg-icons';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="header-content">
          <div className="flex">
            <FontAwesomeIcon icon={faStore} /> User Dashboard
          </div>
          
          <div className="header-actions">
            <FontAwesomeIcon icon={faBell} className="icon" />
            <div className="user-profile">
              <img src="https://via.placeholder.com/40" alt="User Avatar" className="avatar" />
              <span className="user-name">Admin</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="main-container">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <ul>
            <li>
              <Link to="/cart">
                <FontAwesomeIcon icon={faTachometerAlt} /> Cart
              </Link>
            </li>
            
            <li>
              <Link to="about">
                <FontAwesomeIcon icon={faBoxOpen} /> Orders
              </Link>
            </li>
            <li>
              <Link to="/account">
                <FontAwesomeIcon icon={faTags} /> Account Details
              </Link>
            </li>
            <li>
              <Link to="/address">
                <FontAwesomeIcon icon={faUsers} /> Address
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="logout-button">
                <FontAwesomeIcon icon={faCog} /> Logout
              </button>
            </li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          <Outlet /> {/* This will render the child routes inside this main content */}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;





