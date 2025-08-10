// Dashboard.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebarr from './Sidebarr';
import Orders from './Place';
import Cort from './Cort'; // Make sure this matches the filename
import AccountDetailss from './AccountDetailss';
import Logout from './Logout';

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <Sidebarr />
            <div className="dashboard-content">
                <Routes>
                    <Route path="//orders" element={<Orders />} />
                    <Route path="/dashboard/cort" element={<Cort />} />
                    <Route path="/dashboard/account" element={<AccountDetailss />} />
                    <Route path="/dashboard/logout" element={<Logout />} />
                </Routes>
            </div>
        </div>
    );
};

export default Dashboard;
