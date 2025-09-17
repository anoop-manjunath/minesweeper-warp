import { useState, useCallback } from 'react';
import { GameState, Difficulty } from '../types';
import {
  DIFFICULTY_CONFIGS,
  createEmptyBoard,
  placeMines,
  revealCell,
  toggleFlag,
  checkWinCondition,
  revealAllMines,
} from '../utils/gameUtils';

export const useGame = (initialDifficulty: Difficulty = Difficulty.BEGINNER) => {
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [gameState, setGameState] = useState<GameState>(() => {
    const config = DIFFICULTY_CONFIGS[initialDifficulty];
    return {
      board: createEmptyBoard(config.rows, config.cols),
      gameStatus: 'playing',
      mineCount: config.mines,
      flagCount: 0,
      revealedCount: 0,
      rows: config.rows,
      cols: config.cols,
    };
  });
  const [firstClick, setFirstClick] = useState(true);

  const initializeGame = useCallback((newDifficulty?: Difficulty) => {
    const targetDifficulty = newDifficulty || difficulty;
    const config = DIFFICULTY_CONFIGS[targetDifficulty];
    
    setDifficulty(targetDifficulty);
    setFirstClick(true);
    setGameState({
      board: createEmptyBoard(config.rows, config.cols),
      gameStatus: 'playing',
      mineCount: config.mines,
      flagCount: 0,
      revealedCount: 0,
      rows: config.rows,
      cols: config.cols,
    });
  }, [difficulty]);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prevState => {
      const cell = prevState.board[row][col];
      
      // Can't click revealed or flagged cells
      if (cell.isRevealed || cell.isFlagged) return prevState;

      let newBoard = prevState.board;

      // Handle first click - place mines
      if (firstClick) {
        newBoard = placeMines(prevState.board, prevState.mineCount, row, col);
        setFirstClick(false);
      }

      // Reveal the cell
      newBoard = revealCell(newBoard, row, col);

      // Check if clicked on a mine
      if (newBoard[row][col].isMine) {
        return {
          ...prevState,
          board: revealAllMines(newBoard),
          gameStatus: 'lost',
        };
      }

      // Count revealed cells and flags
      let revealedCount = 0;
      let flagCount = 0;

      for (let r = 0; r < newBoard.length; r++) {
        for (let c = 0; c < newBoard[0].length; c++) {
          if (newBoard[r][c].isRevealed) revealedCount++;
          if (newBoard[r][c].isFlagged) flagCount++;
        }
      }

      // Check win condition
      const hasWon = checkWinCondition(newBoard);

      return {
        ...prevState,
        board: newBoard,
        gameStatus: hasWon ? 'won' : 'playing',
        revealedCount,
        flagCount,
      };
    });
  }, [gameState.gameStatus, firstClick]);

  const handleCellRightClick = useCallback((row: number, col: number) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prevState => {
      const newBoard = toggleFlag(prevState.board, row, col);
      
      // Count flags
      let flagCount = 0;
      for (let r = 0; r < newBoard.length; r++) {
        for (let c = 0; c < newBoard[0].length; c++) {
          if (newBoard[r][c].isFlagged) flagCount++;
        }
      }

      return {
        ...prevState,
        board: newBoard,
        flagCount,
      };
    });
  }, [gameState.gameStatus]);

  return {
    gameState,
    difficulty,
    handleCellClick,
    handleCellRightClick,
    initializeGame,
    remainingMines: gameState.mineCount - gameState.flagCount,
  };
};