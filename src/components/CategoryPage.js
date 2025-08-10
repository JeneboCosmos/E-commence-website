import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import backgroundImage from '../assets/bbbb.PNG';

const ProductPage = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [hoveredProductId, setHoveredProductId] = useState(null); // Hover state

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        // Extract unique categories from the products
        const uniqueCategories = Array.from(
          new Set(data.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      })
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  const filterProductsByCategory = (category) => {
    const filtered = products.filter((product) => product.category === category);
    setFilteredProducts(filtered);
    setSelectedCategory(category);
  };

  const resetCategorySelection = () => {
    setFilteredProducts([]);
    setSelectedCategory(null);
  };

  const handleMouseEnter = (productId) => {
    setHoveredProductId(productId); // Set the hovered product ID
  };

  const handleMouseLeave = () => {
    setHoveredProductId(null); // Reset the hovered product ID
  };

  const handleAddToCart = (product) => {
    addToCart(product); // Original function to add product to the cart
    window.alert(`${product.name} has been added to your cart!`); // Show alert with the product name
  };

  const renderStars = (rating) => {
    return (
      <div style={styles.rating}>
        {[...Array(5)].map((_, index) => (
          <span key={index} style={index < rating ? styles.filledStar : styles.emptyStar}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.welcome}>
        <h1 style={styles.header}>Welcome to our Category Page</h1>
      </div>

      {/* Categories Section */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Categories</h2>

        {selectedCategory ? (
          <div style={styles.backButton} onClick={resetCategorySelection}>
            <span style={styles.arrow}>&larr;</span> Back to Categories
          </div>
        ) : (
          <div style={styles.categoryContainer}>
            {categories.map((category) => (
              <div
                key={category}
                onClick={() => filterProductsByCategory(category)}
                style={styles.categoryItem}
              >
                <p style={styles.categoryName}>{category}</p>
              </div>
            ))}
          </div>
        )}

        {selectedCategory && (
          <div>
            <h3 style={styles.selectedCategoryTitle}>{selectedCategory} Products</h3>
            <div style={styles.productList}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    style={{
                      ...styles.productItem,
                      ...(hoveredProductId === product._id ? styles.productItemHover : {}),
                    }}
                    onMouseEnter={() => handleMouseEnter(product._id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link to={`/product/${product._id}`}>
                      <img src={product.imageURL} alt={product.name} style={styles.productImage} />
                      <h3 style={styles.productTitle}>{product.name}</h3>
                      {renderStars(product.rating)}
                    </Link>
                    <h3 style={styles.productPrice}>GH₵{product.price}</h3>
                    <p style={styles.productCategory}>{product.brand}</p>
                    <button onClick={() => handleAddToCart(product)} style={styles.addToCartButton}>
                      Add to Cart
                    </button>
                  </div>
                ))
              ) : (
                <p>No products found for this category.</p>
              )}
            </div>
          </div>
        )}
      </div>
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
    backgroundImage: `url(${backgroundImage})`,
    height: '20rem',
    marginTop: '0rem',
    justifyContent: 'center',
    textAlign: 'center',
    color: '#fff',
    borderRadius: '1rem',
    marginBottom: '3rem',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  header: {
    fontSize: '36px',
    fontWeight: 'bold',
    paddingTop: '7rem',
  },
  section: {
    marginBottom: '16rem',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '20px',
  },
  categoryContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '32px',
    flexWrap: 'wrap',
    
  },
  categoryItem: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '20px',
    backgroundColor: '#59981a',
    borderRadius: '8px',
    minWidth: '150px',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '18px',
    color: "red",
    
  },
  backButton: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '20px',
  },
  arrow: {
    marginRight: '8px',
  },
  selectedCategoryTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '20px',
  },
  productList: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
  },
  productItem: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    textAlign: 'center',
    width: '10rem',
    transition: 'transform 0.3s ease',
  },
  productItemHover: {
    transform: 'scale(1.05)', // Scale on hover
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)', // Add a shadow
  },
  productImage: {
    width: '100%',
    height: '150px',
    objectFit: 'contain',
    marginBottom: '8px',
  },
  productTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '8px',
  },
  productPrice: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px',
  },
  productCategory: {
    fontSize: '14px',
    color: '#777',
    marginBottom: '16px',
  },
  addToCartButton: {
    padding: '8px 16px',
    backgroundColor: 'blue',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  rating: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2px',
    marginBottom: '8px',
  },
  filledStar: {
    color: 'gold',
  },
  emptyStar: {
    color: '#ccc',
  },
};

export default ProductPage;
