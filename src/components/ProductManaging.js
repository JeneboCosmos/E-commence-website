import React, { useEffect, useState, useRef } from 'react';
import ProductForm from '../components/ProductForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrashAlt } from '@fortawesome/free-solid-svg-icons'; 
import './Productmanaging.css';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [productToEdit, setProductToEdit] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Create a reference to the ProductForm
    const formRef = useRef(null);

    // Fetch products on initial load
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = () => {
        fetch('http://localhost:5000/api/products')
            .then((response) => response.json())
            .then((data) => setProducts(data))
            .catch((error) => {
                console.error('Error fetching products:', error);
                setErrorMessage('Failed to fetch products');
            });
    };

    // Add a new product
    const addProduct = (product) => {
        console.log('Attempting to add product:', product);
    
        fetch('http://localhost:5000/api/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        })
            .then((response) => {
                if (!response.ok) throw new Error('Failed to add product');
                return response.json();
            })
            .then((newProduct) => {
                console.log('Product added successfully:', newProduct);
                setProducts([...products, newProduct]);
                setSuccessMessage('Product added successfully');
                setErrorMessage('');
            })
            .catch((error) => {
                console.error('Error adding product:', error);
                setErrorMessage('Error adding product, please try again.');
            });
    };
    
    // Update an existing product
    const updateProduct = (product) => {
        if (!productToEdit || !productToEdit._id) {
            setErrorMessage('No product selected to update');
            return;
        }

        // Confirm update
        const confirmUpdate = window.confirm('Are you sure you want to update this product?');
        if (!confirmUpdate) {
            return; // Cancel update
        }

        console.log('Attempting to update product:', product);

        fetch(`http://localhost:5000/api/products/${productToEdit._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        })
            .then((response) => {
                if (!response.ok) throw new Error('Failed to update product');
                return response.json();
            })
            .then((updatedProduct) => {
                setProducts(
                    products.map((p) =>
                        p._id === updatedProduct._id ? updatedProduct : p
                    )
                );
                setProductToEdit(null);
                setSuccessMessage('Product updated successfully');
                setErrorMessage('');
            })
            .catch((error) => {
                console.error('Error updating product:', error);
                setErrorMessage('Error updating product, please try again.');
            });
    };

    // Delete a product
    const deleteProduct = (id) => {
        console.log('Attempting to delete product with ID:', id); 
        
        // Confirm delete
        const confirmDelete = window.confirm('Are you sure you want to delete this product?');
        if (!confirmDelete) {
            return; // Cancel delete
        }

        fetch(`http://localhost:5000/api/products/${id}`, {
            method: 'DELETE',
        })
            .then((response) => {
                if (!response.ok) throw new Error('Failed to delete product');
                setProducts(products.filter((product) => product._id !== id));
                setSuccessMessage('Product deleted successfully');
                setErrorMessage('');
            })
            .catch((error) => {
                console.error('Error deleting product:', error);
                setErrorMessage('Error deleting product, please try again.');
            });
    };

    const handleEditClick = (product) => {
        // Confirm edit
        const confirmEdit = window.confirm('Are you sure you want to edit this product?');
        if (!confirmEdit) {
            return; // Cancel edit
        }

        setProductToEdit(product);
        
        // Scroll the form into view
        formRef.current.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div>
            <h1>Admin Dashboard</h1>

            {/* Show error or success messages */}
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

            {/* Show the total number of available products */}
            <h2>Total Products: {products.length}</h2>

            {/* Reference the form */}
            <div ref={formRef}>
                <ProductForm
                    onSave={productToEdit ? updateProduct : addProduct}
                    productToEdit={productToEdit}
                />
            </div>

            {/* Display list of products */}
            <table className='table'>
                <thead className='thead th'>
                    <tr className='tbody td'>
                        <th className="id-column">ID</th>
                        <th className="name-column">Name</th>
                        <th className="price-column">Price</th>
                        <th className="category-column">Category</th>
                        <th className="brand-column">Brand</th>
                        <th className="image-column">Image</th>
                        <th className="actions-column">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product._id}>
                            <td className="id-column">{product._id}</td>
                            <td className="name-column">{product.name}</td>
                            <td className="price-column">${product.price ? product.price.toFixed(2) : 'N/A'}</td>
                            <td className="category-column">{product.category}</td>
                            <td className="brand-column">{product.brand}</td>
                            <td className="image-column">
                                <img src={product.imageURL} alt={product.name}className='imge' />
                            </td>
                            <td className="actions-column">
                                <button onClick={() => handleEditClick(product)} className='bo'>
                                    <FontAwesomeIcon icon={faEdit} /> Edit
                                </button>
                                <button className='bnb' onClick={() => deleteProduct(product._id)}>
                                    <FontAwesomeIcon icon={faTrashAlt} /> Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminDashboard;
