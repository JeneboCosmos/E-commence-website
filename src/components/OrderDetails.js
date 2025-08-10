import React, { useState, useEffect, useRef } from 'react';
import './OrderDetails.css';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const [editedShipping, setEditedShipping] = useState({});
  
  // Create a ref for the modal
  const modalRef = useRef(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/orders');
        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }
        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const toggleExpandOrder = (orderId) => {
    setExpandedOrder(orderId === expandedOrder ? null : orderId);
  };

  const openEditModal = (order) => {
    setEditingOrder(order);
    setEditedShipping(order.shippingAddress);
    
    // Scroll to the modal smoothly
    setTimeout(() => {
      if (modalRef.current) {
        modalRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100); // Timeout to ensure the modal is rendered before scrolling
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name in editedShipping) {
      setEditedShipping({
        ...editedShipping,
        [name]: value,
      });
    } else {
      setEditingOrder((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const saveChanges = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${editingOrder._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          shippingAddress: editedShipping,
          isPaid: editingOrder.isPaid,
          isDelivered: editingOrder.isDelivered,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update order');
      }

      const updatedOrders = orders.map(order =>
        order._id === editingOrder._id
          ? { ...order, shippingAddress: editedShipping, isPaid: editingOrder.isPaid, isDelivered: editingOrder.isDelivered }
          : order
      );

      setOrders(updatedOrders);
      setEditingOrder(null);
    } catch (err) {
      console.error(err);
      alert('Error updating the order. Please try again.');
    }
  };

  const closeModal = () => {
    setEditingOrder(null);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (orders.length === 0) return <p>No orders found.</p>;

  return (
    <div>
      <h2>Order Details</h2>
      <table className="order-table">
        <thead>
          <tr>
            <th className='id-columnn'>ID</th>
            <th className='id-columnn'>Payment Method</th>
            <th className='id-columnn'>Items Price</th>
            <th className='id-columnn'>Tax Price</th>
            <th className='id-columnn'>Shipping Price</th>
            <th className='id-columnn'>Total Price</th>
            <th className='id-columnnn'>Paid</th>
            <th className='id-columnnn'>Delivered</th>
            <th className='id-columnn'>Date</th>
            <th className='id-columnnnn'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <React.Fragment key={order._id}>
              <tr>
                <td className='id-columnn'>{order._id}</td>
                <td className='id-columnnn'>{order.paymentMethod}</td>
                <td className="id-columnnn">GH₵{order.itemsPrice}</td>
                <td className="id-columnnn">GH₵{order.taxPrice}</td>
                <td className='id-columnnn'>GH₵{order.shippingPrice}</td>
                <td className="id-columnnn">GH₵{order.totalPrice}</td>
                <td className='id-columnnn'>{order.isPaid ? 'Yes' : 'No'}</td>
                <td className='id-columnnn'>{order.isDelivered ? 'Yes' : 'No'}</td>
                <td className='id-columnnn'>{new Date(order.createdAt).toLocaleString()}</td>
                <td className='id-columnnnn'>
                  <button onClick={() => toggleExpandOrder(order._id)}>
                    {expandedOrder === order._id ? 'Collapse' : 'Expand'}
                  </button>
                  <button onClick={() => openEditModal(order)} className='btnn'>Edit</button>
                </td>
              </tr>
              {expandedOrder === order._id && (
                <tr>
                  <td colSpan="10">
                    <div className="expanded-details">
                      <h4>Shipping Address</h4>
                      <table className="details-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>City</th>
                            <th>Postal Code</th>
                            <th>Country</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>{order.shippingAddress.name}</td>
                            <td>{order.shippingAddress.contact}</td>
                            <td>{order.shippingAddress.email}</td>
                            <td>{order.shippingAddress.address}</td>
                            <td>{order.shippingAddress.city}</td>
                            <td>{order.shippingAddress.postalCode}</td>
                            <td>{order.shippingAddress.country}</td>
                          </tr>
                        </tbody>
                      </table>

                      <h4>Items Ordered</h4>
                      <table className="details-table">
                        <thead>
                          <tr>
                            <th>Product</th>
                            <th>Image</th>
                            <th>Quantity</th>
                            <th>Price (GH₵)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.orderItems.map(item => (
                            <tr key={item._id}>
                              <td>{item.name}</td>
                              <td>
                                <img src={item.imageURL} alt={item.name} className="item-image" />
                              </td>
                              <td>{item.quantity}</td>
                              <td>{item.price}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {editingOrder && (
        <div className="modal" ref={modalRef}>
          <div className="modal-content">
            <h3>Edit Order</h3>
            <input
              type="text"
              name="name"
              value={editedShipping.name}
              onChange={handleInputChange}
              placeholder="Name"
            />
            <input
              type="text"
              name="contact"
              value={editedShipping.contact}
              onChange={handleInputChange}
              placeholder="Contact"
            />
            <input
              type="text"
              name="email"
              value={editedShipping.email}
              onChange={handleInputChange}
              placeholder="Email"
            />
            <input
              type="text"
              name="address"
              value={editedShipping.address}
              onChange={handleInputChange}
              placeholder="Address"
            />
            <input
              type="text"
              name="city"
              value={editedShipping.city}
              onChange={handleInputChange}
              placeholder="City"
            />
            <input
              type="text"
              name="postalCode"
              value={editedShipping.postalCode}
              onChange={handleInputChange}
              placeholder="Postal Code"
            />
            <input
              type="text"
              name="country"
              value={editedShipping.country}
              onChange={handleInputChange}
              placeholder="Country"
            />
            <div>
              <label>
                <input
                  type="checkbox"
                  name="isPaid"
                  checked={editingOrder.isPaid}
                  onChange={handleInputChange}
                />
                Paid
              </label>
              <label>
                <input
                  type="checkbox"
                  name="isDelivered"
                  checked={editingOrder.isDelivered}
                  onChange={handleInputChange}
                />
                Delivered
              </label>
            </div>
            <button onClick={saveChanges}>Save Changes</button>
            <button onClick={closeModal}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
