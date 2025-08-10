import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './ProductDetails.css';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [additionalProducts, setAdditionalProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Fetch product details
  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(response => response.json())
      .then(data => setProduct(data))
      .catch(error => console.error('Error fetching product details:', error));
  }, [id]);

  // Fetch additional products
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(response => response.json())
      .then(data => {
        const filtered = data.filter(p => p._id !== id).slice(0, 12);
        setAdditionalProducts(filtered);
      })
      .catch(error => console.error('Error fetching additional products:', error));
  }, [id]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? 'yellow' : 'lightgray' }}>★</span>
      );
    }
    return stars;
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="page-container">
      <div className="product-container">
        <img src={product.imageURL} alt={product.name} className="product-image" />
        <div className="product-details">
          <h2 className="jene">{product.name}</h2>
          <p>{product.description}</p>
          <p><strong>Price:</strong> GH₵{product.price}</p>
          <p><strong>Brand:</strong> {product.brand}</p>

          <div className="star-rating">
            {renderStars(product.rating || 0)}
          </div>

          <button
            onClick={() => {
              addToCart(product);
              alert(`${product.name} has been added to your cart!`);
            }}
            className="buttonn"
          >
            Add to cart
          </button>

          <Link to="/cart">
            <button className="buttonn">Go to Cart</button>
          </Link>

          <button onClick={() => navigate(-1)} className="buttonn">Back</button>
        </div>
      </div>

      <div className="additional-products-container">
        <h3 className="heading">Explore More Products</h3>
        <div className="additional-products-gridr">
          {additionalProducts.map(additionalProduct => (
            <div key={additionalProduct._id} className="additional-product">
              <Link to={`/product/${additionalProduct._id}`} className="je">
                <img
                  src={additionalProduct.imageURL}
                  alt={additionalProduct.name}
                  className="additional-product-image"
                />
                <p className="nameee">{additionalProduct.name}</p>
              </Link>
              <p><strong>GH₵{additionalProduct.price}</strong></p>
              <div className="star-rating">
                {renderStars(additionalProduct.rating || 0)}
              </div>
              <button
                onClick={() => {
                  addToCart(additionalProduct);
                  alert(`${additionalProduct.name} has been added to your cart!`);
                }}
                className="similar-button"
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;


