import React from 'react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="branding">
          <h1 className="title">Telecom Enterprise Analytics</h1>
          <p className="subtitle">Real-time market intelligence & performance metrics</p>
        </div>
        
        <div className="companies-grid">
          <div className="company-card ooredoo">
            <div className="company-logo">
              <span className="logo-text">Ooredoo</span>
            </div>
            <p className="company-name">Ooredoo Algeria</p>
          </div>
          
          <div className="company-card moblis">
            <div className="company-logo">
              <span className="logo-text">Moblis</span>
            </div>
            <p className="company-name">Moblis</p>
          </div>
          
          <div className="company-card djezzy">
            <div className="company-logo">
              <span className="logo-text">Djezzy</span>
            </div>
            <p className="company-name">Djezzy</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
