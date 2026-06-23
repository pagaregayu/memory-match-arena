import { useState } from "react";
import "./App.css";
import HomeScreen from "./components/HomeScreen";
import GameBoard from "./components/GameBoard";
import ScoreBoard from "./components/ScoreBoard";
import TurnIndicator from "./components/TurnIndicator";
import WinnerModal from "./components/WinnerModal";
import GameHeader from "./components/GameHeader";
import useMemoryGame from "./hooks/useMemoryGame";

function App() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState("easy");
  const [theme, setTheme] = useState("animals");
  const [gameMode, setGameMode] = useState("computer");
  const [lastMatchPlayer, setLastMatchPlayer] = useState(null);

  const {
    cards,
    disabled,
    player1Score,
    player2Score,
    currentTurn,
    winner,
    handleCardClick,
    initializeGame,
  } = useMemoryGame(difficulty, theme, gameMode);

  const startGame = () => {
    initializeGame();
    setStarted(true);
  };

  const restartGame = () => {
    initializeGame();
    setLastMatchPlayer(null);
  };

  const goHome = () => {
    initializeGame();
    setStarted(false);
    setLastMatchPlayer(null);
  };

  const exitGame = () => {
    const confirmExit = window.confirm(
      "Are you sure you want to leave the game?"
    );
    if (confirmExit) {
      initializeGame();
      setStarted(false);
      setLastMatchPlayer(null);
    }
  };

  // Wrap handleCardClick to track matches
  const handleCardClickWithTracking = (card) => {
    handleCardClick(card);
    setTimeout(() => {
      const matchedCards = cards.filter(c => c.matched);
      if (matchedCards.length > 0 && matchedCards.length % 2 === 0) {
        setLastMatchPlayer(currentTurn);
        setTimeout(() => setLastMatchPlayer(null), 3000);
      }
    }, 300);
  };

  if (!started) {
    return (
      <HomeScreen
        gameMode={gameMode}
        setGameMode={setGameMode}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        theme={theme}
        setTheme={setTheme}
        startGame={startGame}
      />
    );
  }

  return (
    <div className="app">
      <GameHeader />
      <ScoreBoard
        player1Score={player1Score}
        player2Score={player2Score}
        gameMode={gameMode}
        lastMatchPlayer={lastMatchPlayer}
      />
      <TurnIndicator currentTurn={currentTurn} gameMode={gameMode} />

      <div className="game-controls flex items-center justify-center gap-3 sm:gap-4 my-2 sm:my-3 flex-shrink-0 flex-nowrap">
        <button
          onClick={goHome}
          className="home-btn group relative px-3 sm:px-5 py-1.5 sm:py-2 bg-white/5 hover:bg-white/15 backdrop-blur-sm rounded-xl border border-white/10 hover:border-purple-400/50 text-white font-medium text-[10px] sm:text-xs transition-all duration-300 flex items-center gap-1.5 sm:gap-2 overflow-hidden shadow-lg hover:shadow-purple-500/20 hover:scale-105 active:scale-95 whitespace-nowrap"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
          <span className="text-sm sm:text-base group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative z-10">🏠</span>
          <span className="relative z-10">Home</span>
        </button>

        <button
          onClick={restartGame}
          className="restart-btn group relative px-3 sm:px-5 py-1.5 sm:py-2 bg-white/5 hover:bg-white/15 backdrop-blur-sm rounded-xl border border-white/10 hover:border-blue-400/50 text-white font-medium text-[10px] sm:text-xs transition-all duration-300 flex items-center gap-1.5 sm:gap-2 overflow-hidden shadow-lg hover:shadow-blue-500/20 hover:scale-105 active:scale-95 whitespace-nowrap"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
          <span className="text-sm sm:text-base group-hover:rotate-180 transition-all duration-500 relative z-10">🔄</span>
          <span className="relative z-10">Restart</span>
        </button>

        <button
          onClick={exitGame}
          className="exit-btn group relative px-3 sm:px-5 py-1.5 sm:py-2 bg-white/5 hover:bg-red-500/15 backdrop-blur-sm rounded-xl border border-white/10 hover:border-red-400/50 text-white font-medium text-[10px] sm:text-xs transition-all duration-300 flex items-center gap-1.5 sm:gap-2 overflow-hidden shadow-lg hover:shadow-red-500/20 hover:scale-105 active:scale-95 whitespace-nowrap"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
          <span className="text-sm sm:text-base group-hover:scale-110 group-hover:translate-x-1 transition-all duration-300 relative z-10">❌</span>
          <span className="relative z-10">Exit</span>
        </button>
      </div>

      <GameBoard
        cards={cards}
        onCardClick={handleCardClickWithTracking}
        disabled={disabled}
        difficulty={difficulty}
        currentTurn={currentTurn}
      />

      {winner && (
        <WinnerModal
          winner={winner}
          player1Score={player1Score}
          player2Score={player2Score}
          restartGame={restartGame}
          goHome={goHome}
          gameMode={gameMode}
        />
      )}
    </div>
  );
}

export default App;