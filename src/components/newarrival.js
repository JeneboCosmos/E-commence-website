import React, { useState, useEffect } from 'react';

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        setProducts(data);

        // Assuming each product has an `isNewArrival` field
        const arrivals = data.filter(product => product.isNewArrival);
        setNewArrivals(arrivals);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h2>New Arrivals</h2>
      <div className="new-arrivals">
        {newArrivals.length > 0 ? (
          newArrivals.map(product => (
            <div key={product.id} className="product">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span>${product.price}</span>
            </div>
          ))
        ) : (
          <p>No new arrivals at the moment.</p>
        )}
      </div>
    </div>
  );
};

export default NewArrivals;
