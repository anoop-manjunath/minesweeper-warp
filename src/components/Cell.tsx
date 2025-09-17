import React from 'react';
import { Cell as CellType } from '../types';
import './Cell.css';

interface CellProps {
  cell: CellType;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
}

export const Cell: React.FC<CellProps> = ({ cell, onClick, onRightClick }) => {
  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onRightClick(e);
  };

  const getCellContent = () => {
    if (cell.isFlagged && !cell.isRevealed) {
      return '🚩';
    }
    
    if (!cell.isRevealed) {
      return '';
    }
    
    if (cell.isMine) {
      return '💣';
    }
    
    if (cell.neighborMines > 0) {
      return cell.neighborMines.toString();
    }
    
    return '';
  };

  const getCellClassName = () => {
    let className = 'cell';
    
    if (cell.isRevealed) {
      className += ' revealed';
      if (cell.isMine) {
        className += ' mine';
      } else if (cell.neighborMines > 0) {
        className += ` number-${cell.neighborMines}`;
      }
    } else {
      className += ' hidden';
      if (cell.isFlagged) {
        className += ' flagged';
      }
    }
    
    return className;
  };

  return (
    <button
      className={getCellClassName()}
      onClick={onClick}
      onContextMenu={handleRightClick}
      disabled={cell.isRevealed}
    >
      {getCellContent()}
    </button>
  );
};