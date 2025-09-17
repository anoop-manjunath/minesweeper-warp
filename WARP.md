# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a React Minesweeper game built with TypeScript, using Create React App as the build tool. The application implements the classic Minesweeper game with three difficulty levels (Beginner, Intermediate, Expert) and follows modern React patterns with hooks and TypeScript.

## Development Commands

### Core Commands
- `npm start` - Runs the development server at http://localhost:3000 with hot reload
- `npm test` - Launches Jest test runner in interactive watch mode
- `npm run build` - Creates optimized production build in `/build` folder
- `npm run eject` - Ejects from Create React App (one-way operation, use with caution)

### Testing
- `npm test -- --watchAll=false` - Run all tests once without watch mode
- `npm test -- --coverage` - Run tests with coverage report
- `npm test -- --testNamePattern="specific test"` - Run specific test by name pattern

## Architecture Overview

### High-Level Structure
The application follows a component-based architecture with clear separation of concerns:

**Core Game Logic Flow:**
1. `App.tsx` orchestrates the entire game using the `useGame` hook
2. `useGame` hook manages all game state and logic centrally
3. `gameUtils.ts` contains pure functions for game mechanics
4. Components are presentational and receive props/callbacks from the main game state

### Key Architectural Patterns

**State Management:**
- Single source of truth via `useGame` hook in App component
- Game state includes board, status, counters, and difficulty configuration
- All state mutations go through the central hook, not individual components

**Game Logic Organization:**
- **Pure Functions:** All game mechanics in `utils/gameUtils.ts` are pure functions
- **State Updates:** Complex state transitions handled in `useGame.ts` 
- **First Click Handling:** Mine placement is deferred until first cell click to ensure no immediate loss

**Component Architecture:**
- **GameBoard:** Renders the grid layout using CSS Grid, delegates cell interactions upward
- **Cell:** Individual cell component with visual state management based on cell properties
- **GameHeader:** Controls and status display, handles difficulty changes and game reset

### Critical Game Logic

**Mine Placement Strategy:**
- Mines are placed only after the first click to prevent immediate game over
- Uses Set-based random placement to avoid duplicates
- Recalculates all neighbor mine counts after placement

**Flood Fill Revelation:**
- When a cell with 0 neighboring mines is revealed, automatically reveals all connected empty cells
- Implemented with iterative approach using a stack to avoid recursion depth issues

**Win Condition:**
- Game is won when all non-mine cells are revealed
- Win detection happens after each cell reveal, not just when flagging

## File Organization

```
src/
├── components/          # React components (UI layer)
│   ├── Cell.tsx        # Individual cell with click handlers and visual states
│   ├── GameBoard.tsx   # Grid layout and cell rendering
│   └── GameHeader.tsx  # Game controls, status, difficulty selector
├── hooks/
│   └── useGame.ts      # Central game state management
├── types/
│   └── index.ts        # TypeScript interfaces and enums
├── utils/
│   └── gameUtils.ts    # Pure game logic functions
└── App.tsx             # Main app component orchestrating game flow
```

## Development Patterns

### Adding New Features
- Game logic should be added as pure functions in `gameUtils.ts` first
- State management changes go in `useGame.ts` hook
- UI changes are isolated to individual component files
- Each component has its own CSS file following BEM-like naming

### Testing Approach
- Components use React Testing Library for user interaction testing
- Game logic functions are unit tested independently
- Focus on user behavior testing rather than implementation details

### TypeScript Usage
- Strict TypeScript configuration enabled
- All game entities properly typed with interfaces
- Enums used for difficulty levels to ensure type safety
- No `any` types used throughout the codebase

### CSS Organization
- Component-scoped CSS files (e.g., `Cell.css`, `GameBoard.css`)
- CSS Grid used for board layout with dynamic column/row generation
- CSS classes follow semantic naming reflecting game state

## Key Technical Decisions

**Why useCallback in useGame:**
- Event handlers are wrapped in `useCallback` to prevent unnecessary re-renders of child components
- Dependencies are carefully managed to ensure handlers update when needed

**Board Representation:**
- 2D array structure mirrors visual grid layout
- Each cell contains all necessary state (revealed, flagged, mine status, etc.)
- Cell IDs use `row-col` format for easy position tracking

**CSS Grid for Board:**
- Dynamic grid template generation based on board dimensions
- Allows for responsive layout across different difficulty levels
- Easier to maintain than absolute positioning or flex layouts

## Common Development Tasks

When modifying game mechanics, always update the corresponding pure function in `gameUtils.ts` first, then integrate the change in the `useGame` hook. This maintains testability and separation of concerns.

For UI changes, each component has its own CSS file that should be updated alongside TypeScript changes to maintain visual consistency.