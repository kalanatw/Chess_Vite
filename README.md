# ChessMaster - Interactive Chess Frontend

A modern, mobile-first chess application built with React, TypeScript, and Vite. Play chess with full move validation, beautiful UI, and responsive design that works seamlessly across all devices.

## Project Overview

ChessMaster is an interactive chess platform designed to be **better than existing solutions** like chessreps.com and chess.com. This is **Iteration 1** - the Core MVP focusing on a fully functional chess board with clean architecture ready for future enhancements.

### Key Features

- Interactive chess board with drag-and-drop piece movement
- Full move validation using chess.js
- Real-time game status (check, checkmate, stalemate detection)
- Move history tracking
- Mobile-first responsive design
- Clean, modern UI with smooth animations
- Optimized performance

## Tech Stack

### Core Dependencies
- **React 18** - UI library
- **TypeScript 5** - Type safety
- **Vite 7** - Lightning-fast build tool
- **chess.js** - Chess logic and move validation
- **react-chessboard** - Beautiful chess board component
- **React Router 6** - Client-side routing
- **SCSS** - Styling with CSS Modules

### Why SCSS?
This project initially used Tailwind CSS but was migrated to SCSS for:
- Simpler configuration (no PostCSS complexity)
- Better maintainability with variables and mixins
- CSS Modules for scoped styling
- More straightforward development workflow

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at [http://localhost:5173/](http://localhost:5173/)

## Project Structure

```
Chess/
├── src/
│   ├── components/
│   │   ├── Board/
│   │   │   ├── ChessBoard.tsx          # Main chess board component
│   │   │   ├── ChessBoard.module.scss  # Board styles
│   │   │   └── index.ts                # Barrel export
│   │   └── Layout/
│   │       ├── Header.tsx              # Navigation header
│   │       ├── Header.module.scss
│   │       ├── Footer.tsx              # Page footer
│   │       ├── Footer.module.scss
│   │       ├── Layout.tsx              # Main layout wrapper
│   │       └── index.ts
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── Home.tsx                # Landing page
│   │   │   ├── Home.module.scss
│   │   │   └── index.ts
│   │   ├── Play/
│   │   │   ├── Play.tsx                # Chess game page
│   │   │   ├── Play.module.scss
│   │   │   └── index.ts
│   │   └── Lessons/
│   │       ├── Lessons.tsx             # Coming soon placeholder
│   │       ├── Lessons.module.scss
│   │       └── index.ts
│   ├── hooks/
│   │   ├── useChessGame.ts             # Custom hook for chess logic
│   │   └── index.ts
│   ├── types/
│   │   ├── chess.types.ts              # TypeScript interfaces
│   │   └── index.ts
│   ├── styles/
│   │   └── globals.scss                # Global styles, variables, mixins
│   ├── App.tsx                         # Root component
│   ├── main.tsx                        # Entry point
│   └── router.tsx                      # Route configuration
├── public/                             # Static assets
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── tsconfig.json                       # TypeScript config
├── vite.config.ts                      # Vite configuration
└── README.md                           # This file
```

## Architecture

### Custom Hooks
**`useChessGame`** - Manages all chess game logic:
- Wraps chess.js instance
- Handles move validation and execution
- Tracks game state (FEN, turn, move history)
- Provides game status messages
- Manages game reset functionality

### Component Design
- **CSS Modules** for scoped styling
- **TypeScript interfaces** for type safety
- **Barrel exports** for clean imports
- **Responsive breakpoints**: Mobile (320px+), Tablet (768px+), Desktop (1024px+)

### Theme Colors
- **Primary**: #007AFF (iPhone 16 Blue)
- **Accent**: #FF8C00 (Dark Orange)
- **Dark**: #000000
- **Light**: #FFFFFF
- **Gray Scale**: 50-900 for UI elements

## Routes

- **`/`** - Home page with features and call-to-action
- **`/play`** - Interactive chess board
- **`/lessons`** - Coming soon (placeholder for future content)

## Features in Detail

### Interactive Chess Board
- Drag-and-drop piece movement
- Legal move highlighting
- Automatic move validation
- Illegal move rejection with visual feedback

### Game Status
- Current turn indicator (White/Black)
- Check detection and alerts
- Checkmate/Stalemate detection
- Game over state with replay option

### Move History
- Display of all moves in algebraic notation
- Organized in a responsive grid
- Easy to read on all screen sizes

### Mobile Optimization
- Board scales to fit screen (max 90vw on mobile)
- Touch-friendly controls (44px minimum tap targets)
- Hamburger menu navigation on mobile
- Optimized font sizes and spacing
- Responsive layout adjustments

## Development Notes

### SCSS Best Practices
- Use `@import '../../styles/globals.scss'` for variables/mixins
- Follow CSS Modules naming: `styles.className`
- Leverage SCSS nesting for component styles
- Use mixins for responsive breakpoints

### Type Safety
- Strict TypeScript mode enabled
- All components fully typed
- Custom interfaces in `types/` folder

### Performance
- Code splitting by route
- Lazy loading for pages
- Optimized bundle size
- Fast HMR with Vite

## Future Iterations

### Planned Features (Iteration 2+)
- User authentication and profiles
- Online multiplayer
- Chess puzzles and tactics trainer
- Opening explorer and repertoire builder
- Game analysis with engine evaluation
- Lessons and tutorials
- Tournament mode
- Player statistics and rating system

### Technical Enhancements
- Backend API integration
- Database for game storage
- Real-time WebSocket connections
- Advanced chess engine integration
- Progressive Web App (PWA) features

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is currently a personal project. Future iterations may open for contributions.

## License

Private project - All rights reserved.

## Acknowledgments

- **chess.js** for robust chess logic
- **react-chessboard** for the beautiful board component
- Inspired by the best features of chessreps.com and chess.com
- Built with modern React best practices

---

**Version**: 1.0.0 (Iteration 1 - Core MVP)
**Status**: Development Complete - Ready for Testing
**Last Updated**: December 2025
