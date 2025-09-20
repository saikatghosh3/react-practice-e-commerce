import React, { useRef } from "react";
import { FaHeart, FaEye, FaStar } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

import "../styles/FeaturedProducts.css";

import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";
import product5 from "../assets/img/product/5.png";
import product6 from "../assets/img/product/6.png";

const products = [
  { id: 1, name: "Purnava Omega 3 Enri...", price: 200, oldPrice: 250, image: product1, rating: 4 },
  { id: 2, name: "Vitamin D3 Supplement", price: 150, oldPrice: 190, image: product2, rating: 5 },
  { id: 3, name: "Organic Green Tea", price: 120, oldPrice: 160, image: product3, rating: 3 },
  { id: 4, name: "Herbal Shampoo", price: 180, oldPrice: 210, image: product4, rating: 4 },
  { id: 5, name: "Skin Care Cream", price: 220, oldPrice: 260, image: product5, rating: 5 },
  { id: 6, name: "Multivitamin Capsule", price: 170, oldPrice: 200, image: product6, rating: 4 },
];

const FeaturedProducts = () => {
  const customViewportRef = useRef(null);

  const customScrollByPage = (dir = 1) => {
    const el = customViewportRef.current;
    if (!el) return;
    const amount = el.clientWidth;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="custom-featured-products">
      {/* Header */}
      <div className="custom-featured-header">
        <h2>Featured Products</h2>
        <button className="custom-view-all-btn">
          View All <ArrowRight size={18} />
        </button>
      </div>

      {/* Slider viewport */}
      <div className="custom-products-slider" ref={customViewportRef}>
        {products.map((product) => (
          <div className="custom-product-card" key={product.id}>
            <button className="custom-wishlist-icon" aria-label="Add to wishlist">
              <FaHeart />
            </button>

            <div className="custom-product-img">
              <img src={product.image} alt={product.name} />

              <div className="custom-overlay">
                <button className="custom-eye-icon" aria-label="Quick view">
                  <FaEye />
                </button>

                <button className="custom-cart-btn" aria-label="Add to cart">
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="custom-product-rating">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < product.rating ? "custom-star custom-filled" : "custom-star"} />
              ))}
            </div>

            <h3 className="custom-product-title" title={product.name}>
              {product.name}
            </h3>

            <p className="custom-price">
              ${product.price} <span className="custom-old-price">${product.oldPrice}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button className="custom-arrow custom-left" onClick={() => customScrollByPage(-1)} aria-label="Previous">
        &#8592;
      </button>
      <button className="custom-arrow custom-right" onClick={() => customScrollByPage(1)} aria-label="Next">
        &#8594;
      </button>
    </section>
  );
};

export default FeaturedProducts;
