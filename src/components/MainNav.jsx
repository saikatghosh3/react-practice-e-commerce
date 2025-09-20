import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Search, User, LogIn, ChevronDown } from 'lucide-react';
import  "../styles/navigation.css";
import logo from "../assets/img/logo.png"; 

const MainNav = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsSticky(scrollPosition > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (dropdown) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav className={`main-nav ${isSticky ? 'sticky' : ''}`}>
      <div className="main-nav-container">
        {/* <div className="nav-logo">
          <img src={logo} alt="Your Logo" />
        </div> */}

        {/* link logo  */}

        <div className="nav-logo">
  <Link to="/">
    <img src={logo} alt="Your Logo" />
  </Link>
</div>

        <ul className="nav-menu">
          <li 
            className="nav-item dropdown-parent"
            onMouseEnter={() => handleMouseEnter('home')}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" className="nav-link">
              Home +
            </a>
            <div className={`dropdown ${activeDropdown === 'home' ? 'show' : ''}`}>
              <a href="#" className="dropdown-item">Home Style 01</a>
              <a href="#" className="dropdown-item">Home Style 02</a>
              <a href="#" className="dropdown-item">Home Style 03</a>
            </div>
          </li>

          <li 
            className="nav-item dropdown-parent"
            onMouseEnter={() => handleMouseEnter('pages')}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" className="nav-link">
              Pages +
            </a>
            <div className={`dropdown large ${activeDropdown === 'pages' ? 'show' : ''}`}>
              <a href="#" className="dropdown-item">About Us</a>
              <a href="#" className="dropdown-item">Team</a>
              <div className="dropdown-item dropdown-nested">
                <span>Shop +</span>
                <div className="nested-dropdown">
                  {/* <a href="#" className="dropdown-item">Shop</a>  */}
                  <Link to="/shop" className="dropdown-item">Shop</Link>
                  <a href="#" className="dropdown-item">Shop Grid</a>
                  <a href="#" className="dropdown-item">Shop 2 Columns</a>
                  <a href="#" className="dropdown-item">Shop Left Sidebar</a>
                  <a href="#" className="dropdown-item">Shop Right Sidebar</a>
                  <a href="#" className="dropdown-item">Single Products</a>
                </div>
              </div>
              <div className="dropdown-item dropdown-nested">
                <span>User +</span>
                <div className="nested-dropdown">
                  <a href="#" className="dropdown-item">Login</a>
                  <a href="#" className="dropdown-item">Register</a>
                  <a href="#" className="dropdown-item">Forgot Password</a>
                  <a href="#" className="dropdown-item">My Account</a>
                </div>
              </div>
              {/* <a href="#" className="dropdown-item">FAQ</a> */}
              <Link to="/faq" className="dropdown-item">FAQ</Link>
              {/* <a href="#" className="dropdown-item">Shopping Cart</a> */}
              <Link to="/shoppingcart" className="dropdown-item">Shopping Cart</Link>
              {/* <a href="#" className="dropdown-item">Wishlist</a> */}
              <Link to="/wishlist" className="dropdown-item">Wishlist</Link>
              {/* <a href="#" className="dropdown-item">Checkout</a> */}
              <Link to="/checkout" className="nav-link">Checkout</Link>
              <a href="#" className="dropdown-item">404 Error</a>
            </div>
          </li>

          <li 
            className="nav-item dropdown-parent"
            onMouseEnter={() => handleMouseEnter('shop')}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" className="nav-link">
              Shop +
            </a>
            <div className={`dropdown ${activeDropdown === 'shop' ? 'show' : ''}`}>
              {/* <a href="#" className="dropdown-item">Shop</a> */}
              <Link to="/shop" className="dropdown-item">Shop</Link>
              <a href="#" className="dropdown-item">Shop Grid</a>
              <a href="#" className="dropdown-item">Shop 2 Columns</a>
              <a href="#" className="dropdown-item">Shop Left Sidebar</a>
              <a href="#" className="dropdown-item">Shop Right Sidebar</a>
              <a href="#" className="dropdown-item">Single Products</a>
            </div>
          </li>

          <li 
            className="nav-item dropdown-parent"
            onMouseEnter={() => handleMouseEnter('blog')}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" className="nav-link">
              Blog +
            </a>
            <div className={`dropdown ${activeDropdown === 'blog' ? 'show' : ''}`}>
              <a href="#" className="dropdown-item">Blog</a>
              <a href="#" className="dropdown-item">Blog Grid</a>
              <a href="#" className="dropdown-item">Blog Left Sidebar</a>
              <a href="#" className="dropdown-item">Blog Right Sidebar</a>
              <a href="#" className="dropdown-item">Blog Details</a>
            </div>
          </li>

          {/* <li className="nav-item">
            <a href="#" className="nav-link">Contact Us</a>
          </li> */}

          {/* linking the page  */}
          <li className="nav-item">
  <Link to="/contact" className="nav-link">Contact Us</Link>
</li>

        </ul>

        <div className="nav-actions">
          <a href="#" className="action-icon">
            <ShoppingCart size={20} />
          </a>
          {/* <a href="#" className="action-icon">
            <Heart size={20} />
          </a> */}
          <Link to="/wishlist" className="action-icon">
           <Heart size={20} />
          </Link>


          <a href="#" className="action-icon">
            <Search size={20} />
          </a>
          <a href="#" className="action-icon">
            <User size={20} />
          </a>
          <a href="#" className="action-icon">
            <LogIn size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default MainNav;