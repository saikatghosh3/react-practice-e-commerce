import React from "react";
import "../styles/PopularCategory.css";
import { ArrowRight } from "lucide-react";

// Import images properly
import cat1 from "../assets/img/cate/1.png";
import cat2 from "../assets/img/cate/2.png";
import cat3 from "../assets/img/cate/3.png";
import cat4 from "../assets/img/cate/4.png";
import cat5 from "../assets/img/cate/5.png";
import cat6 from "../assets/img/cate/6.png";

const categories = [
  { img: cat1, name: "Fresh Fruit" },
  { img: cat2, name: "Vegetable 2" },
  { img: cat3, name: "Breakfast" },
  { img: cat4, name: "Meet & Fish" },
  { img: cat5, name: "Fresh Fruit" },
  { img: cat6, name: "Beverages" },
];

const PopularCategory = () => {
  return (
    <section className="popular-category">
      <div className="category-header">
        <h2>Popular Category</h2>
       <button className="view-all-btn">
          View All <ArrowRight size={18} />
        </button>
      </div>

      {/* First row */}
      <div className="category-cards">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            <img src={cat.img} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Second row (same 6 cards for demo) */}
      <div className="category-cards">
        {categories.map((cat, index) => (
          <div key={index + 6} className="category-card">
            <img src={cat.img} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularCategory;
