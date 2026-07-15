export type ThemeType = 'quirky' | 'animals' | 'food' | 'space';

export const EMOJI_THEMES: Record<ThemeType, string[]> = {
  quirky: [
    '🫠', '🤪', '🤡', '👻', '💩', '🤖', '🎃', '🤠', 
    '🧐', '🦁', '🦖', '🦥', '🦄', '🐙', '🥑', '🌮',
    '🍕', '🍣', '🍩', '🍺', '🛹', '🎸', '🎮', '💡'
  ],
  animals: [
    '🦄', '🦖', '🦥', '🦙', '🐙', '🐈‍⬛', '🦈', '🦦',
    '🐸', '🦉', '🦁', '🐼', '🐨', '🦊', '🦀', '🦞',
    '🐝', '🦋', '🐳', '🦍', '🦩', '🦚', '🦖', '🐊'
  ],
  food: [
    '🥑', '🍕', '🌮', '🍣', '🍦', '🍩', '🍟', '🍿',
    '🧀', '🌶️', '🍔', '🥞', '🥐', '🥨', '🍪', '🍰',
    '🍍', '🍉', '🍓', '🍒', '🍑', '🥥', '🥦', '🥕'
  ],
  space: [
    '👽', '🛸', '👾', '🪐', '🚀', '☄️', '🛰️', '🔭',
    '⭐', '🌙', '🌞', '🌍', '🌌', '🔋', '📡', '☄',
    '🪂', '🌋', '⛺', '🧭', '🗺️', '🧭', '🛸', '🌌'
  ]
};

/**
 * Returns a randomized list of emojis based on theme and required pair count.
 */
export function getEmojiPairs(theme: ThemeType, pairCount: number): string[] {
  const pool = EMOJI_THEMES[theme] || EMOJI_THEMES.quirky;
  // Slice to the requested number of pairs
  const selected = pool.slice(0, pairCount);
  
  // If we need more than available in the pool, pad it (shouldn't happen with our sizes)
  while (selected.length < pairCount) {
    selected.push('❓');
  }

  // Duplicate each emoji to create pairs
  const pairs = [...selected, ...selected];
  
  // Fisher-Yates Shuffle
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  
  return pairs;
}
