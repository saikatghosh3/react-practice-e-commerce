

import { useState } from "react"
import "../styles/shop.css";
import { Search } from "lucide-react";



import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";
import product5 from "../assets/img/product/5.png";
import product6 from "../assets/img/product/6.png";
import product7 from "../assets/img/product/7.png";

const Shop = () => {
  const [sortBy, setSortBy] = useState("default")
  const [viewMode, setViewMode] = useState("grid")

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Purnava Omega 3 Enri...",
      price: 200,
      originalPrice: 210,
      image: product1,
      rating: 5,
    },
    {
      id: 2,
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product2,
      rating: 5,
    },
    {
      id: 3,
      name: "Organic Green Leafy",
      price: 200,
      originalPrice: 210,
      image: product2,
      rating: 5,
    },
    {
      id: 4,
      name: "Premium Milk 2L",
      price: 200,
      originalPrice: 210,
      image: product3,
      rating: 5,
    },
    {
      id: 5,
      name: "Fresh Eggs Pack",
      price: 200,
      originalPrice: 210,
      image: product4,
      rating: 5,
    },
    {
      id: 6,
      name: "Organic Fruits Mix",
      price: 200,
      originalPrice: 210,
      image: product5,
      rating: 5,
    },
    {
      id: 7,
      name: "Fresh Vegetables",
      price: 200,
      originalPrice: 210,
      image: product6,
      rating: 5,
    },
    {
      id: 8,
      name: "Dairy Products",
      price: 200,
      originalPrice: 210,
      image: product7,
      rating: 5,
    },
    {
      id: 9,
      name: "Organic Snacks",
      price: 200,
      originalPrice: 210,
      image: product2,
      rating: 5,
    },
    {
      id: 10,
      name: "Fresh Beverages",
      price: 200,
      originalPrice: 210,
      image: product6,
      rating: 5,
    },
    {
      id: 11,
      name: "Breakfast Items",
      price: 200,
      originalPrice: 210,
      image: product7,
      rating: 5,
    },
    {
      id: 12,
      name: "Package Foods",
      price: 200,
      originalPrice: 210,
      image: product6,
      rating: 5,
    },
  ]

  const popularProducts = [
    {
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image:product7,
      rating: 5,
    },
    {
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product3,
      rating: 5,
    },
    {
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product5,
      rating: 5,
    },
    {
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product4,
      rating: 5,
    },
    {
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product1,
      rating: 5,
    },
    {
      name: "Fresh Red Seedless",
      price: 200,
      originalPrice: 210,
      image: product7,
      rating: 5,
    },
  ]

  const categories = [
    ">> Fruits & Vegetable",
    ">> Meet & Fish",
    ">> Beverages",
    ">> Biscuits & Snacks",
    ">> Breakfast",
    ">> Dairy Product",
    ">> Package Foods",
  ]

  const tags = [
    "pasta",
    "organic",
    "grape",
    "egg",
    "rice",
    "Food",
    "fish",
    "coffee",
    "watermelon",
    "vegetable",
    "natural juice",
  ]

  const archives = [">> September 2021", ">> October 2021", " >> August 2021", " >> July 2021", " >> June 2021"]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? "filled" : ""}`}>
        ★
      </span>
    ))
  }

  return (
    <div className="shop-container">
      {/* Header */}
      <div className="shop-header">
        <div className="header-background"></div>
        <div className="header-content">
          <div className="header-left">
            <span>Contact Us</span>
          </div>
          <div className="header-right">
            <span>Home</span>
            <span>Shop</span>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="view-controls">
          <button className={`view-btn ${viewMode === "list" ? "active" : ""}`} onClick={() => setViewMode("list")}>
            ☰
          </button>
          <button className={`view-btn ${viewMode === "grid" ? "active" : ""}`} onClick={() => setViewMode("grid")}>
            ⊞
          </button>
          <span className="results-text">Showing 1–12 of 18 results</span>
        </div>
        <div className="sort-controls">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-dropdown">
            <option value="default">Default sorting</option>
            <option value="new">Sort by new arrivals</option>
            <option value="price-low">Sort by price low to high</option>
            <option value="price-high">Sort by price high to low</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Side - Products Grid */}
        <div className="products-section">
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img src={product.image || "/placeholder.svg"} alt={product.name} className="product-image" />
                  <button className="wishlist-btn">♡</button>
                  <div className="hover-overlay">
                    <button className="add-to-cart-btn">Add to Cart</button>
                    <button className="quick-view-btn">👁</button>
                  </div>
                </div>
                <div className="product-info">
                  <div className="product-rating">{renderStars(product.rating)}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-price">
                    <span className="current-price">${product.price}</span>
                    <span className="original-price">${product.originalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button className="page-btn">&larr;</button>
            <button className="page-btn">1</button>
            <button className="page-btn active">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn">4</button>
            
            <button className="page-btn">&rarr;</button>
          </div>
        </div>

        {/* Right Side - Sidebar */}
        <div className="sidebar">
          {/* Search Bar */}
          <div className="sidebar-card">
            {/* <input type="text" placeholder="Search products..." className="search-input" /> */}

            <div className="search-wrapper">
      <input
        type="text"
        placeholder="Search products..."
        className="search-input"
      />
      <Search className="search-icon" />
    </div>
          </div>

          {/* Categories */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Categories</h3>
            <ul className="categories-list">
              {categories.map((category, index) => (
                <li key={index} className="category-item">
                  {/* <span className="arrow">»</span> */}
                  {category}
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Products */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Popular Products</h3>
            <div className="popular-products">
              {popularProducts.map((product, index) => (
                <div key={index} className="popular-product2">
                  <img src={product.image || "/placeholder.svg"} alt={product.name} className="popular-product-image" />
                  <div className="popular-product-info">
                    <h4 className="popular-product-name">{product.name}</h4>
                    <div className="popular-product-rating">{renderStars(product.rating)}</div>
                    <div className="popular-product-price">
                      <span className="current-price">${product.price}</span>
                      <span className="original-price">${product.originalPrice}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Tags</h3>
            <div className="tags-container">
              {tags.map((tag, index) => (
                <button key={index} className="tag-btn">
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Archives */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Archives</h3>
            <ul className="archives-list">
              {archives.map((archive, index) => (
                <li key={index} className="archive-item">
                  {/* <span className="arrow">»</span> */}
                  {archive}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop
