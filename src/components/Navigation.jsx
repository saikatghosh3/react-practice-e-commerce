
// corrected one 

import React, { useEffect } from "react";
import TopNav from "./TopNav";
import MainNav from "./MainNav";
import "../styles/navigation.css";

const Navigation = () => {
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5) {
        
        document.body.classList.remove("top");
      } else {
       
        document.body.classList.add("top");
      }
    };

  
    handleScroll();


    window.addEventListener("scroll", handleScroll);


    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="navigation-header">
      <TopNav />
      <MainNav />
    </header>
  );
};

export default Navigation;
