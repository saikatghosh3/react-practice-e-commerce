import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/shoppingcart.css";

import product1 from "../assets/img/product/1.png";
import product2 from "../assets/img/product/2.png";
import product3 from "../assets/img/product/3.png";

const ShoppingCart = () => {
  // Dummy product data
  const [cart, setCart] = useState([
    { id: 1, name: "Product Name", price: 260, qty: 1, image: product1 },
    { id: 2, name: "Product Name", price: 260, qty: 1, image: product2 },
    { id: 3, name: "Product Name", price: 260, qty: 1, image: product3 },
  ]);

  // Increment qty
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Decrement qty
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );
  };

  // Remove product
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Totals
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const taxes = subtotal * 0.1; // 10% example
  const grandTotal = subtotal + taxes;

  return (
    <div className="shopping-cart">
      {/* Banner */}
      <div className="cart-banner">
        <div className="cart-banner-left">Shopping Cart</div>
        <div className="cart-banner-right">
          <Link to="/">Home</Link> . Shopping Cart
        </div>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>IMAGE</th>
            <th>PRODUCT NAME</th>
            <th>UNTIL PRICE</th>
            <th>QTY</th>
            <th>SUBTOTAL</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>
                <img src={item.image} alt="product" />
              </td>
              <td>{item.name}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <input type="text" value={item.qty} readOnly />
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </td>
              <td>${(item.price * item.qty).toFixed(2)}</td>
              <td>
                <button className="remove" onClick={() => removeItem(item.id)}>
                  ✖
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Buttons */}
      <div className="cart-buttons">
        <button className="continue">CONTINUE SHOPPING</button>
        <button className="update">UPDATE CART</button>
      </div>

      {/* Coupon + Order total */}
      <div className="cart-bottom">
        <div className="coupon-box">
          <h4>Use Coupon Code</h4>
          <p>Have a Coupon Code?</p>
          <div className="input-box">
          <input type="text" placeholder="xxxx"  />
          <button className="apply">APPLY</button>
          </div>
        </div>

        <div className="order-summary">
          <h4>Order Total</h4>
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Taxes: ${taxes.toFixed(2)}</p>
          <p>Grand Total: ${grandTotal.toFixed(2)}</p>
          <button className="checkout">PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
