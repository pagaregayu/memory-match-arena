import React from 'react';

function RestartButton({ onRestart }) {
  return (
    <button
      onClick={onRestart}
      className="px-6 sm:px-8 py-3 sm:py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 text-white font-bold text-sm sm:text-base transition-all duration-300 flex items-center gap-2 sm:gap-3 card-hover group"
    >
      <span className="text-lg sm:text-xl group-hover:rotate-180 transition-transform duration-500">🔄</span>
      <span>Restart Game</span>
      <span className="text-base sm:text-lg group-hover:translate-x-1 transition-transform duration-300">✨</span>
    </button>
  );
}

export default RestartButton;