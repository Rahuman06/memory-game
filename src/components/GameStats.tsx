'use client';

import React from 'react';

interface GameStatsProps {
  moves: number;
  elapsedTime: number;
  onReset: () => void;
}

export const GameStats: React.FC<GameStatsProps> = ({ moves, elapsedTime, onReset }) => {
  // Format seconds to MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-wrap gap-4 items-center justify-between w-full max-w-xl mx-auto px-4 py-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg">
      {/* Timer */}
      <div className="flex items-center gap-2">
        <span className="text-xl md:text-2xl text-pink-100 animate-pulse">⏱️</span>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-pink-200/60 font-semibold">Time Elapsed</span>
          <span className="text-lg md:text-xl font-mono font-bold text-white leading-tight">
            {formatTime(elapsedTime)}
          </span>
        </div>
      </div>

      {/* Moves Counter */}
      <div className="flex items-center gap-2">
        <span className="text-xl md:text-2xl text-blue-100">🧠</span>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-blue-200/60 font-semibold">Pairs Flipped</span>
          <span className="text-lg md:text-xl font-mono font-bold text-white leading-tight">
            {moves} {moves === 1 ? 'move' : 'moves'}
          </span>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 hover:border-white/40 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shadow-black/10"
      >
        <span>🔄</span>
        <span>Restart</span>
      </button>
    </div>
  );
};

export default GameStats;
