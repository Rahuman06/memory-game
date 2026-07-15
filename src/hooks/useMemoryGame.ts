'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getEmojiPairs, ThemeType } from '../utils/emojiSets';

export interface CardItem {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isSolved: boolean;
}

export type DifficultyType = 'easy' | 'medium' | 'hard';

export interface DifficultySettings {
  rows: number;
  cols: number;
  pairs: number;
}

export const DIFFICULTY_SETTINGS: Record<DifficultyType, DifficultySettings> = {
  easy: { rows: 4, cols: 4, pairs: 8 },
  medium: { rows: 6, cols: 6, pairs: 18 },
  hard: { rows: 6, cols: 8, pairs: 24 },
};

export function useMemoryGame() {
  const [difficulty, setDifficulty] = useState<DifficultyType>('easy');
  const [theme, setTheme] = useState<ThemeType>('quirky');
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  
  // Use a ref to track whether the timer is active
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize/Reset game board
  const initializeGame = useCallback((
    diff: DifficultyType = difficulty,
    th: ThemeType = theme
  ) => {
    const settings = DIFFICULTY_SETTINGS[diff];
    const emojis = getEmojiPairs(th, settings.pairs);
    
    const initialCards: CardItem[] = emojis.map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isSolved: false,
    }));

    setCards(initialCards);
    setFlippedIndices([]);
    setMoves(0);
    setIsLocked(false);
    setIsWon(false);
    setElapsedTime(0);
    setIsTimerRunning(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [difficulty, theme]);

  // Handle card flipping
  const flipCard = useCallback((index: number) => {
    if (isLocked) return;
    
    const card = cards[index];
    if (card.isFlipped || card.isSolved) return;

    // Start timer on first card flip
    if (!isTimerRunning && moves === 0 && flippedIndices.length === 0) {
      setIsTimerRunning(true);
    }

    // Flip the clicked card in state
    setCards(prevCards => {
      const nextCards = [...prevCards];
      nextCards[index] = { ...nextCards[index], isFlipped: true };
      return nextCards;
    });

    if (flippedIndices.length === 0) {
      // First card flipped in this turn
      setFlippedIndices([index]);
    } else if (flippedIndices.length === 1) {
      // Second card flipped in this turn
      const firstIndex = flippedIndices[0];
      setMoves(prev => prev + 1);
      
      const firstCard = cards[firstIndex];
      const secondCard = cards[index];

      if (firstCard.emoji === secondCard.emoji) {
        // MATCH found
        setCards(prevCards => {
          const nextCards = [...prevCards];
          nextCards[firstIndex] = { ...nextCards[firstIndex], isSolved: true };
          nextCards[index] = { ...nextCards[index], isSolved: true };
          
          // Check if all cards are solved
          const allSolved = nextCards.every(c => c.isSolved);
          if (allSolved) {
            setIsWon(true);
            setIsTimerRunning(false);
          }
          
          return nextCards;
        });
        setFlippedIndices([]);
      } else {
        // MISMATCH, lock board and flip back after 1 second
        setIsLocked(true);
        setFlippedIndices([firstIndex, index]);

        setTimeout(() => {
          setCards(prevCards => {
            const nextCards = [...prevCards];
            nextCards[firstIndex] = { ...nextCards[firstIndex], isFlipped: false };
            nextCards[index] = { ...nextCards[index], isFlipped: false };
            return nextCards;
          });
          setFlippedIndices([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  }, [cards, flippedIndices, isLocked, isTimerRunning, moves]);

  // Update timer effect
  useEffect(() => {
    if (isTimerRunning && !isWon) {
      timerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimerRunning, isWon]);

  // Initialize on mount
  useEffect(() => {
    initializeGame(difficulty, theme);
  }, []);

  const changeDifficulty = (newDiff: DifficultyType) => {
    setDifficulty(newDiff);
    initializeGame(newDiff, theme);
  };

  const changeTheme = (newTheme: ThemeType) => {
    setTheme(newTheme);
    initializeGame(difficulty, newTheme);
  };

  return {
    cards,
    difficulty,
    theme,
    moves,
    elapsedTime,
    isWon,
    isLocked,
    flipCard,
    resetGame: () => initializeGame(difficulty, theme),
    changeDifficulty,
    changeTheme,
  };
}
