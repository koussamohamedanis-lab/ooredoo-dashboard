import React from 'react';
import '../styles/ChartCard.css';

const ChartCard = ({ children, title, icon }) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        {icon && <span className="chart-icon">{icon}</span>}
        <h2 className="chart-title">{title}</h2>
      </div>
      <div className="chart-content">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
