'use client';

import React, { useEffect, useState } from 'react';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  elapsedTime: number;
  onRestart: () => void;
}

export const WinModal: React.FC<WinModalProps> = ({ isOpen, moves, elapsedTime, onRestart }) => {
  const [quirkyHeading, setQuirkyHeading] = useState('');
  const [quirkyMessage, setQuirkyMessage] = useState('');

  // Format seconds to MM:SS or a text description
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs} seconds`;
    return `${mins}m ${secs}s`;
  };

  useEffect(() => {
    if (isOpen) {
      // Pick a random funny headline and joke about their performance
      const headlines = [
        "Victory Royale! (Wait, wrong game) 🏆",
        "Stop the Presses! You Did It! 📰",
        "Absolute Brain Genius Alert! 🧠✨",
        "Look Who Remembered Things! 🤔🎉",
        "You Defeated the Grid! 👾",
        "Wow, You Actually Finished! 🐢"
      ];

      // Formulate a message based on their moves count
      let customComment = "";
      if (moves <= 10) {
        customComment = "Only 10 moves or less? Are you psychic, or did you write the emojis on your screen? We are watching you. 👀";
      } else if (moves <= 20) {
        customComment = "Pretty solid! Your brain cells are actually talking to each other today. Great job! ⚡";
      } else if (moves <= 40) {
        customComment = "You made it in under 40 moves. Your memory is officially slightly better than a goldfish. 🐠";
      } else {
        customComment = `Whoa, ${moves} moves? Did you start clicking with your eyes closed, or did you forget what you were doing? (It's okay, we still love you). ❤️`;
      }

      // Add a comment on time
      let timeComment = "";
      if (elapsedTime <= 20) {
        timeComment = " That was fast. Did you speedrun this? 🏃‍♂️";
      } else if (elapsedTime >= 120) {
        timeComment = " We were about to call search and rescue, but you finished! ⛺";
      }

      setQuirkyHeading(headlines[Math.floor(Math.random() * headlines.length)]);
      setQuirkyMessage(`${customComment}${timeComment}`);
    }
  }, [isOpen, moves, elapsedTime]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md p-6 rounded-3xl bg-gradient-to-br from-white/15 to-white/5 border border-white/30 backdrop-blur-xl shadow-2xl shadow-purple-500/20 text-white text-center flex flex-col items-center gap-5 transform scale-100 transition-all duration-300 animate-scale-up">
        {/* Confetti / Trophy Emoji */}
        <span className="text-6xl md:text-7xl animate-bounce">🎉</span>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent px-2 leading-tight">
          {quirkyHeading}
        </h2>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 w-full py-2">
          <div className="flex flex-col p-3 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-xs text-purple-200/60 uppercase font-semibold">Final Time</span>
            <span className="text-xl font-mono font-bold mt-1 text-white">{formatTime(elapsedTime)}</span>
          </div>
          <div className="flex flex-col p-3 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-xs text-pink-200/60 uppercase font-semibold">Total Flips</span>
            <span className="text-xl font-mono font-bold mt-1 text-white">{moves} moves</span>
          </div>
        </div>

        {/* Humorous Comment */}
        <p className="text-sm md:text-base text-purple-100/80 leading-relaxed px-1">
          {quirkyMessage}
        </p>

        {/* Play Again Button */}
        <button
          onClick={onRestart}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 border border-white/20 hover:border-white/30 text-white font-extrabold transition-all duration-200 hover:scale-[1.03] active:scale-97 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
        >
          🎮 Play Again (Shuffling...)
        </button>
      </div>
    </div>
  );
};

export default WinModal;
