# Trivia Game

A fun trivia quiz game with multiple categories, difficulty levels, scoring, and a global leaderboard.

## Getting Started

### Prerequisites
- Node.js 18+

### Setup

```bash
# Install dependencies
npm install

# Set up database and seed questions
npm run db:setup

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to play.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run test` | Run tests |
| `npm run db:setup` | Push schema + seed data |
| `npm run lint` | Run ESLint |

## Features

- **5 categories**: General Knowledge, Science, History, Entertainment, Sports
- **3 difficulty levels**: Easy, Medium, Hard
- **Timed questions**: 15 seconds per question with visual countdown
- **Scoring system**: Base points + time bonus + streak multiplier
- **Leaderboard**: Global scoreboard with category/difficulty filters
- **Player names**: Set your name to appear on the leaderboard
- **Feedback form**: Built-in bug reporting for beta testers
- **Responsive**: Works on mobile and desktop
- **Accessible**: Keyboard navigation, ARIA labels, color contrast

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite via Prisma
- **Testing**: Vitest
