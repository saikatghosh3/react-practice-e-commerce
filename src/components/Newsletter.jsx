import React from "react";
import "../styles/newsletter.css";
import { Mail } from "lucide-react";
import MailImg from "../assets/img/subscribe.png"; 

const Newsletter = () => {
  const handleSubmit = (e) => e.preventDefault();

  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <div className="newsletter-left">
 <h2 className="newsletter-title">
      <img src={MailImg} alt="Mail Icon" className="mail-icon" />
      Newsletter
    </h2>
          <p className="newsletter-desc">
            Subsribe here for get every single updates
          </p>
        </div>

        <form className="newsletter-right" onSubmit={handleSubmit}>
          <div className="input-wrap">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your Email address"
              aria-label="Email address"
              required
            />
            <button type="submit" className="subscribe-btn">
              Subscribe Now
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
