import React from 'react';

function Card({ title, description, image, price, location }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-content">
        <h2>{title}</h2>
        <p className="location">{location}</p>
        <p>{description}</p>
        <p className="price">{price} ₾ / ადამიანი</p>
      </div>
    </div>
  );
}

export default Card;