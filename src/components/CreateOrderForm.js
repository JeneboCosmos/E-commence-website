import React, { useState } from 'react';
import { createOrder } from './apiService'; // Adjust the import path as needed

const CreateOrderForm = () => {
    const [orderData, setOrderData] = useState({
        orderItems: [],
        shippingAddress: {
            address: '',
            city: '',
            postalCode: '',
            country: ''
        },
        paymentMethod: '',
        itemsPrice: 0,
        taxPrice: 0,
        shippingPrice: 0,
        totalPrice: 0
    });
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const createdOrder = await createOrder(orderData);
            setSuccessMessage('Order created successfully');
            console.log('Order created:', createdOrder);
        } catch (error) {
            setError(error.message);
            console.error('Error creating order:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const [field, subField] = name.split('.');

        if (subField) {
            // Update nested shippingAddress fields
            setOrderData((prevData) => ({
                ...prevData,
                [field]: {
                    ...prevData[field],
                    [subField]: value
                }
            }));
        } else {
            // Update non-nested fields
            setOrderData((prevData) => ({
                ...prevData,
                [name]: value
            }));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="address">Shipping Address:</label>
                <input
                    type="text"
                    id="address"
                    name="shippingAddress.address"
                    value={orderData.shippingAddress.address}
                    onChange={handleChange}
                    placeholder="Address"
                />
            </div>
            <div>
                <label htmlFor="city">City:</label>
                <input
                    type="text"
                    id="city"
                    name="shippingAddress.city"
                    value={orderData.shippingAddress.city}
                    onChange={handleChange}
                    placeholder="City"
                />
            </div>
            <div>
                <label htmlFor="postalCode">Postal Code:</label>
                <input
                    type="text"
                    id="postalCode"
                    name="shippingAddress.postalCode"
                    value={orderData.shippingAddress.postalCode}
                    onChange={handleChange}
                    placeholder="Postal Code"
                />
            </div>
            <div>
                <label htmlFor="country">Country:</label>
                <input
                    type="text"
                    id="country"
                    name="shippingAddress.country"
                    value={orderData.shippingAddress.country}
                    onChange={handleChange}
                    placeholder="Country"
                />
            </div>
            <div>
                <label htmlFor="paymentMethod">Payment Method:</label>
                <input
                    type="text"
                    id="paymentMethod"
                    name="paymentMethod"
                    value={orderData.paymentMethod}
                    onChange={handleChange}
                    placeholder="Payment Method"
                />
            </div>
            <div>
                <label htmlFor="itemsPrice">Items Price:</label>
                <input
                    type="number"
                    id="itemsPrice"
                    name="itemsPrice"
                    value={orderData.itemsPrice}
                    onChange={handleChange}
                    placeholder="Items Price"
                />
            </div>
            <div>
                <label htmlFor="taxPrice">Tax Price:</label>
                <input
                    type="number"
                    id="taxPrice"
                    name="taxPrice"
                    value={orderData.taxPrice}
                    onChange={handleChange}
                    placeholder="Tax Price"
                />
            </div>
            <div>
                <label htmlFor="shippingPrice">Shipping Price:</label>
                <input
                    type="number"
                    id="shippingPrice"
                    name="shippingPrice"
                    value={orderData.shippingPrice}
                    onChange={handleChange}
                    placeholder="Shipping Price"
                />
            </div>
            <div>
                <label htmlFor="totalPrice">Total Price:</label>
                <input
                    type="number"
                    id="totalPrice"
                    name="totalPrice"
                    value={orderData.totalPrice}
                    onChange={handleChange}
                    placeholder="Total Price"
                />
            </div>
            <button type="submit">Create Order</button>
            {error && <p>Error: {error}</p>}
            {successMessage && <p>{successMessage}</p>}
        </form>
    );
};

export default CreateOrderForm;
