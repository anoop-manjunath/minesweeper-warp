import React from 'react';
import { Difficulty } from '../types';
import './GameHeader.css';

interface GameHeaderProps {
  gameStatus: 'playing' | 'won' | 'lost';
  remainingMines: number;
  difficulty: Difficulty;
  onNewGame: () => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  gameStatus,
  remainingMines,
  difficulty,
  onNewGame,
  onDifficultyChange,
}) => {
  const getStatusEmoji = () => {
    switch (gameStatus) {
      case 'won':
        return '😎';
      case 'lost':
        return '😵';
      default:
        return '🙂';
    }
  };

  const getStatusText = () => {
    switch (gameStatus) {
      case 'won':
        return 'You Won!';
      case 'lost':
        return 'Game Over';
      default:
        return 'Playing';
    }
  };

  return (
    <div className="game-header">
      <div className="game-info">
        <div className="mine-counter">
          💣 {remainingMines}
        </div>
        
        <div className="game-status">
          <button className="status-button" onClick={onNewGame}>
            {getStatusEmoji()}
          </button>
          <div className="status-text">{getStatusText()}</div>
        </div>
        
        <div className="difficulty-selector">
          <select
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
          >
            <option value={Difficulty.BEGINNER}>Beginner</option>
            <option value={Difficulty.INTERMEDIATE}>Intermediate</option>
            <option value={Difficulty.EXPERT}>Expert</option>
          </select>
        </div>
      </div>
      
      <div className="controls">
        <button className="new-game-button" onClick={onNewGame}>
          New Game
        </button>
      </div>
    </div>
  );
};