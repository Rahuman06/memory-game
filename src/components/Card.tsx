'use client';

import React from 'react';

interface CardProps {
  emoji: string;
  isFlipped: boolean;
  isSolved: boolean;
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({ emoji, isFlipped, isSolved, onClick }) => {
  // Determine card state classes
  const isShown = isFlipped || isSolved;

  return (
    <div 
      className="w-full aspect-square perspective-1000 cursor-pointer touch-manipulation group"
      onClick={onClick}
    >
      <div 
        className={`w-full h-full duration-600 preserve-3d relative transition-transform ${
          isShown ? 'rotate-y-180' : ''
        }`}
      >
        {/* CARD FRONT (Face down - shown when not flipped/solved) */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl backface-hidden 
            bg-white/10 border border-white/25 backdrop-blur-md 
            shadow-[0_8px_32px_0_rgba(255,255,255,0.03)] 
            flex items-center justify-center 
            transition-all duration-300 
            group-hover:bg-white/20 group-hover:border-white/40 group-hover:scale-102
            active:scale-98
            shadow-inner-[inset_0_1px_1px_rgba(255,255,255,0.2)]`}
        >
          {/* Question mark or grid pattern representation */}
          <div className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-indigo-200 to-pink-200 bg-clip-text text-transparent opacity-80 select-none animate-pulse">
            ❓
          </div>
        </div>

        {/* CARD BACK (Face up - shown when flipped/solved) */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl backface-hidden rotate-y-180
            flex items-center justify-center text-4xl md:text-5xl select-none transition-all duration-300
            ${isSolved 
              ? 'bg-emerald-400/20 border-2 border-emerald-400/50 shadow-[0_0_20px_rgba(52,211,153,0.2)]' 
              : 'bg-white/15 border border-white/35 backdrop-blur-lg shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]'
            }`}
        >
          <span className={`transition-transform duration-500 ${isSolved ? 'animate-bounce scale-110' : ''}`}>
            {emoji}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
