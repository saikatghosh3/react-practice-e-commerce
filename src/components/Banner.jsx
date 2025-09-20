import React from "react";
import "../styles/banner.css";
import { ArrowRight } from "lucide-react";

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner-content">
        <h2 className="banner-title">Summer Sale</h2>
        <h1 className="banner-discount">39% OFF</h1>
        <p className="banner-subtitle">
          Free on all your order, Free Shipping and 30 days money back guarantee
        </p>
        <button className="banner-btn"> Shop now
          <ArrowRight size={20} className="banner-arrow" />
          {/* Shop Now <span className="arrow">→</span> */}
        </button>
      </div>
    </section>
  );
};

export default Banner;
