import React, { useState } from 'react';
import './ContactPage.css'; // Import the CSS file

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log('Form submitted:', formData);
        setFormSubmitted(true);
        setFormData({
          name: '',
          email: '',
          message: '',
        });
      } else {
        console.error('Form submission failed');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="con">
      <div className="container">
        
        {formSubmitted ? (
          <p className="successMessage">Thank you for your message! We will get back to you soon.</p>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <h1>Contact Us</h1>
            <label className="label">
              Name:
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                required
              />
            </label>
            <label className="label">
              Email:
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                required
              />
            </label>
            <label className="label">
              Message:
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="input"
                required
              />
            </label>
            <button type="submit" className="button">Send Message</button>
          </form>
        )}
      </div>
      <div className='cosmos'>
        <img
          src={require('../assets/appp.jpg')}
          alt=""
          style={{ width: '30rem', height: '24rem', marginTop: '8rem', marginRight: '4rem', }}
        />
      </div>
    </div>
  );
};

export default ContactPage;
