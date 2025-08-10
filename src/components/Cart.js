import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cartItems, removeFromCart, increaseQuantity, decreaseQuantity }) => {
  const navigate = useNavigate();

  // Calculate the total amount for the entire cart
  const totalAmount = cartItems.reduce((acc, item) => {
    const price = item.price && !isNaN(item.price) ? item.price : 0;
    const quantity = item.quantity || 1;
    return acc + price * quantity;
  }, 0);

  const shippingCost = totalAmount > 0 ? 20.00 : 0; // Example shipping cost
  const finalTotal = totalAmount + shippingCost;

  return (
    <div style={styles.cartContainer}>
      <div style={styles.cartContent}>
        <h2 style={styles.heading}>Shopping Cart</h2>
        {cartItems.length === 0 ? (
          <p style={styles.emptyMessage}>Your cart is empty.</p>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Product</th>
                  <th style={styles.th}>Price</th>
                  <th style={styles.th}>Quantity</th>
                  <th style={styles.th}>Subtotal</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={index}>
                    <td style={styles.td}>
                      <img src={item.imageURL} alt={item.title} style={styles.image} />
                      {item.name}
                    </td>
                    <td style={styles.td}>GH₵{item.price?.toFixed(2)}</td>
                    <td style={styles.td}>
                      <button onClick={() => decreaseQuantity(index)} style={styles.quantityButton}>-</button>
                      {item.quantity || 1}
                      <button onClick={() => increaseQuantity(index)} style={styles.quantityButton}>+</button>
                    </td>
                    <td style={styles.td}>GH₵{(item.price * (item.quantity || 1)).toFixed(2)}</td>
                    <td style={styles.td}>
                      <button onClick={() => removeFromCart(index)} style={styles.removeButton}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div style={styles.cartTotals}>
        <h3 style={styles.totalsHeading}>Cart Totals</h3>
        <div style={styles.totalsRow}>
          <span>Subtotal:</span>
          <span>GH₵{totalAmount.toFixed(2)}</span>
        </div>
        <div style={styles.totalsRow}>
          <span>Shipping:</span>
          <span>GH₵{shippingCost.toFixed(2)}</span>
        </div>
        <div style={styles.totalsRow}>
          <span>Total:</span>
          <span>GH₵{finalTotal.toFixed(2)}</span>
        </div>
        <button onClick={() => navigate('/check-out')} style={styles.checkoutButton}>Proceed to Checkout</button>
      </div>
    </div>
  );
};

// Your styles with responsive design
const styles = {
  cartContainer: {
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  cartContent: {
    marginBottom: '20px',
  },
  heading: {
    fontSize: '24px',
    marginBottom: '16px',
    color: '#333',
  },
  emptyMessage: {
    fontSize: '18px',
    color: '#555',
  },
  tableContainer: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    padding: '12px',
    backgroundColor: '#f4f4f4',
    textAlign: 'left',
    borderBottom: '1px solid #ddd',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #ddd',
    verticalAlign: 'middle',
  },
  image: {
    width: '50px',
    height: '50px',
    marginRight: '10px',
    objectFit: 'cover',
    verticalAlign: 'middle',
  },
  removeButton: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  cartTotals: {
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  totalsHeading: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#333',
  },
  totalsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    fontSize: '16px',
    borderBottom: '1px solid #ddd',
  },
  checkoutButton: {
    width: '100%',
    padding: '12px 20px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '20px',
  },
};

// Media queries for responsiveness
const mediaQueries = {
  '@media (max-width: 768px)': {
    cartContainer: {
      flexDirection: 'column',
    },
    heading: {
      fontSize: '20px',
    },
    td: {
      fontSize: '14px',
    },
    checkoutButton: {
      padding: '10px',
      fontSize: '14px',
    },
  },
  '@media (max-width: 480px)': {
    heading: {
      fontSize: '18px',
    },
    td: {
      fontSize: '12px',
    },
    removeButton: {
      fontSize: '12px',
    },
  },
};

// Apply media queries
for (const query in mediaQueries) {
  const stylesKey = Object.keys(mediaQueries[query])[0];
  const styleRules = mediaQueries[query][stylesKey];
  Object.assign(styles[stylesKey], styleRules);
}

export default Cart;
