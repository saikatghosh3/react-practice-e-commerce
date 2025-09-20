

// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Home page এর জন্য components
import TopNav from './components/TopNav';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import PopularCategory from './components/PopularCategory';
import PopularProducts from './components/PopularProducts';
import Hotdeals from './components/Hotdeals';
import Banner from './components/Banner';
import DealsSection from './components/DealsSection';
import FeaturedProducts from './components/FeaturedProducts';
import BlogSection from './components/BlogSection';
import Newsletter from './components/Newsletter';


import ContactUs from "./pages/ContactUs";
import Shop from "./pages/Shop";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
// import { Check } from "lucide-react";
import Faq from "./pages/Faq";
import Shoppingcart from "./pages/Shoppingcart";


function App() {
  return (
    <Router>
      <Navigation />
      <ScrollToTop />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
             
              <Hero />
               
              <FeaturesSection />
              <PopularCategory />
              <PopularProducts />
               <Hotdeals />
             
              <Banner />
             
              <DealsSection />
              <FeaturedProducts />
              <BlogSection />
              <Newsletter />
            </>
          }
        />

        {/* Contact Page */}
        <Route
          path="/contact"
          element={
            <div >
              <ContactUs/>
            </div>
          }
        />

  <Route 
  path="/shop" 
  element = {
    <div > 
      <Shop/>
      </div>
  }
  />
  <Route 
  path="/wishlist" 
  element = {
    <div > 
      <Wishlist/>
      </div>
  }
  />
  <Route 
  path="/checkout" 
  element = {
    <div > 
      <Checkout/>
      </div>
  }
  />
  <Route 
  path="/faq" 
  element = {
    <div > 
      <Faq/>
      </div>
  }
  />
  <Route 
  path="/shoppingcart" 
  element = {
    <div > 
      <Shoppingcart/>
      </div>
  }
  />

       
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
