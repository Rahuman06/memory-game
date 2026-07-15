'use client';

import React from 'react';
import { DifficultyType } from '../hooks/useMemoryGame';
import { ThemeType } from '../utils/emojiSets';

interface DifficultySelectProps {
  currentDifficulty: DifficultyType;
  currentTheme: ThemeType;
  onDifficultyChange: (diff: DifficultyType) => void;
  onThemeChange: (theme: ThemeType) => void;
}

export const DifficultySelect: React.FC<DifficultySelectProps> = ({
  currentDifficulty,
  currentTheme,
  onDifficultyChange,
  onThemeChange,
}) => {
  const difficulties: { value: DifficultyType; label: string; desc: string }[] = [
    { value: 'easy', label: 'Easy 🐣', desc: '4x4 Grid' },
    { value: 'medium', label: 'Medium 🦁', desc: '6x6 Grid' },
    { value: 'hard', label: 'Hard 🐉', desc: '6x8 Grid' },
  ];

  const themes: { value: ThemeType; label: string }[] = [
    { value: 'quirky', label: 'Quirky 🤪' },
    { value: 'animals', label: 'Animals 🦄' },
    { value: 'food', label: 'Food 🥑' },
    { value: 'space', label: 'Space 🛸' },
  ];

  return (
    <div className="flex flex-col gap-4 w-full max-w-xl mx-auto p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-md text-white">
      {/* Difficulty Section */}
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-pink-200/60 font-semibold">Select Difficulty</span>
        <div className="grid grid-cols-3 gap-2">
          {difficulties.map((diff) => {
            const isActive = currentDifficulty === diff.value;
            return (
              <button
                key={diff.value}
                onClick={() => onDifficultyChange(diff.value)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all duration-200 hover:scale-103 active:scale-97 ${
                  isActive
                    ? 'bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.3)] text-white font-bold'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/70'
                }`}
              >
                <span className="text-sm font-semibold">{diff.label}</span>
                <span className="text-[10px] opacity-60 mt-0.5">{diff.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Theme Section */}
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-blue-200/60 font-semibold">Choose Theme</span>
        <div className="grid grid-cols-4 gap-2">
          {themes.map((themeOption) => {
            const isActive = currentTheme === themeOption.value;
            return (
              <button
                key={themeOption.value}
                onClick={() => onThemeChange(themeOption.value)}
                className={`py-2 px-1 rounded-xl text-center border text-xs font-semibold transition-all duration-200 hover:scale-103 active:scale-97 ${
                  isActive
                    ? 'bg-gradient-to-br from-blue-500/30 to-indigo-500/30 border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.3)] text-white font-bold'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/70'
                }`}
              >
                {themeOption.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DifficultySelect;
