import { useState, useEffect } from 'react';
import Card from './Card';

function GameBoard({
  cards,
  onCardClick,
  disabled,
  difficulty,
  currentTurn,
}) {
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [matchPlayer, setMatchPlayer] = useState(null);

  // Detect new matches
  useEffect(() => {
    const newMatches = cards.filter(c => c.matched && !matchedPairs.includes(c.id));
    if (newMatches.length === 2) {
      setMatchPlayer(currentTurn);
      setMatchedPairs(prev => [...prev, ...newMatches.map(c => c.id)]);
      
      setTimeout(() => {
        setMatchPlayer(null);
      }, 2500);
    }
  }, [cards, currentTurn]);

  const getGridClass = () => {
    switch (difficulty) {
      case "easy": return "grid-easy";
      case "medium": return "grid-medium";
      case "hard": return "grid-hard";
      default: return "grid-easy";
    }
  };

  return (
    <div className={`game-board ${getGridClass()}`}>
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onCardClick={onCardClick}
          disabled={disabled}
          matchPlayer={card.matched ? matchPlayer : null}
        />
      ))}
    </div>
  );
}

export default GameBoard;