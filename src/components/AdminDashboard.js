import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStore, faTachometerAlt, faBoxOpen, faTags, faUsers, faCog, faBell } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const productResponse = await fetch('http://localhost:5000/api/products');
        if (!productResponse.ok) throw new Error('Failed to fetch products');
        const productData = await productResponse.json();
        setProducts(productData);

        const orderResponse = await fetch('http://localhost:5000/api/orders');
        if (!orderResponse.ok) throw new Error('Failed to fetch orders');
        const orderData = await orderResponse.json();
        setOrders(orderData);

        const contactResponse = await fetch('http://localhost:5000/api/contacts');
        if (!contactResponse.ok) throw new Error('Failed to fetch contacts');
        const contactData = await contactResponse.json();
        setContacts(contactData);


        const userResponse = await fetch('http://localhost:5000/api/auth/users');
        if (!contactResponse.ok) throw new Error('Failed to fetch contacts');
        const userData = await userResponse.json();
        setUsers(userData);


        


      } catch (error) {
        setError('Error fetching data: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="header-content">
          <div className='flex'><FontAwesomeIcon icon={faStore} />AdminDashboard</div>
          <input type="text" placeholder="Search..." className="search-bar" />
          <div className="header-actions">
            <FontAwesomeIcon icon={faBell} className="icon" />
            <div className="user-profile">
              <img src="https://via.placeholder.com/40" alt="User Avatar" className="avatar" />
              <span className="user-name">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <div className="main-container">
        <aside className="admin-sidebar">
          <ul>
            <li><a href="/order-details"><FontAwesomeIcon icon={faTachometerAlt} /> Orders</a></li>
            <li><a href="/product-managing"><FontAwesomeIcon icon={faBoxOpen} /> Products</a></li>
            <li><a href="/contact-messages"><FontAwesomeIcon icon={faTags} /> Messages</a></li>
            <li><a href="/user-list"><FontAwesomeIcon icon={faUsers} /> Customers</a></li>
            <li><a href="/settings"><FontAwesomeIcon icon={faCog} /> Settings</a></li>
            <li>
              <button onClick={handleLogout} className="logout-button">
                <FontAwesomeIcon icon={faCog} /> Logout
              </button>
            </li>
          </ul>
        </aside>

        <main className="admin-main">
          <div className="main-content">
            <div className="cards-section">
              <div className="card card-products">
                <h3><FontAwesomeIcon icon={faBoxOpen} /></h3>
                <p>{products.length}</p>
                <p className='boys'>Total Products</p>
              </div>
              <div className="card card-orders">
                <h3>Orders</h3>
                <p>{orders.length}</p>
                <p className='boys'>Total Orders</p>
              </div>
              <div className="card card-users">
                <h3>Users <FontAwesomeIcon icon={faUsers} /></h3>
                <p>{users.length}</p>
                <p className='boys'>Total Users</p>
              </div>
              <div className="card card-contacts">
                <h3 className='boys'>Contacts<FontAwesomeIcon icon={faTags} /></h3>
                <p>{contacts.length}</p>
                <p>Total Contacts</p>
              </div>
              <div className="card card-new-orders">
                <h3>New Orders <FontAwesomeIcon icon={faUsers} /></h3>
                <p>{orders.length}</p>
                <p className='boys'>Total New Orders</p>
              </div>
              <div className="card card-new-users">
                <h3>New Users <FontAwesomeIcon icon={faUsers} /></h3>
                <p>{users.length}</p>
                <p className='boys'>Total New Users</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
