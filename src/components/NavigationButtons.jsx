import React from 'react';

function NavigationButtons({ onHome, onRestart, onExit }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 mt-2 sm:mt-3">
      {/* Home Button */}
      <button
        onClick={onHome}
        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg border border-white/10 hover:border-white/20 text-white font-medium text-[10px] sm:text-xs transition-all duration-300 flex items-center gap-1 sm:gap-2 group"
      >
        <span className="text-sm sm:text-base group-hover:scale-110 transition-transform duration-300">🏠</span>
        <span className="hidden sm:inline">Home</span>
        <span className="sm:hidden">Home</span>
      </button>

      {/* Restart Button */}
      <button
        onClick={onRestart}
        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg border border-white/10 hover:border-white/20 text-white font-medium text-[10px] sm:text-xs transition-all duration-300 flex items-center gap-1 sm:gap-2 group"
      >
        <span className="text-sm sm:text-base group-hover:rotate-180 transition-transform duration-500">🔄</span>
        <span className="hidden sm:inline">Restart</span>
        <span className="sm:hidden">Restart</span>
      </button>

      {/* Exit Button */}
      <button
        onClick={onExit}
        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 hover:bg-red-500/20 backdrop-blur-sm rounded-lg border border-white/10 hover:border-red-500/30 text-white font-medium text-[10px] sm:text-xs transition-all duration-300 flex items-center gap-1 sm:gap-2 group"
      >
        <span className="text-sm sm:text-base group-hover:scale-110 transition-transform duration-300">🚪</span>
        <span className="hidden sm:inline">Exit</span>
        <span className="sm:hidden">Exit</span>
      </button>
    </div>
  );
}

export default NavigationButtons;