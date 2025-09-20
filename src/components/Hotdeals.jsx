import { useState, useEffect } from "react"
import "../styles/hotdeals.css";

import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";
import product5 from "../assets/img/product/5.png";
import product6 from "../assets/img/product/6.png";
import product7 from "../assets/img/product/7.png";

const Hotdeals = () => {
  const [hdQuantity, setHdQuantity] = useState(1)
  const [hdCurrentIndex, setHdCurrentIndex] = useState(0)

  const hdProducts = [
    {
      id: 1,
      name: "Goodday Fresh Pasteur Milk 2 Liter",
      price: 200,
      originalPrice: 210,
      image: product1,
      reviews: 25,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus.",
    },
    {
      id: 2,
      name: "Fresh Organic Leafy Greens",
      price: 180,
      originalPrice: 200,
      image: product2,
      reviews: 18,
      description:
        "Premium organic leafy greens, freshly harvested and packed with nutrients for your healthy lifestyle.",
    },
    {
      id: 3,
      name: "Fresh Red Seedless Grapes",
      price: 150,
      originalPrice: 170,
      image: product3,
      reviews: 32,
      description: "Sweet and juicy red seedless grapes, perfect for snacking or adding to your favorite recipes.",
    },
    {
      id: 4,
      name: "Premium Kitchen Blender",
      price: 250,
      originalPrice: 280,
      image: product4,
      reviews: 45,
      description: "High-performance kitchen blender with multiple speed settings for all your blending needs.",
    },
  ]

  const hdCurrentProduct = hdProducts[hdCurrentIndex]

  useEffect(() => {
    const interval = setInterval(() => {
      setHdCurrentIndex((prev) => (prev + 1) % hdProducts.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [hdProducts.length])

  const handleHdPrev = () => {
    setHdCurrentIndex((prev) => (prev === 0 ? hdProducts.length - 1 : prev - 1))
  }

  const handleHdNext = () => {
    setHdCurrentIndex((prev) => (prev + 1) % hdProducts.length)
  }

  const handleHdQuantityChange = (change) => {
    setHdQuantity((prev) => Math.max(1, prev + change))
  }

  return (
    <div className="hd-container">
      {/* Left Section */}
      <div className="hd-deals-section">
        <div className="hd-deals-header">
          <h2 className="hd-deals-title">Deals Hot Of The Day</h2>
          <div className="hd-nav-arrows">
            <button className="hd-nav-btn" onClick={handleHdPrev}>
              ←
            </button>
            <button className="hd-nav-btn" onClick={handleHdNext}>
              →
            </button>
          </div>
        </div>

        <div className="hd-deal-content">
          <div className="hd-product-image">
            <img
              src={hdCurrentProduct.image || "nothing"}
              alt={hdCurrentProduct.name}
              onError={(e) => {
                console.log("[HD] Image failed to load:", hdCurrentProduct.image)
                e.target.src = "/modern-tech-product.png"
              }}
              onLoad={() => console.log("[HD] Image loaded successfully:", hdCurrentProduct.image)}
            />
          </div>

          <div className="hd-product-details">
            <div className="hd-countdown">
              <div className="hd-timer-block">
                <span className="hd-timer-number">-1003</span>
                <span className="hd-timer-label">DAYS</span>
              </div>
              <div className="hd-timer-block">
                <span className="hd-timer-number">-19</span>
                <span className="hd-timer-label">HOURS</span>
              </div>
              <div className="hd-timer-block">
                <span className="hd-timer-number">-5</span>
                <span className="hd-timer-label">MINUTE</span>
              </div>
              <div className="hd-timer-block">
                <span className="hd-timer-number">-1</span>
                <span className="hd-timer-label">SEC</span>
              </div>
            </div>

            <h3 className="hd-product-title">{hdCurrentProduct.name}</h3>

            <div className="hd-price-section">
              <span className="hd-price-current">${hdCurrentProduct.price}</span>
              <span className="hd-price-original">${hdCurrentProduct.originalPrice}</span>
            </div>

            <div className="hd-rating">
              <div className="hd-stars">
                <span className="hd-star">★</span>
                <span className="hd-star">★</span>
                <span className="hd-star">★</span>
                <span className="hd-star">★</span>
                <span className="hd-star">★</span>
              </div>
              <span className="hd-reviews">( {hdCurrentProduct.reviews} Reviews )</span>
            </div>

            <p className="hd-description">{hdCurrentProduct.description}</p>

            <div className="hd-purchase">
              <div className="hd-quantity">
                <button className="hd-qty-btn minus" onClick={() => handleHdQuantityChange(-1)}>
                  -
                </button>
                <span className="hd-qty-display">{hdQuantity}</span>
                <button className="hd-qty-btn plus" onClick={() => handleHdQuantityChange(1)}>
                  +
                </button>
              </div>
              <button className="hd-cart-btn">🛒 ADD TO CART</button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="hd-top-rated">
        <h3 className="hd-top-rated-title">Top Rated Products</h3>
        <div className="hd-products-list">
          {hdProducts.map((product) => (
            <div key={product.id} className="hd-product-item">
              <div className="hd-product-item-image">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = "/diverse-products-still-life.png"
                  }}
                />
              </div>
              <div className="hd-product-item-details">
                <h4 className="hd-product-item-name">{product.name}</h4>
                <div className="hd-product-item-rating">
                  <span className="hd-star">★</span>
                  <span className="hd-star">★</span>
                  <span className="hd-star">★</span>
                  <span className="hd-star">★</span>
                  <span className="hd-star">★</span>
                </div>
                <div className="hd-product-item-price">
                  <span className="hd-price-current">${product.price}</span>
                  <span className="hd-price-original">${product.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hotdeals
