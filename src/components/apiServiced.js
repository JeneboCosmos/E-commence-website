const API_BASE_URL = 'http://localhost:5000/api/users';

// Register a new user
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to register user');
    }

    // Use the response
    const data = await response.json();
    return data;
  } catch (error) {
    // Handle the error
    console.error('Error in registerUser:', error);
    throw error;
  }
};

// Other existing functions...
