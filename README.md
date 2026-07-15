# Mind Matcher 🧠 - Memory Card Matching Game

Welcome to **Mind Matcher**, a fully responsive, premium, and glassmorphic memory card matching game web application built with **Next.js (App Router)**, **React state hooks**, and **Tailwind CSS**. 

This project is optimized for deployment on Vercel and demonstrates clean separation of concerns, modern React hook practices, and advanced CSS 3D transforms.

## Features

- **🎯 Fluid Card Flipping**: Implements native CSS 3D perspectives (`perspective-1000`, `preserve-3d`, and `backface-hidden`) for a smooth, physical card-flipping feel.
- **✨ Glassmorphic UI**: High-end styling using translucent elements, fine borders, soft drop shadows, and backdrop filters over shifting gradient meshes.
- **🐣 Multiple Difficulty Levels**: Easy (4x4 grid, 8 pairs), Medium (6x6 grid, 18 pairs), and Hard (6x8 grid, 24 pairs).
- **🎭 Fun Themes**: Select between **Quirky Emojis 🤪**, **Animals 🦄**, **Food 🥑**, and **Space 🛸**.
- **📊 Real-time Stats**: Tracks total flipped pairs (moves) and features a running stopwatch that triggers on the first flip and stops on game win.
- **🤪 Quirky Personality**: Humorous congratulations messages tailored to the player's performance.
- **🔄 Instant Reset**: Restart button to instantly reshuffle and reset the game state at any point.
- **📱 Responsive Layout**: Fully responsive, playable on both ultra-wide screens and tiny mobile devices.

## Project Structure

```
d:/flip game/
├── src/
│   ├── app/
│   │   ├── layout.tsx         (Tailwind CDN loaded here for native-free build stability)
│   │   ├── page.tsx           (Main landing page connecting controls and game)
│   │   └── globals.css        (Custom 3D and animation CSS classes)
│   ├── components/
│   │   ├── Card.tsx           (Individual 3D card layout and animation logic)
│   │   ├── Board.tsx          (Dynamic grid wrapper based on difficulty)
│   │   ├── GameStats.tsx      (Elapsed timer and moves tracker)
│   │   ├── DifficultySelect.tsx (Selectors for grids and themes)
│   │   └── WinModal.tsx       (Congratulations overlay with dynamic messages)
│   ├── hooks/
│   │   └── useMemoryGame.ts   (Core game state hook: locks, flips, matches, and timer)
│   └── utils/
│       └── emojiSets.ts       (Theme-based emoji definitions & Fisher-Yates shuffle helper)
├── package.json
└── README.md
```

## How to Run Locally

### 1. Install Dependencies
Make sure you have Node.js installed, then run:
```bash
npm install
```

### 2. Start the Development Server
Run the local Next.js dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to play the game!

### 3. Build for Production
Verify typescript check and build code:
```bash
npm run build
```

## How to Deploy to Vercel

The project is structured to deploy smoothly on Vercel. 

### Method A: Vercel GitHub Integration (Recommended)
1. Push this project to your GitHub repository (see commands below).
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **Add New** -> **Project**.
4. Import your GitHub repository.
5. Keep default settings and click **Deploy**. Vercel will build and host your app on a custom subdomain.

### Method B: Vercel CLI
1. Install the Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command in the project root:
   ```bash
   vercel
   ```
3. Follow the prompts to log in and set up your project. To deploy to production, run:
   ```bash
   vercel --prod
   ```
