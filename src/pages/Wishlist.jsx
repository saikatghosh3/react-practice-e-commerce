import React from "react";
import "../styles/wishlist.css";
import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";
import product4 from "../assets/img/product/4.png";

const Wishlist = () => {
  const products = [
    {
      id: 1,
      name: "Product Name",
      price: 260.0,
      stock: "In Stock",
      image:
        product1, // Avocado
    },
    {
      id: 2,
      name: "Product Name",
      price: 260.0,
      stock: "In Stock",
      image:
        product2, 
    },
  ];

  return (
    <div className="wishlist-page">
      {/* Header Section */}
      <div className="wishlist-header">
        <div className="wishlist-header-left">Wishlist</div>
        <div className="wishlist-header-right">
          Home <span className="breadcrumb-divider">›</span> Wishlist
        </div>
      </div>

      {/* Wishlist Table */}
      <div className="wishlist-container">
        <table className="wishlist-table">
          <thead>
            <tr>
              <th>IMAGE</th>
              <th>PRODUCT NAME</th>
              <th>PRICE</th>
              <th>STOCK STATUS</th>
              <th>ADD TO CART</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td>
                  <img src={item.image} alt={item.name} className="product-img" />
                </td>
                <td>
                  <span className="product-name">{item.name}</span>
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td>{item.stock}</td>
                <td>
                  <button className="add-cart-btn">ADD TO CART</button>
                </td>
                <td>
                  <span className="remove-icon">&times;</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Wishlist;
