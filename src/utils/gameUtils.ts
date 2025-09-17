import { Cell, GameState, Difficulty, DifficultyConfig } from '../types';

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  [Difficulty.BEGINNER]: { rows: 9, cols: 9, mines: 10 },
  [Difficulty.INTERMEDIATE]: { rows: 16, cols: 16, mines: 40 },
  [Difficulty.EXPERT]: { rows: 16, cols: 30, mines: 99 },
};

export const createEmptyBoard = (rows: number, cols: number): Cell[][] => {
  const board: Cell[][] = [];
  
  for (let row = 0; row < rows; row++) {
    board[row] = [];
    for (let col = 0; col < cols; col++) {
      board[row][col] = {
        id: `${row}-${col}`,
        row,
        col,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborMines: 0,
      };
    }
  }
  
  return board;
};

export const placeMines = (board: Cell[][], mineCount: number, firstClickRow: number, firstClickCol: number): Cell[][] => {
  const rows = board.length;
  const cols = board[0].length;
  const totalCells = rows * cols;
  const minePositions = new Set<string>();
  
  // Generate mine positions, avoiding the first clicked cell
  while (minePositions.size < mineCount) {
    const randomRow = Math.floor(Math.random() * rows);
    const randomCol = Math.floor(Math.random() * cols);
    const position = `${randomRow}-${randomCol}`;
    
    // Don't place mine on first click
    if (randomRow === firstClickRow && randomCol === firstClickCol) {
      continue;
    }
    
    minePositions.add(position);
  }
  
  // Place mines on the board
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  
  minePositions.forEach(position => {
    const [row, col] = position.split('-').map(Number);
    newBoard[row][col].isMine = true;
  });
  
  // Calculate neighbor mine counts
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!newBoard[row][col].isMine) {
        newBoard[row][col].neighborMines = countNeighborMines(newBoard, row, col);
      }
    }
  }
  
  return newBoard;
};

export const countNeighborMines = (board: Cell[][], row: number, col: number): number => {
  let count = 0;
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ];
  
  directions.forEach(([dRow, dCol]) => {
    const newRow = row + dRow;
    const newCol = col + dCol;
    
    if (newRow >= 0 && newRow < board.length && 
        newCol >= 0 && newCol < board[0].length &&
        board[newRow][newCol].isMine) {
      count++;
    }
  });
  
  return count;
};

export const revealCell = (board: Cell[][], row: number, col: number): Cell[][] => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  const toReveal: [number, number][] = [[row, col]];
  const visited = new Set<string>();
  
  while (toReveal.length > 0) {
    const [currentRow, currentCol] = toReveal.pop()!;
    const cellKey = `${currentRow}-${currentCol}`;
    
    if (visited.has(cellKey) || 
        currentRow < 0 || currentRow >= board.length ||
        currentCol < 0 || currentCol >= board[0].length ||
        newBoard[currentRow][currentCol].isRevealed ||
        newBoard[currentRow][currentCol].isFlagged) {
      continue;
    }
    
    visited.add(cellKey);
    newBoard[currentRow][currentCol].isRevealed = true;
    
    // If cell has no neighboring mines, reveal all neighbors
    if (newBoard[currentRow][currentCol].neighborMines === 0) {
      const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
      ];
      
      directions.forEach(([dRow, dCol]) => {
        toReveal.push([currentRow + dRow, currentCol + dCol]);
      });
    }
  }
  
  return newBoard;
};

export const toggleFlag = (board: Cell[][], row: number, col: number): Cell[][] => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  
  if (!newBoard[row][col].isRevealed) {
    newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
  }
  
  return newBoard;
};

export const checkWinCondition = (board: Cell[][]): boolean => {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      const cell = board[row][col];
      // If a non-mine cell is not revealed, game is not won
      if (!cell.isMine && !cell.isRevealed) {
        return false;
      }
    }
  }
  return true;
};

export const revealAllMines = (board: Cell[][]): Cell[][] => {
  return board.map(row => 
    row.map(cell => 
      cell.isMine ? { ...cell, isRevealed: true } : cell
    )
  );
};