import React from 'react';
import Modal from 'react-modal'; // If you're using react-modal
// Make sure to install: `npm install react-modal`
// or adjust if using a different modal library

const OrderModal = ({ isOpen, onClose, cartItems, totalAmount }) => {
    const handleSubmit = async () => {
        const orderData = {
          orderItems: cartItems.map(item => ({
            name: item.name,
            qty: item.qty || 1,
            price: item.price,
            product: item.product, // Assuming product ID is available
          })),
          shippingAddress: {
            address: '123 Main St',  // Placeholder, customize as needed
            city: 'Anytown',
            postalCode: '12345',
            country: 'Country',
          },
          paymentMethod: 'Credit Card',  // Placeholder, customize as needed
          itemsPrice: totalAmount,
          taxPrice: totalAmount * 0.08, // Example: 8% tax
          shippingPrice: totalAmount > 50 ? 0 : 5,  // Free shipping over 50
          totalPrice: totalAmount * 1.08 + (totalAmount > 50 ? 0 : 5),
          isPaid: false,
          isDelivered: false,
        };
      
        try {
          const response = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData),
          });
      
          if (!response.ok) {
            throw new Error('Failed to place order');
          }
      
          // No need to assign data if it's not being used
          await response.json();
          alert('Order placed successfully!');
          onClose(); // Close the modal on success
        } catch (err) {
          console.error(err);
          alert('Error placing order');
        }
      };
      

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose}>
      <h2>Review Your Order</h2>
      {cartItems.map((item, index) => (
        <div key={index}>
          <p>{item.name} - {item.qty || 1} x GH₵{item.price.toFixed(2)}</p>
        </div>
      ))}
      <p>Total: GH₵{totalAmount.toFixed(2)}</p>
      <button onClick={handleSubmit}>Confirm and Place Order</button>
      <button onClick={onClose}>Cancel</button>
    </Modal>
  );
};

export default OrderModal;
