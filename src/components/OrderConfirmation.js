import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎉 Order Confirmed!</h2>
      {order ? (
        <div style={styles.details}>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Name:</strong> {order.shippingAddress.name}</p>
          <p><strong>Email:</strong> {order.shippingAddress.email}</p>
          <p><strong>Phone:</strong> {order.shippingAddress.contact}</p>
          <p><strong>Total Price:</strong> GHS {order.totalPrice}</p>
          <h3>Items Ordered:</h3>
          <ul>
            {order.orderItems.map((item, index) => (
              <li key={index}>
                {item.name} - {item.quantity} x GHS {item.price}
              </li>
            ))}
          </ul>
          <button style={styles.button} onClick={() => navigate("/")}>Back to Home</button>
        </div>
      ) : (
        <p style={styles.error}>Order not found. Try again!</p>
      )}
    </div>
  );
};

const styles = {
  container: { maxWidth: "600px", margin: "auto", padding: "20px", textAlign: "center" },
  title: { color: "#28a745" },
  details: { textAlign: "left", padding: "20px", border: "1px solid #ddd", borderRadius: "5px" },
  button: { padding: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  error: { color: "red" },
};

export default OrderConfirmation;
