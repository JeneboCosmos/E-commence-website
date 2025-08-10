import React, { useEffect, useState } from 'react';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  // Fetch users function
  const getUsers = async () => {
    const token = localStorage.getItem('token'); // Retrieve the token from localStorage

    if (!token) {
      setError('You need to login first.');
      return;
    }

    try {
      // Make the API call with the Authorization header
      const response = await fetch('http://localhost:5000/api/auth/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Attach the token as Bearer token
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch users');
      }

      // Set users data from the response
      setUsers(data);
    } catch (error) {
      setError(error.message);
    }
  };

  // Fetch users when the component mounts
  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <h2>Users List</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {users.map(user => (
          <li key={user._id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersList;
