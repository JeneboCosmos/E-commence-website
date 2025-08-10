import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSave, productToEdit }) => {
    const [name, setName] = useState('');
    const [brand, setBrand] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [imageURL, setImageURL] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (productToEdit) {
            setName(productToEdit.name || '');
            setBrand(productToEdit.brand || '');
            setPrice(productToEdit.price || '');
            setCategory(productToEdit.category || '');
            setImageURL(productToEdit.imageURL || '');  // Ensure imageURL is set
            setDescription(productToEdit.description || '');
        } else {
            setName('');
            setBrand('');
            setPrice('');
            setCategory('');
            setImageURL('');  // Clear imageURL when there's no product to edit
            setDescription('');
        }
    }, [productToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate that all fields are filled before submission
        if (!name || !brand || !price || !category || !imageURL || !description) {
            alert("All fields, including Image URL, are required!");
            return;
        }

        // Construct the product object with imageURL included
        const product = { name, brand, price, category, imageURL, description };

        // Log the product object for debugging
        console.log("Product to be saved:", product);

        // Pass the product object to the parent component's onSave function
        onSave(product);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Brand:</label>
                <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Price:</label>
                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Category:</label>
                <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Image URL:</label>
                <input
                    type="text"
                    value={imageURL}
                    onChange={(e) => setImageURL(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                ></textarea>
            </div>
            <button type="submit">
                {productToEdit ? 'Update Product' : 'Add Product'}
            </button>
        </form>
    );
};

export default ProductForm;
