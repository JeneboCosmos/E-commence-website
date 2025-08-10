import React, { useEffect, useState } from 'react'; 
import { Link } from 'react-router-dom';

// Star Rating Component
const StarRating = ({ rating }) => {
  const totalStars = 5;
  return (
    <div style={styles.starRating}>
      {[...Array(totalStars)].map((_, index) => (
        <span key={index} style={{ color: index < rating ? '#FFD700' : '#ccc' }}>
          &#9733;
        </span>
      ))}
    </div>
  );
};

const LatestProductsPage = ({ addToCart }) => {
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(response => response.json())
      .then(data => {
        // Sort products by creation date and get the latest 5 products
        const sortedProducts = [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setLatestProducts(sortedProducts.slice(0, 12));
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.welcome}>
        <div style={styles.backButton}>
          <Link to="/products" style={styles.backLink}>
            <span style={styles.arrow}>&larr;</span> Back to Product Page
          </Link>
        </div>
      </div>

      <div style={styles.productList}>
        {latestProducts.length > 0 ? (
          latestProducts.map((product) => (
            <div key={product._id} className="product-item" style={styles.productItem}>
              <Link to={`/product/${product._id}`}>
                <img src={product.imageURL} alt={product.name} style={styles.productImage} />
                <h3 style={styles.productTitle}>{product.name}</h3>
              </Link>
              <h3 style={styles.productPrice}>GH₵{product.price}</h3>
              <p style={styles.productCategory}>{product.brand}</p>

              {/* Add Star Rating */}
              <StarRating rating={product.rating || 0} />

              <button onClick={() => addToCart(product)} style={styles.addToCartButton} className="add-to-cart-btn">
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No latest products available.</p>
        )}
      </div>

      <style>
        {`
          .product-item {
            position: relative;
            overflow: hidden;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .product-item:hover {
            box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);
            transform: scale(1.05);
          }

          .add-to-cart-btn {
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .product-item:hover .add-to-cart-btn {
            opacity: 1;
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    padding: '16px',
    backgroundColor: '#fff',
    
  },
  welcome: {
    width: '100%',
    height: '10rem',
    marginTop: '-5rem',
    justifyContent: 'center',
    textAlign: 'center',
    color: 'yellow',
    borderRadius: '1rem',
    marginBottom: '3rem',
    fontWeight: 'bold',
    fontSize: '2rem'
  },
  backButton: {
    marginBottom: '20px',
  },
  backLink: {
    textDecoration: 'none',
    color: '#007bff',
    fontSize: '16px',
  },
  arrow: {
    fontSize: '24px',
    marginRight: '10px',
  },
  productList: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  productItem: {
    padding: '16px',
    justifyContent: 'center',
    alignItems: 'center',
    width: '10rem',
    height: '22rem',
    margin: '1% 1%',
    border: '1px solid #ccc',
    borderRadius: '4px',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    position: 'relative',
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 'auto',
    maxWidth: '200px',
    marginBottom: '10px',
  },
  productTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  productPrice: {
    fontSize: '18px',
    color: '#333',
  },
  productCategory: {
    fontSize: '14px',
    color: '#666',
  },
  starRating: {
    margin: '10px 0',
    fontSize: '16px',
  },
  addToCartButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#007bff',
    color: '#fff',
    cursor: 'pointer',
    marginTop: '10px',
    opacity: '0', // Initially hidden, becomes visible on hover
    transition: 'opacity 0.3s ease',
  },
};

export default LatestProductsPage;
