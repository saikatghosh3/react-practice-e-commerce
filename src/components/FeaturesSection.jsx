// FeaturesSection.jsx
import React from "react";
import "../styles/FeaturesSection.css";
const featuresData = [
  { icon: "fa-car", title: "Free Shipping", desc: "Free UK shipping when you spend £30." },
  { icon: "fa-leaf", title: "Get Fresh Products", desc: "Find a range of best online organic food." },
  { icon: "fa-dollar-sign", title: "Moneyback Offer", desc: "Free UK shipping when you spend £30." },
  { icon: "fa-lock", title: "Safe Payment", desc: "We are using secure payment methods." },
];

const FeaturesSection = () => {
  return (
    <section className="features-section">
      {featuresData.map((feature, index) => (
        <div key={index} className="feature-item">
          <i className={`fa-solid ${feature.icon}`}></i>
          <div className="feature-text">
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default FeaturesSection;