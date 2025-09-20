import React from "react";
import "../styles/PopularProducts.css";
import { FaHeart, FaEye, FaStar } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";
import product5 from "../assets/img/product/5.png";
import product6 from "../assets/img/product/6.png";
import product7 from "../assets/img/product/7.png";
import product8 from "../assets/img/product/8.png";

const products = [
  { img: product1, title: "Purnava Omega 3 Enri...", price: 200, oldPrice: 250, rating: 4 },
  { img: product2, title: "Purnava Omega 3 Enri...", price: 180, oldPrice: 220, rating: 5 },
  { img: product3, title: "Purnava Omega 3 Enri...", price: 150, oldPrice: 200, rating: 3 },
  { img: product4, title: "Purnava Omega 3 Enri...", price: 210, oldPrice: 260, rating: 4 },
  { img: product5, title: "Purnava Omega 3 Enri...", price: 190, oldPrice: 230, rating: 5 },
  { img: product6, title: "Purnava Omega 3 Enri...", price: 160, oldPrice: 210, rating: 4 },
  { img: product7, title: "Purnava Omega 3 Enri...", price: 170, oldPrice: 220, rating: 4 },
  { img: product8, title: "Purnava Omega 3 Enri...", price: 200, oldPrice: 250, rating: 5 },
];

const PopularProducts = () => {
  return (
    <section className="pp-section">
      <div className="pp-header">
        <h2 className="pp-title">Popular Products</h2>
        <button className="pp-view-btn">
          View All <ArrowRight size={18} />
        </button>
      </div>

      <div className="pp-grid">
        {products.map((prod, index) => (
          <div key={index} className="pp-card">
            <div className="pp-img-box">
              <img src={prod.img} alt={prod.title} />
              <button className="pp-cart-btn">Add to Cart</button>
              <div className="pp-eye">
                <FaEye />
              </div>
              <div className="pp-wishlist">
                <FaHeart />
              </div>
            </div>
            <div className="pp-rating">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar
                  key={i}
                  color={i < prod.rating ? "#ffc107" : "#ccc"}
                  size={14}
                />
              ))}
            </div>
            <p className="pp-prod-title">{prod.title}</p>
            <p className="pp-price">
              ${prod.price} <span className="pp-old-price">${prod.oldPrice}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;
