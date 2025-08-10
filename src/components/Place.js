import React, { useEffect, useState } from 'react';

const Place = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/orders');
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>You have not placed any orders.</p>
      ) : (
        <ul>
          {orders.map((order) => (
            <li key={order._id}>
              Order #{order._id} - Total: ${order.totalPrice}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Place;
