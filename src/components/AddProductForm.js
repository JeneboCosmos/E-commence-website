import React, { useState } from 'react';
import './AddProductPage.css';

const AddProductForm = () => {
  const [product, setProduct] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    brand: '',
    imageURL: '', // Store the image URL directly
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({
      ...product,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });

      if (response.ok) {
        alert('Product added successfully!');
        // Clear the form
        setProduct({
          name: '',
          price: '',
          category: '',
          description: '',
          brand: '',
          imageURL: '', // Clear the image URL
        });
      } else {
        alert('Failed to add product.');
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Category:</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Description:</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>brand:</label>
          <input
            type="text"
            name="brand"
            value={product.brand}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Image URL:</label> {/* Text input for image URL */}
          <input
            type="text"
            name="imageURL"
            value={product.imageURL}
            onChange={handleChange}
            placeholder="Paste image URL here"
          />
        </div>
        <button type="submit">Add Product</button>
      </form>

      
    </div>
    
  );
};

export default AddProductForm;