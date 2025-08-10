import React, { useState, useEffect } from 'react';

const ContactsTable = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/contacts');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Ensure `contacts` is an array
        setContacts(data.contacts || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Contacts List</h1>
      <table>
        <thead>
          <tr>
            <th className='name-column'>Name</th>
            <th className='name-column'>Email</th>
            <th className='name-columnn'>Message</th>
            <th className='name-column'>Date</th>
          </tr>
        </thead>
        <tbody>
          {contacts.length > 0 ? (
            contacts.map((contact) => (
              <tr key={contact._id}>
                <td className='name-column'>{contact.name}</td>
                <td className='name-column'>{contact.email}</td>
                <td className='name-column'>{contact.message}</td>
                <td className='name-column'>{new Date(contact.date).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No contacts available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ContactsTable;
