import React from 'react';

function TurnIndicator({ currentPlayer, gameMode }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 border border-white/10 mb-2 sm:mb-3 text-center">
      <p className="text-white/50 text-[8px] sm:text-[10px] font-medium uppercase tracking-wider">
        Current Turn
      </p>
      <p className="text-white text-sm sm:text-base font-bold flex items-center justify-center gap-1 sm:gap-2">
        <span className="text-base sm:text-lg">
          {currentPlayer === 1 ? '👤' : gameMode === 'computer' ? '🤖' : '👤'}
        </span>
        <span>
          P{currentPlayer}
          {gameMode === 'computer' && currentPlayer === 2 && ' (CPU)'}
        </span>
        <span className="inline-block w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
      </p>
    </div>
  );
}

export default TurnIndicator;