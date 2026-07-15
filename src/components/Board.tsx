'use client';

import React from 'react';
import Card from './Card';
import { CardItem, DifficultyType } from '../hooks/useMemoryGame';

interface BoardProps {
  cards: CardItem[];
  difficulty: DifficultyType;
  flipCard: (index: number) => void;
}

export const Board: React.FC<BoardProps> = ({ cards, difficulty, flipCard }) => {
  // Determine grid column counts based on difficulty
  const getGridColsClass = () => {
    switch (difficulty) {
      case 'easy':
        return 'grid-cols-4 max-w-md';
      case 'medium':
        return 'grid-cols-6 max-w-xl';
      case 'hard':
        return 'grid-cols-6 md:grid-cols-8 max-w-3xl';
      default:
        return 'grid-cols-4 max-w-md';
    }
  };

  return (
    <div className="w-full flex justify-center py-4 px-2">
      <div className={`grid gap-2 md:gap-3 w-full justify-center ${getGridColsClass()}`}>
        {cards.map((card, index) => (
          <Card
            key={card.id}
            emoji={card.emoji}
            isFlipped={card.isFlipped}
            isSolved={card.isSolved}
            onClick={() => flipCard(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Board;
