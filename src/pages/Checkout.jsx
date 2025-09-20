import React from "react";
import "../styles/checkout.css";

const Checkout = () => {
  return (
    <div className="checkout-page">
      {/* Header Banner */}
      <div className="checkout-header">
        <div className="checkout-header-left">Checkout</div>
        <div className="checkout-header-right">
          Home <span className="breadcrumb-divider">›</span> Checkout
        </div>
      </div>

      {/* Main Content */}
      <div className="checkout-container">
        {/* Left Form Section */}
        <div className="checkout-left">
          <h2>Billing Details</h2>
          <hr />

          <div className="form-row">
            <div className="form-group half">
              <label>First Name *</label>
              <input type="text" />
            </div>
            <div className="form-group half">
              <label>Last Name *</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-group">
            <label>Company Name (optional)</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input type="email" />
          </div>

          <div className="form-group">
            <label>Phone *</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Country *</label>
            <select>
              <option>United Kingdom</option>
              <option>China</option>
              <option>United Arab Emirates</option>
              <option>Germany</option>
              <option>France</option>
              <option>Japan</option>
              <option>Bangladesh</option>
              <option>India</option>
              <option>London</option>
              <option>Afghanistan</option>
            </select>
          </div>

          <div className="form-group">
            <label>Zip *</label>
            <input type="text" />
          </div>

          <div className="form-group checkbox">
            <input type="checkbox" id="differentAddress" />
            <label htmlFor="differentAddress">
              Ship to a different address?
            </label>
          </div>

          <div className="form-group">
            <label>Order Notes (optional)</label>
            <textarea rows="4"></textarea>
          </div>
        </div>

        {/* Right Sidebar Section */}
        <div className="checkout-right">
          {/* Card 1: Summary */}
          <div className="checkout-card">
            <h3>Checkout Summary</h3>
            <hr />
            <div className="summary-item">
              <span>Subtotal</span>
              <span>$530.00</span>
            </div>
            <div className="summary-item">
              <span>Shipping</span>
              <span>$530.00</span>
            </div>
            <div className="summary-item">
              <span>Coupon</span>
              <span>$0.00</span>
            </div>
            <div className="summary-item">
              <span>Total</span>
              <span>$530.00</span>
            </div>
            <div className="summary-item payable">
              <span>Payable Total</span>
              <span>$530.00</span>
            </div>
          </div>

          {/* Card 2: Payment */}
          <div className="checkout-card">
            <h3>Payment Method</h3>
            <div className="payment-option">
              <input type="checkbox" name="payment" id="bank" />
              <label htmlFor="bank">Direct bank transfer</label>
            </div>
            <div className="payment-option">
              <input type="checkbox" name="payment" id="cod" />
              <label htmlFor="cod">Cash on delivery</label>
            </div>
            <div className="payment-option">
              <input type="checkbox" name="payment" id="check" />
              <label htmlFor="check">Check payments</label>
            </div>
            <div className="payment-option">
              <input type="checkbox" name="payment" id="paypal" />
              <label htmlFor="paypal">PayPal</label>
            </div>

            <button className="place-order-btn">Place Order</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
