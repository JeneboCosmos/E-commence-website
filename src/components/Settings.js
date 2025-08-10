import React, { useState } from 'react';
import './Settings.css';

const Settings = () => {
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'My E-Commerce Site',
    siteURL: 'https://myecommerce.com',
  });

  const [paymentSettings, setPaymentSettings] = useState({
    paymentGateway: 'PayPal',
    currency: 'USD',
  });

  const [shippingSettings, setShippingSettings] = useState({
    shippingMethod: 'Standard',
    shippingRate: 'Free',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
  });

  const handleGeneralChange = (e) => {
    setGeneralSettings({ ...generalSettings, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentSettings({ ...paymentSettings, [e.target.name]: e.target.value });
  };

  const handleShippingChange = (e) => {
    setShippingSettings({ ...shippingSettings, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (e) => {
    setNotificationSettings({ ...notificationSettings, [e.target.name]: e.target.checked });
  };

  return (
    <div className="settings-page">
      <h1>Admin Settings</h1>
      
      <div className="settings-section">
        <h2>General Settings</h2>
        <form className="settings-form">
          <div className="form-group">
            <label htmlFor="siteName">Site Name:</label>
            <input 
              type="text" 
              id="siteName" 
              name="siteName" 
              value={generalSettings.siteName} 
              onChange={handleGeneralChange} 
            />
          </div>
          <div className="form-group">
            <label htmlFor="siteURL">Site URL:</label>
            <input 
              type="text" 
              id="siteURL" 
              name="siteURL" 
              value={generalSettings.siteURL} 
              onChange={handleGeneralChange} 
            />
          </div>
        </form>
      </div>

      <div className="settings-section">
        <h2>Payment Settings</h2>
        <form className="settings-form">
          <div className="form-group">
            <label htmlFor="paymentGateway">Payment Gateway:</label>
            <input 
              type="text" 
              id="paymentGateway" 
              name="paymentGateway" 
              value={paymentSettings.paymentGateway} 
              onChange={handlePaymentChange} 
            />
          </div>
          <div className="form-group">
            <label htmlFor="currency">Currency:</label>
            <input 
              type="text" 
              id="currency" 
              name="currency" 
              value={paymentSettings.currency} 
              onChange={handlePaymentChange} 
            />
          </div>
        </form>
      </div>

      <div className="settings-section">
        <h2>Shipping Settings</h2>
        <form className="settings-form">
          <div className="form-group">
            <label htmlFor="shippingMethod">Shipping Method:</label>
            <input 
              type="text" 
              id="shippingMethod" 
              name="shippingMethod" 
              value={shippingSettings.shippingMethod} 
              onChange={handleShippingChange} 
            />
          </div>
          <div className="form-group">
            <label htmlFor="shippingRate">Shipping Rate:</label>
            <input 
              type="text" 
              id="shippingRate" 
              name="shippingRate" 
              value={shippingSettings.shippingRate} 
              onChange={handleShippingChange} 
            />
          </div>
        </form>
      </div>

      <div className="settings-section">
        <h2>Notification Settings</h2>
        <form className="settings-form">
          <div className="form-group">
            <label htmlFor="emailNotifications">Email Notifications:</label>
            <input 
              type="checkbox" 
              id="emailNotifications" 
              name="emailNotifications" 
              checked={notificationSettings.emailNotifications} 
              onChange={handleNotificationChange} 
            />
          </div>
          <div className="form-group">
            <label htmlFor="smsNotifications">SMS Notifications:</label>
            <input 
              type="checkbox" 
              id="smsNotifications" 
              name="smsNotifications" 
              checked={notificationSettings.smsNotifications} 
              onChange={handleNotificationChange} 
            />
          </div>
        </form>
      </div>

      <div className="settings-section">
        <h2>Appearance Settings</h2>
        <form className="settings-form">
          <div className="form-group">
            <label htmlFor="theme">Theme:</label>
            <select id="theme" name="theme">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </form>
      </div>

    </div>
  );
};

export default Settings;
