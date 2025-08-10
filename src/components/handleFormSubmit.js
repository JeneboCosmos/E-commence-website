import React, { useState, useEffect } from 'react';

const OrderForm = () => {
  const [formData, setFormData] = useState({});
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch orders on component mount or when needed
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/orders');
        if (!response.ok) {
          throw new Error(`Failed to fetch orders: ${response.statusText}`);
        }
        const data = await response.json();
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError(`Error fetching orders: ${err.message}`);
      }
    };

    fetchOrders();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    console.log('Submitting form:', formData);

    try {
      const response = await fetch(`http://localhost:5000/api/orders/${editingOrder}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      // Log response status and body for debugging
      console.log('Response Status:', response.status);
      console.log('Response Body:', await response.text());

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update order: ${response.statusText} - ${errorText}`);
      }

      const updatedOrder = await response.json();
      setOrders(orders.map(order => (order._id === editingOrder ? updatedOrder : order)));
      setEditingOrder(null);
      setFormData({});
    } catch (err) {
      console.error(`Error updating order: ${err.message}`);
      setError(`Error updating order: ${err.message}`);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div>
      <h1>Order Form</h1>
      <form onSubmit={handleFormSubmit}>
        {/* Example input fields - adjust according to your formData structure */}
        <div>
          <label htmlFor="itemsPrice">Items Price:</label>
          <input
            type="number"
            id="itemsPrice"
            name="itemsPrice"
            value={formData.itemsPrice || ''}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="taxPrice">Tax Price:</label>
          <input
            type="number"
            id="taxPrice"
            name="taxPrice"
            value={formData.taxPrice || ''}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="shippingPrice">Shipping Price:</label>
          <input
            type="number"
            id="shippingPrice"
            name="shippingPrice"
            value={formData.shippingPrice || ''}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="totalPrice">Total Price:</label>
          <input
            type="number"
            id="totalPrice"
            name="totalPrice"
            value={formData.totalPrice || ''}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="isPaid">Is Paid:</label>
          <input
            type="checkbox"
            id="isPaid"
            name="isPaid"
            checked={formData.isPaid || false}
            onChange={(e) => setFormData((prevData) => ({
              ...prevData,
              isPaid: e.target.checked,
            }))}
          />
        </div>
        <div>
          <label htmlFor="isDelivered">Is Delivered:</label>
          <input
            type="checkbox"
            id="isDelivered"
            name="isDelivered"
            checked={formData.isDelivered || false}
            onChange={(e) => setFormData((prevData) => ({
              ...prevData,
              isDelivered: e.target.checked,
            }))}
          />
        </div>
        <button type="submit">Update Order</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default OrderForm;
