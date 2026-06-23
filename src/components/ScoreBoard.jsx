import React from 'react';

function ScoreBoard({
  player1Score,
  player2Score,
  gameMode,
}) {
  return (
    <div className="flex gap-2 sm:gap-3 mb-2 sm:mb-3 w-full max-w-md mx-auto">
      {/* Player 1 */}
      <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl p-2 sm:p-3 border border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-sm sm:text-base">👤</span>
            <h3 className="text-white/70 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider">
              P1
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm sm:text-base font-bold text-white">{player1Score}</span>
            <span className="text-white/30 text-[8px] sm:text-[10px]">Pairs</span>
          </div>
        </div>
        <div className="mt-1 h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.min((player1Score / 12) * 100, 100)}%` }}
          ></div>
        </div>
      </div>

      {/* Player 2 */}
      <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl p-2 sm:p-3 border border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-sm sm:text-base">
              {gameMode === "computer" ? "🤖" : "👤"}
            </span>
            <h3 className="text-white/70 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider">
              {gameMode === "computer" ? "CPU" : "P2"}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm sm:text-base font-bold text-white">{player2Score}</span>
            <span className="text-white/30 text-[8px] sm:text-[10px]">Pairs</span>
          </div>
        </div>
        <div className="mt-1 h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.min((player2Score / 12) * 100, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default ScoreBoard;