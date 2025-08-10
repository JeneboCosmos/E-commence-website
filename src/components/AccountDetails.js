import React, { useEffect, useState } from 'react';

const Account = () => {
  const [user, setUser] = useState({ name: '', email: '' });
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  useEffect(() => {
    const id = localStorage.getItem('id');
    const token = localStorage.getItem('token');

    const fetchUser = async () => {
      const res = await fetch(`http://localhost:5000/api/auth/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUser({ name: data.name, email: data.email });
      setForm({ name: data.name, email: data.email, password: '' });
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const id = localStorage.getItem('id');
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`http://localhost:5000/api/auth/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        showAlert('success', '✅ Profile updated successfully!');
        setUser({ name: data.name, email: data.email });
      } else {
        showAlert('error', data.error || '❌ Failed to update profile.');
      }
    } catch (error) {
      showAlert('error', '❌ Error updating profile.');
    }
  };

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => setAlert({ show: false, type: '', message: '' }), 3000);
  };

  return (
    <div style={styles.wrapper}>
      {alert.show && (
        <div
          style={{
            ...styles.alert,
            backgroundColor: alert.type === 'success' ? '#d4edda' : '#f8d7da',
            color: alert.type === 'success' ? '#155724' : '#721c24',
            borderColor: alert.type === 'success' ? '#c3e6cb' : '#f5c6cb',
          }}
        >
          {alert.message}
        </div>
      )}

      <div style={styles.card}>
        {/* Left: Display Info */}
        <div style={styles.section}>
          <h2 style={styles.heading}>👤 Account Details</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>

        {/* Right: Update Form */}
        <form onSubmit={handleUpdate} style={styles.section}>
          <h2 style={styles.heading}>✏️ Edit Profile</h2>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter new name"
            style={styles.input}
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter new email"
            style={styles.input}
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="New password (optional)"
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Update Profile</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    padding: '3rem 1rem',
    backgroundColor: '#f2f4f8',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    position: 'relative',
    marginTop: '5rem',
  },
  alert: {
    position: 'absolute',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '1rem 2rem',
    border: '1px solid',
    borderRadius: '8px',
    zIndex: 9999,
    fontWeight: '500',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  card: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
    gap: '2rem',
    maxWidth: '800px',
    width: '100%',
    flexWrap: 'wrap',
  },
  section: {
    flex: '1 1 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  heading: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
    borderBottom: '2px solid #007bff',
    paddingBottom: '5px',
    color: '#333',
  },
  input: {
    padding: '10px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
    transition: 'border 0.3s',
  },
  button: {
    padding: '10px',
    fontSize: '1rem',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
};

export default Account;
