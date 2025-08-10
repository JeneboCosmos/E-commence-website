import React, { useState } from 'react'; 
import './Register.css'; // Import CSS for styling

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [key, setKey] = useState(''); // Security key state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/admin/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, key }), // Send the security key and user data
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess(true);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={submitHandler}>
        <h2 className="form-title">Admin Register</h2>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">Admin registered successfully</p>}
        
        <input
          className="input-field"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        
        <input
          className="input-field"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <div className="password-input">
          <input
            className="input-field"
            type={showPassword ? 'text' : 'password'} // Toggle between text and password types
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span className="toggle-password" onClick={togglePasswordVisibility}>
            {showPassword ? '🙈' : '👁️'} {/* Eye icon to show/hide password */}
          </span>
        </div>
        
        <input
          className="input-field"
          type="password" // Hides the secret key input
          placeholder="Security Key"
          value={key}
          onChange={(e) => setKey(e.target.value)} // Update key state
          required
        />
        
        <button className="submit-button" type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
