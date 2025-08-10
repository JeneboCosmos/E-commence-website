import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import backgroundImage from '../assets/kkkk.avif';

const ProductPage = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const productsPerPage = 16;

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        const uniqueBrands = [...new Set(data.map(product => product.brand))];
        setBrands(['all', ...uniqueBrands]);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const filterProducts = (brand) => {
    const filtered = brand === 'all' ? products : products.filter(product => product.brand === brand);
    setFilteredProducts(filtered);
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(filteredProducts.length / productsPerPage); i++) {
    pageNumbers.push(i);
  }

  const renderStars = (rating) => {
    const fullStar = '★';
    const emptyStar = '☆';
    return (
      <div style={styles.starContainer}>
        {Array.from({ length: 5 }, (_, i) => i < rating ? fullStar : emptyStar).join('')}
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <motion.div
        style={styles.wel}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 style={styles.hear}>Welcome to our Product Page</h1>
      </motion.div>

      <div style={styles.buttonContainer}>
        {brands.map(brand => (
          <button
            key={brand}
            onClick={() => filterProducts(brand)}
            style={{
              ...styles.button,
              backgroundColor: selectedBrand === brand ? '#007bff' : '#6c757d',
            }}
          >
            {brand.toUpperCase()}
          </button>
        ))}
      </div>

      <motion.div
        style={styles.productList}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
      >
        {currentProducts.map((product, index) => (
          <motion.div
            key={product._id}
            style={styles.productItem}
            className="product-item"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredProduct(product._id)}
            onMouseLeave={() => setHoveredProduct(null)}
            onTouchStart={() => setHoveredProduct(product._id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to={`/product/${product._id}`} style={styles.ba}>
              <img src={product.imageURL} alt={product.name} style={styles.productImage} />
              <h3 style={styles.productTitle}>{product.name}</h3>
            </Link>
            <div>{renderStars(product.rating || 0)}</div>
            <h3 style={styles.productPrice}>GH₵{product.price}</h3>
            <p style={styles.productCategory}>{product.category}</p>
            <p style={styles.productCategory}>Brand: {product.brand}</p>
            {hoveredProduct === product._id && (
              <motion.button
                onClick={() => {
                  addToCart(product);
                  alert(`${product.name} has been added to your cart`);
                }}
                style={styles.addToCartButton}
                whileTap={{ scale: 0.9 }}
              >
                Add to Cart
              </motion.button>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div style={styles.pagination}>
        {pageNumbers.map(number => (
          <button
            key={number}
            onClick={() => paginate(number)}
            style={{
              ...styles.pageButton,
              backgroundColor: currentPage === number ? '#007bff' : '#6c757d',
            }}
          >
            {number}
          </button>
        ))}
      </div>

      <style>
        {`
          .product-item:hover {
            box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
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
  ba: {
    textDecoration: 'none',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '10px',
    marginTop: '10px',
    flexWrap: 'wrap',
  },
  button: {
    padding: '10px 30px',
    border: 'none',
    borderRadius: '1px',
    color: '#fff',
    cursor: 'pointer',
    margin: '1px',
  },
  productList: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  productItem: {
    padding: '16px',
    justifyContent: 'center',
    alignItems: 'center',
    width: '10rem',
    height: '23rem',
    margin: '1% 1%',
    border: '1px solid #ccc',
    borderRadius: '4px',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    position: 'relative',
    backgroundColor: '#fff',
  },
  productImage: {
    width: '80%',
    height: '36%',
    maxWidth: '200px',
    marginBottom: '10px',
  },
  productTitle: {
    fontSize: '15px',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  productPrice: {
    fontSize: '13px',
    color: '#333',
  },
  productCategory: {
    fontSize: '10px',
    color: '#666',
  },
  addToCartButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: 'red',
    color: '#fff',
    cursor: 'pointer',
    marginTop: '10px',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
  pageButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    color: '#fff',
    cursor: 'pointer',
    margin: '5px',
  },
  hear: {
    fontSize: '2rem',
    fontWeight: 'bold',
    paddingTop: '6rem',
  },
  wel: {
    width: '100%',
    height: '20rem',
    marginTop: '0',
    alignItems: 'center',
    textAlign: 'center',
    color: '#fff',
    borderRadius: '1rem',
    justifyContent: 'center',
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  starContainer: {
    fontSize: '20px',
    color: '#FFD700',
    margin: '5px 0',
  },
};

export default ProductPage;
