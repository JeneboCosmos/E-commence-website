import React, { useState } from 'react';  
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductPage from './components/ProductPage';
import ProductDetail from './components/ProductDetails';
import Cart from './components/Cart';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';
import CreateAccount from './components/CreateAccount';
import Footer from './components/Footer';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';
import CategoryPage from './components/CategoryPage';
import AboutPage from './components/AboutPage';
import Home from './components/Home';
import AddProductForm from './components/AddProductForm';
import ProtectedRoute from './components/ProtectedRoute';
import SearchResults from './components/SearchResults';
import UserDashboard from './components/UserDashboard';
import OrderDetails from './components/OrderDetails';
import AdminDashboard from './components/AdminDashboard';
import ProductManaging from './components/ProductManaging';
import UserList from './components/UserList';
import ContactMessages from './components/ContactMessages';
import AdminLogin from './components/AdminLogin';
import AdminRegister from './components/AdminRegister';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import Checkout from './components/Checkout';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Settings from './components/Settings';
import OrderConfirmation from './components/OrderConfirmation';
import LatesProductsPage from './components/LatesProductsPage';
import AccountDetails from './components/AccountDetails';
import UserOrder from './components/UserOrder';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Function to add product to cart
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(item => item._id === product._id);
      if (existingItemIndex >= 0) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += 1;
        return updatedItems;
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Function to remove product from cart
  const removeFromCart = (index) => {
    const newCartItems = [...cartItems];
    newCartItems.splice(index, 1);
    setCartItems(newCartItems);
  };

  // Function to increase quantity of a product
  const increaseQuantity = (index) => {
    const newCartItems = [...cartItems];
    if (newCartItems[index]) {
      newCartItems[index].quantity += 1;
      setCartItems(newCartItems);
    }
  };

  // Function to decrease quantity of a product
  const decreaseQuantity = (index) => {
    const newCartItems = [...cartItems];
    if (newCartItems[index] && newCartItems[index].quantity > 1) {
      newCartItems[index].quantity -= 1;
      setCartItems(newCartItems);
    }
  };

  // Function to handle login
  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  // Function to handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCartItems([]);
  };

  return (
    <Router>
      {/* Navbar with cart and user details */}
      <Navbar
        cartItems={cartItems}
        isAuthenticated={isAuthenticated}
        handleLogout={handleLogout}
        user={user}
      />

      {/* Routes */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={handleLogin} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        <Route path="/about" element={<AboutPage />} />
        

        {/* Admin Routes */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-register" element={<AdminRegister />} />
        
        {/* Product and Cart Routes */}
        <Route path="/products" element={<ProductPage addToCart={addToCart} />} />
        <Route path="/lates-products-page" element={<LatesProductsPage addToCart={addToCart} />} />
        <Route path="/category" element={<CategoryPage addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
        
        {/* Checkout Route */}
        <Route path="/check-out" element={<Checkout cartItems={cartItems} />} />

        {/* Search Results Route */}
        <Route path="/search" element={<SearchResults addToCart={addToCart}/>} />
        

        {/* User and Admin Routes */}
        <Route path="/user-dashboard" element={<UserDashboard user={user} />} />
        <Route path="/order-details" element={<OrderDetails />} />
        <Route path="/product-managing" element={<ProductManaging />} />
        <Route path="/user-list" element={<UserList />} />
        <Route path="/contact-messages" element={<ContactMessages />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/user-order" element={<UserOrder/>} />

        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountDetails />
            </ProtectedRoute>
          }
        />

        
        
        <Route path="/order-confirmation" element={<OrderConfirmation />} />

        {/* Protected Routes */}
        <Route
          path="/add-product"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated} user={user} roles={['admin']}>
              <AddProductForm />
            </ProtectedRoute>
          }
        />
        <Route
  path="/cart"
  element={
    <Cart
      cartItems={cartItems}
      removeFromCart={removeFromCart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
    />
  }
/>

        

        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        {/* Not Authorized Route */}
        <Route path="/not-authorized" element={<div>Not Authorized</div>} />
      </Routes>

      {/* Footer */}
      <Footer />
    </Router>
  );
}

export default App;





