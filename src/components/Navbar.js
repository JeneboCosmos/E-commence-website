import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ cartItems, isAuthenticated, handleLogout, user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [navLinks, setNavLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [banner, setBanner] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Fetch navbar links
  useEffect(() => {
    const fetchNavbarLinks = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/navbar');
        const data = await response.json();
        if (data.success) {
          setNavLinks(data.data);
        } else {
          throw new Error('Failed to fetch navigation links');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNavbarLinks();
  }, []);

  // Fetch banner (shop name and background image)
  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/banner');
        const data = await response.json();
        if (data.success) {
          setBanner(data.data);
        } else {
          throw new Error('Failed to fetch banner');
        }
      } catch (err) {
        setError(err.message);
      }
    };

    fetchBanner();
  }, []);

  const handleLogoutClick = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      handleLogout();
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      navigate(`/search?query=${searchQuery}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate('/cart');
    } else {
      navigate('/login?redirect=cart');
    }
  };

  return (
    <nav className="navbar">
      <div
        className="navbar-container"
        style={{ backgroundImage: banner ? `url(${banner.imageUrl})` : 'none' }}
      >
        <div className="logo-container">
          <Link to="/" className="logo">
            {banner?.shopName || 'MyShop'}
          </Link>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          &#9776;
        </div>

        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {!loading &&
            !error &&
            navLinks.map((link) => (
              <Link to={link.link} key={link._id} className="nav-link" onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
        </div>

        <form className="search-form" onSubmit={handleSearchSubmit}>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              🔍
            </button>
          </div>
        </form>

        <div className="cart-auth">
          <a href="/cart" className="nav-link cart-icon" title="Cart" onClick={handleCartClick}>
            <FaShoppingCart />
            {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
          </a>

          {isAuthenticated ? (
            <>
              <span className="user" title="Logged in user">
                <FaUser /> {user?.username}
              </span>
              <button onClick={handleLogoutClick} className="btn-logout">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link login-icon" title="Login">
              <FaUser />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
