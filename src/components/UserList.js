import React, { useState, useEffect } from 'react';
import './UserList.css';

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/auth/users');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Handle both array response and object with "users" key
        setUsers(data.users || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Date not available';
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Users List</h1>
      <table>
        <thead>
          <tr>
            <th className='name-column'>User ID</th>
            <th className='name-column'>Username</th>
            <th className='name-column'>Email</th>
            <th className='name-column'>Role</th>
            <th className='name-column'>Date</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(user => (
              <tr key={user._id}>
                <td className='name-column' data-label="User ID">{user._id}</td>
                <td className='name-column' data-label="Username">{user.username}</td>
                <td className='name-column' data-label="Email">{user.email}</td>
                <td className='name-column' data-label="Role">{user.role}</td>
                <td className='name-column' data-label="Date">{formatDate(user.date)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No users available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
