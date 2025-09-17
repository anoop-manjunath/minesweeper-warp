import React from 'react';
import { GameBoard } from './components/GameBoard';
import { GameHeader } from './components/GameHeader';
import { useGame } from './hooks/useGame';
import { Difficulty } from './types';
import './App.css';

function App() {
  const {
    gameState,
    difficulty,
    handleCellClick,
    handleCellRightClick,
    initializeGame,
    remainingMines,
  } = useGame();

  const handleNewGame = () => {
    initializeGame();
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    initializeGame(newDifficulty);
  };

  return (
    <div className="App">
      <div className="game-container">
        <h1>Minesweeper</h1>
        <GameHeader
          gameStatus={gameState.gameStatus}
          remainingMines={remainingMines}
          difficulty={difficulty}
          onNewGame={handleNewGame}
          onDifficultyChange={handleDifficultyChange}
        />
        <GameBoard
          board={gameState.board}
          onCellClick={handleCellClick}
          onCellRightClick={handleCellRightClick}
        />
        <div className="instructions">
          <p>Left click to reveal cells, right click to flag mines!</p>
        </div>
      </div>
    </div>
  );
}

export default App;
