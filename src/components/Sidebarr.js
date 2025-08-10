// Sidebar.js
import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <h3>User Dashboard</h3>
            <ul>
                <li><Link to="dashboard/orders">Orders</Link></li>
                <li><Link to="/dashboard/Cort">Cort</Link></li>
                <li><Link to="/dashboard/account">Account Details</Link></li>
                <li><Link to="/dashboard/logout">Logout</Link></li>
            </ul>
        </div>
    );
};

export default Sidebar;
