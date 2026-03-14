import React from 'react';
import Card from './components/Card';
import { cardsData } from './data';          // ← იმპორტი
import './App.css';

function App() {
  const openLichess = () => {
    window.open('https://lichess.org', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="app">
      <h1>საქართველოს საუკეთესო ადგილები</h1>

      <div className="hero-button-container">
        <button className="hero-button" onClick={openLichess}>
          გადადი Lichess.org-ზე
        </button>
      </div>

      <div className="cards-container">
        {cardsData.map(card => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
            price={card.price}
            location={card.location}
          />
        ))}
      </div>
    </div>
  );
}

export default App;