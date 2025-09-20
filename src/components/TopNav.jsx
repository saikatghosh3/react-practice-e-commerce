import React, { useState } from 'react';
import { Mail, MapPin, Facebook, Twitter, Instagram, Play, ChevronDown } from 'lucide-react';
import  "../styles/navigation.css";


const TopNav = () => {
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ar', name: 'Arabic' },
    { code: 'fr', name: 'French' },
    { code: 'hi', name: 'Hindi' },
    { code: 'zh', name: 'Chinese' },
    { code: 'bn', name: 'Bengali' }
  ];

  return (
    <div className="top-nav">
      <div className="top-nav-container">
        <div className="top-nav-left">
          <div className="contact-info">
            <Mail size={16} />
            <span>info@example.com</span>
          </div>
          <div className="contact-info">
            <MapPin size={16} />
            <span>California, TX 70240</span>
          </div>
        </div>
        
        <div className="top-nav-right">
          <div className="social-icons">
            <a href="#" className="social-icon">
              <Facebook size={16} />
            </a>
            <a href="#" className="social-icon">
              <Twitter size={16} />
            </a>
            <a href="#" className="social-icon">
              <Instagram size={16} />
            </a>
            <a href="#" className="social-icon">
              <Play size={16} />
            </a>
          </div>
          
          <div 
            className="language-selector"
            onMouseEnter={() => setShowLanguageDropdown(true)}
            onMouseLeave={() => setShowLanguageDropdown(false)}
          >
            <span>English</span>
            <ChevronDown size={14} />
            <div className={`language-dropdown ${showLanguageDropdown ? 'show' : ''}`}>
              {languages.map((lang) => (
                <a key={lang.code} href="#" className="language-option">
                  {lang.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav;