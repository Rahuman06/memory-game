'use client';

import React from 'react';
import { useMemoryGame } from '../hooks/useMemoryGame';
import Board from '../components/Board';
import GameStats from '../components/GameStats';
import DifficultySelect from '../components/DifficultySelect';
import WinModal from '../components/WinModal';

export default function Home() {
  const {
    cards,
    difficulty,
    theme,
    moves,
    elapsedTime,
    isWon,
    flipCard,
    resetGame,
    changeDifficulty,
    changeTheme,
  } = useMemoryGame();

  return (
    <main className="flex-1 w-full min-h-screen flex flex-col justify-start items-center p-4 md:p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white selection:bg-purple-500/30 overflow-x-hidden relative">
      {/* Dynamic light effects in background */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full bg-purple-500/10 blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full bg-pink-500/10 blur-3xl -z-10 animate-pulse duration-5000"></div>

      <div className="w-full max-w-4xl flex flex-col gap-6 md:gap-8 items-center py-6">
        {/* Title / Hero section */}
        <div className="text-center flex flex-col items-center gap-2">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-sm select-none">
            MIND MATCHER 🧠
          </h1>
          <p className="text-xs md:text-sm text-purple-200/70 max-w-md font-medium tracking-wide">
            Flip. Match. Repeat. Try not to embarrass yourself with too many flips.
          </p>
        </div>

        {/* Stats Indicator */}
        <GameStats
          moves={moves}
          elapsedTime={elapsedTime}
          onReset={resetGame}
        />

        {/* Settings panel */}
        <DifficultySelect
          currentDifficulty={difficulty}
          currentTheme={theme}
          onDifficultyChange={changeDifficulty}
          onThemeChange={changeTheme}
        />

        {/* The Game Board */}
        <div className="w-full">
          <Board
            cards={cards}
            difficulty={difficulty}
            flipCard={flipCard}
          />
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-white/30 mt-6 select-none">
          Designed with ❤️ for Next.js learners. You can do this!
        </footer>
      </div>

      {/* Win Modal overlay */}
      <WinModal
        isOpen={isWon}
        moves={moves}
        elapsedTime={elapsedTime}
        onRestart={resetGame}
      />
    </main>
  );
}
