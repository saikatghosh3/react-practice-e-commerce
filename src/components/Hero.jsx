import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";        // slick base CSS
import "slick-carousel/slick/slick-theme.css";   
import "../styles/Hero.css"


const Hero = () => {
  const slides = [
    {
      id: 1,
      className: "hero1",
      title: "Fresh Food Healthy & Organic Food",
      subtitle: "Sale up to 35% off",
      newSub: "Free shipping on all your order",
    },
    {
      id: 2,
      className: "hero2",
      title: "Fresh Food Healthy & Organic Food",
      subtitle: "Sale up to 35% off",
      newSub: "Free shipping on all your order",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    autoplay: true,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    pauseOnHover: false,
  };

  return (
    <div className="hero">
      <Slider {...settings} className="hero-slider">
        {slides.map((slide) => (
          <div key={slide.id}>
            <div className={`hero-slide ${slide.className}`}>
              <div className="hero-content">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <p className="newSub">{slide.newSub}</p>
                <button className="hero-btn">Shop Now</button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Hero;