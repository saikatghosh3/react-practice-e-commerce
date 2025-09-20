import { useState, useEffect } from 'react'
import "../styles/practice.css";

// Using placeholder images from Pexels for demonstration
import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";
import product5 from "../assets/img/product/5.png";
import product6 from "../assets/img/product/6.png";
import product7 from "../assets/img/product/7.png";
import product8 from "../assets/img/product/8.png";
import Banner from "../assets/img/banner2.jpg";



const productImages = [
 product1,
  product2,
  product3,
  product4,
  product5,
  product6,
  product7,
  product8
];


function Practice() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [timeLeft, setTimeLeft] = useState({
    days: 1003,
    hours: 19,
    minutes: 5,
    seconds: 1
  })

  const products = [
    {
      id: 1,
      name: "Goodday Fresh Pasteur Milk 2 Liter",
      price: 200,
      originalPrice: 210,
      image: product1,
      rating: 5,
      reviews: 25,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    },
    {
      id: 2,
      name: "Fresh Organic Vegetables Bundle",
      price: 180,
      originalPrice: 200,
      image: product2,
      rating: 5,
      reviews: 32,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    },
    {
      id: 3,
      name: "Premium Fresh Lettuce Pack",
      price: 150,
      originalPrice: 170,
      image: product3,
      rating: 5,
      reviews: 18,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    },
    {
      id: 4,
      name: "Fresh Green Cabbage",
      price: 120,
      originalPrice: 140,
      image: product4,
      rating: 5,
      reviews: 41,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    },
    {
      id: 5,
      name: "Organic Spinach Leaves",
      price: 90,
      originalPrice: 110,
      image: product5,
      rating: 5,
      reviews: 28,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    },
    {
      id: 6,
      name: "Fresh Broccoli Crown",
      price: 160,
      originalPrice: 180,
      image: product6,
      rating: 5,
      reviews: 35,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    },
    {
      id: 7,
      name: "Mixed Salad Greens",
      price: 140,
      originalPrice: 160,
      image: product7,
      rating: 5,
      reviews: 22,
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac dui sed nunc sagittis maximus."
    }
  ]

  const topRatedProducts = [
    {
      id: 1,
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product1,
      rating: 5
    },
    {
      id: 2,
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product2,
      rating: 5
    },
    {
      id: 3,
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product3,
      rating: 5
    },
    {
      id: 4,
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product4,
      rating: 5
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { days, hours, minutes, seconds } = prevTime
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else if (days > 0) {
          days--
          hours = 23
          minutes = 59
          seconds = 59
        }
        
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % products.length)
    setQuantity(1)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length)
    setQuantity(1)
  }

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decreaseQuantity = () => {
    setQuantity(prev => prev > 1 ? prev - 1 : 1)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ))
  }

  const currentProduct = products[currentSlide]

  return (
    <div className="hotdeals-container">
      <div className="hotdeals-main">
        <div className="hotdeals-left">
          <div className="product-image-container">
            <img src={currentProduct.image} alt={currentProduct.name} className="main-product-image" />
          </div>
        </div>

        <div className="hotdeals-center">
          <div className="hotdeals-header">
            <h2>Deals Hot Of The Day</h2>
            <div className="navigation-arrows">
              <button className="nav-arrow" onClick={prevSlide}>
                ←
              </button>
              <button className="nav-arrow" onClick={nextSlide}>
                →
              </button>
            </div>
          </div>
          
          <div className="countdown-timer">
            <div className="timer-box">
              <div className="timer-number">-{timeLeft.days}</div>
              <div className="timer-label">DAYS</div>
            </div>
            <div className="timer-box">
              <div className="timer-number">-{timeLeft.hours}</div>
              <div className="timer-label">HOURS</div>
            </div>
            <div className="timer-box">
              <div className="timer-number">-{timeLeft.minutes}</div>
              <div className="timer-label">MINUTE</div>
            </div>
            <div className="timer-box">
              <div className="timer-number">-{timeLeft.seconds}</div>
              <div className="timer-label">SEC</div>
            </div>
          </div>

          <h3 className="product-name">{currentProduct.name}</h3>

          <div className="product-price">
            <span className="current-price">${currentProduct.price}</span>
            <span className="original-price">${currentProduct.originalPrice}</span>
          </div>

          <div className="product-rating">
            <div className="stars">
              {renderStars(currentProduct.rating)}
            </div>
            <span className="review-count">( {currentProduct.reviews} Reviews )</span>
          </div>

          <p className="product-description">{currentProduct.description}</p>

          <div className="product-actions">
            <div className="quantity-selector">
              <button className="quantity-btn" onClick={decreaseQuantity}>-</button>
              <span className="quantity-number">{quantity}</span>
              <button className="quantity-btn" onClick={increaseQuantity}>+</button>
            </div>
            <button className="add-to-cart-btn">
              🛒 ADD TO CART
            </button>
          </div>
        </div>
      </div>

      <div className="top-rated-products">
        <h3>Top Rated Products</h3>
        <div className="top-rated-list">
          {topRatedProducts.map((product) => (
            <div key={product.id} className="top-rated-item">
              <img src={product.image} alt={product.name} className="top-rated-image" />
              <div className="top-rated-details">
                <h4>{product.name}</h4>
                <div className="top-rated-rating">
                  {renderStars(product.rating)}
                </div>
                <div className="top-rated-price">
                  <span className="top-rated-current-price">${product.price}</span>
                  <span className="top-rated-original-price">${product.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Practice