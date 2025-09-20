import React from "react";
import "../styles/Footer.css";
import logo from "../assets/img/payment.png"; // replace with your logo path

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Address */}
        {/* <div className="footer-col">
          <h4>Our Address</h4>
          <p>PO Box 16122 Collins Street West Victoria 8007 Australia</p>
          <p>+61 3 8376 6284</p>
          <p>info123@gmail.com</p>
        </div> */}

<div className="footer-col">
  <h4>Our Address</h4>
  <p><i className="fa-solid fa-map-marker-alt"></i> PO Box 16122 Collins Street West Victoria 8007 Australia</p>
  <p><i className="fa-solid fa-phone"></i> +61 3 8376 6284</p>
  <p><i className="fa-solid fa-envelope"></i> info123@gmail.com</p>

  {/* Add social icons below */}
  <div className="footer-socials">
    <a href="#"><i className="fa-brands fa-facebook"></i></a>
    <a href="#"><i className="fa-brands fa-twitter"></i></a>
    <a href="#"><i className="fa-brands fa-instagram"></i></a>
    <a href="#"><i className="fa-brands fa-linkedin"></i></a>
  </div>
</div>



        {/* Information */}
        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
            <li>Frequently Questions</li>
            <li>Customer Service</li>
          </ul>
        </div>

        {/* My Account */}
        <div className="footer-col">
          <h4>My Account</h4>
          <ul>
            <li>My Account</li>
            <li>Login Page</li>
            <li>Shopping Cart</li>
            <li>Register Account</li>
            <li>Logout</li>
          </ul>
        </div>

        {/* Need Help */}
        <div className="footer-col">
          <h4>Need Help?</h4>
          <ul>
            <li>Help Center</li>
            <li>Fodo Market Terms</li>
            <li>Author Terms</li>
            <li>Fodo Licenses</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li>Fruits & Vegetables</li>
            <li>Dairy Products</li>
            <li>Package Foods</li>
            <li>Beverage</li>
            <li>Health & Wellness</li>
          </ul>
        </div>
      </div>

     {/* footer middle  */}

     <div className="footer-middle">
  <p>
    <strong className="hilight">Food & Vegetable:</strong>{" "}
    <span className="item">Carrots</span> | <span className="item">Broccoli</span> | <span className="item">Potato</span> | <span className="item">Cauliflower</span> | <span className="item">Eggplant</span> | <span className="item">Potato</span> | <span className="item">Chives</span> | <span className="item">Cauliflower</span> | <span className="item">View all</span>
  </p>
  <p>
    <strong className="hilight">Health & Beauty:</strong>{" "}
    <span className="item">Skin Care</span> | <span className="item">Body Shower</span> | <span className="item">Makeup</span> | <span className="item">Hair Care</span> | <span className="item">Lipstick</span> | <span className="item">Perfume</span> | <span className="item">View all</span>
  </p>
</div>



      <hr />

      {/* Bottom Section */}
      <div className="footer-bottom">
        <img src={logo} alt="Logo" />
        <p>Copyright © 2021 Fodo Theme by CodexUnicTheme</p>
      </div>
    </footer>
  );
};

export default Footer;
