// src/components/ServiceCard.jsx
import React from 'react';
// We will use the CSS from the parent page to keep things simple
import '../Pages/Services/Services.css'; 

const ServiceCard = ({ title, description, icon: Icon, align }) => {
  return (
    // If align is 'right', we add the 'card-right' class to swap positions
    <div className={`service-card ${align === 'right' ? 'card-right' : ''}`}>
      <div className="icon-container">
        {/* Render the icon component passed as a prop */}
        <Icon className="service-icon" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;