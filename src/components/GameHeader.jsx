import React from 'react';

function GameHeader() {
  return (
    <div className="text-center mb-2 sm:mb-3">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold drop-shadow-2xl">
        <span className="text-gradient bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
          Memory
        </span>
        <span className="text-white">Match</span>
      </h1>
      <p className="text-white/60 text-[10px] sm:text-xs tracking-wider font-medium">
        Match the cards and beat your opponent!
      </p>
    </div>
  );
}

export default GameHeader;