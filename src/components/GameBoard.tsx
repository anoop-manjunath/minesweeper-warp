import React from 'react';
import { Cell } from './Cell';
import { Cell as CellType } from '../types';
import './GameBoard.css';

interface GameBoardProps {
  board: CellType[][];
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  onCellClick,
  onCellRightClick,
}) => {
  return (
    <div 
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${board[0]?.length || 0}, 1fr)`,
        gridTemplateRows: `repeat(${board.length}, 1fr)`,
      }}
    >
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={cell.id}
            cell={cell}
            onClick={() => onCellClick(rowIndex, colIndex)}
            onRightClick={() => onCellRightClick(rowIndex, colIndex)}
          />
        ))
      )}
    </div>
  );
};