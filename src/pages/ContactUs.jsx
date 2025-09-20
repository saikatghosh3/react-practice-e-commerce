import React from "react";
import "../styles/ContactUs.css";
import { User, Mail, Phone, Book, Home } from "lucide-react";

const ContactUs = () => {
  return (
    <div className="contact-page">
      {/* Top Section */}
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>
          Home . <span>Contact Us</span>
        </p>
      </div>

      <div className="contact-container">
        {/* Left Form */}
        <div className="contact-form">
          <h3>Get In Touch</h3>
          <div className="row">
            <div className="input-box">
              <input type="text" placeholder="Your Name" />
              <User className="icon" size={18} />
            </div>
            <div className="input-box">
              <input type="email" placeholder="Your Email" />
              <Mail className="icon" size={18} />
            </div>
          </div>

          <div className="row">
            <div className="input-box">
              <input type="text" placeholder="Your Phone" />
              <Phone className="icon" size={18} />
            </div>
            <div className="input-box">
              <input type="text" placeholder="Your Subjects" />
              <Book className="icon" size={18} />
            </div>
          </div>

          <div className="textarea-box">
            <textarea placeholder="Write Message"></textarea>
          </div>

          <button className="send-btn">SEND MESSAGE</button>
        </div>

        {/* Right Card */}
        <div className="contact-card">
          <div className="overlay1"></div>
          <div className="card-content">
            <h3>Don't Hesitate To Contact Us</h3>
            <p>
              <Home className="card-icon" size={16} /> <strong>Locations</strong>
              <br />
              2512, New Market, Eliza Road, Sincher 80 CA, Canada, USA
            </p>

            <p>
              <Mail className="card-icon" size={16} /> <strong>Drop A Mail</strong>
              <br />
              support@example.com <br /> example@gmail.com
            </p>

            <p>
              <Phone className="card-icon" size={16} /> <strong>Call Us</strong>
              <br />
              (41) 123 521 458 <br /> +91 235 548 7548
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

