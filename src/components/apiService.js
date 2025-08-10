const API_URL = 'http://localhost:5000/api/orders'; // Adjust this URL to your backend endpoint

// Create an order
export const createOrder = async (orderData) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Error creating order');
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
};

// Get an order by ID
export const getOrderById = async (orderId) => {
    try {
        const response = await fetch(`${API_URL}/${orderId}`);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Error fetching order');
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
};

// Update an order to mark it as paid
export const payOrder = async (orderId, paymentResult) => {
    try {
        const response = await fetch(`${API_URL}/${orderId}/pay`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(paymentResult),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Error updating order payment');
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
};


