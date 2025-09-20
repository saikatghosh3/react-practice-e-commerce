import React from "react";
import { Star, ArrowRight } from "lucide-react";
import "../styles/deals.css";


import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";
import product5 from "../assets/img/product/5.png";
import product6 from "../assets/img/product/6.png";
import product7 from "../assets/img/product/7.png";
import product8 from "../assets/img/product/8.png";
import Banner from "../assets/img/banner2.jpg"



const DealsSection = () => {
  const products = [
    {
      id: 1,
      title: "Fresh Red Seedless",
      img: product1,
      price: 200,
      oldPrice: 210,
    },
    {
      id: 2,
      title: "Organic Green Grapes",
      img: product2,
      price: 180,
      oldPrice: 190,
    },
    {
      id: 3,
      title: "Natural Mango",
      img: product3,
      price: 250,
      oldPrice: 270,
    },
    {
      id: 4,
      title: "Juicy Oranges",
      img: product4,
      price: 160,
      oldPrice: 170,
    },
  ];

  const renderStars = () =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={14} fill="gold" stroke="gold" />
    ));

  return (
    <section className="deals-section">
      {/* Card 1 */}
      <div className="deal-card">
        <h3>Hot Deals</h3>
        <div className="deal-items">
          {products.map((p) => (
            <div key={p.id} className="deal-item">
              <img src={p.img} alt={p.title} />
              <div className="deal-info">
                <span className="deal-title">{p.title}</span>
                <div className="stars">{renderStars()}</div>
                <div className="price">
                  <span className="new">${p.price}</span>
                  <span className="old">${p.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Card 2 */}
      <div className="deal-card">
        <h3>Top Rated Products</h3>
        <div className="deal-items">
          {products.map((p) => (
            <div key={p.id} className="deal-item">
              <img src={p.img} alt={p.title} />
              <div className="deal-info">
                <span className="deal-title">{p.title}</span>
                <div className="stars">{renderStars()}</div>
                <div className="price">
                  <span className="new">${p.price}</span>
                  <span className="old">${p.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Card 3 */}
      <div className="deal-card">
        <h3>Best Seller</h3>
        <div className="deal-items">
          {products.map((p) => (
            <div key={p.id} className="deal-item">
              <img src={p.img} alt={p.title} />
              <div className="deal-info">
                <span className="deal-title">{p.title}</span>
                <div className="stars">{renderStars()}</div>
                <div className="price">
                  <span className="new">${p.price}</span>
                  <span className="old">${p.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Card 4 (Promo Banner) */}
      <div
        className="promo-card"
         style={{ backgroundImage: `url(${Banner})` }}
      >
        <div className="promo-content">
          <h4>85% FAT FREE</h4>
          <h2>Low-Fat Meat</h2>
          <p>Started at $79.99</p>
          <button className="shop-btn">
            Shop Now <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DealsSection;
