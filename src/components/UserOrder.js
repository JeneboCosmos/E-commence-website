// src/pages/OrderDetailsPage.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const OrderDetailsPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/orders/${id}`);
        const data = await response.json();

        if (!response.ok) throw new Error(data.message || 'Error fetching order');

        setOrder(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Order Details</h2>
      <p>Order ID: {order._id}</p>
      <p>Status: {order.ite}</p>
      <h2>{order.shippingAddress.name}</h2>
                            <h2>{order.shippingAddress.contact}</h2>
                            <h2>{order.shippingAddress.email}</h2>
                            <h2>{order.shippingAddress.address}</h2>
                            <h2>{order.shippingAddress.city}</h2>
                            <h2>{order.shippingAddress.postalCode}</h2>
                            <h2>{order.shippingAddress.country}</h2>
      {/* Add more fields as needed */}
    </div>
  );
};

export default OrderDetailsPage;
