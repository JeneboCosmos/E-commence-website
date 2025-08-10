import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const SearchResults = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('query');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`http://localhost:5000/api/products?search=${searchQuery}`);
        if (!response.ok) throw new Error('Failed to fetch');

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (searchQuery) {
      fetchProducts();
    }
  }, [searchQuery]);

  

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Search Results for "{searchQuery}"</h2>

      {loading && <p style={styles.loading}>Loading...</p>}
      {error && <p style={styles.error}>{error}</p>}
      {!loading && !error && products.length === 0 && <p style={styles.noResults}>No products found</p>}

      {!loading && !error && (
        <div style={styles.productGrid}>
          {products.map((product) => (
            <div key={product._id} style={styles.productCard} className="product-card">
              <img
                src={product.imageURL}
                alt={product.name}
                style={styles.image}
                onClick={() => navigate(`/product/${product._id}`)}
              />
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.productPrice}>${product.price}</p>
              <button onClick={() => { 
                addToCart(product); 
                alert(`${product.name} has been added to your cart!`);
                }} className="buttonn">
                  Add to cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    fontSize: '24px',
    marginBottom: '10px',
  },
  loading: {
    fontSize: '18px',
    color: 'gray',
  },
  error: {
    fontSize: '18px',
    color: 'red',
  },
  noResults: {
    fontSize: '18px',
    color: 'gray',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
  productCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    textAlign: 'center',
    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
    background: '#fff',
    cursor: 'pointer',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  productName: {
    fontSize: '18px',
    marginTop: '10px',
    color: '#333',
  },
  productPrice: {
    fontSize: '16px',
    color: '#007bff',
    fontWeight: 'bold',
  },
  addToCartBtn: {
    backgroundColor: '#28a745',
    color: '#fff',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px',
    transition: '0.3s ease',
  },
};

export default SearchResults;
