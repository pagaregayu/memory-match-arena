import React from 'react';

function DifficultySelector({ difficulty, setDifficulty }) {
  const difficulties = [
    { value: 'easy', emoji: '🟢', label: 'Easy', color: 'from-green-400 to-emerald-500', shadow: 'green' },
    { value: 'medium', emoji: '🟡', label: 'Medium', color: 'from-yellow-400 to-orange-500', shadow: 'yellow' },
    { value: 'hard', emoji: '🔴', label: 'Hard', color: 'from-red-400 to-pink-500', shadow: 'red' },
  ];

  return (
    <div className="mb-4 sm:mb-5 md:mb-6 relative z-10">
      <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
        <span className="text-base sm:text-lg md:text-xl drop-shadow-lg">🎯</span>
        <label className="text-white/80 text-[10px] sm:text-xs font-bold uppercase tracking-wider drop-shadow-lg">
          Difficulty: <span className="text-white">{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
        </label>
      </div>
      
      <div className="flex flex-col xs:flex-row gap-2">
        {difficulties.map((d) => {
          const isActive = difficulty === d.value;
          return (
            <button
              key={d.value}
              onClick={() => setDifficulty(d.value)}
              className={`flex-1 py-2.5 sm:py-3 px-3 rounded-xl transition-all duration-300 font-bold text-xs sm:text-sm ${
                isActive 
                  ? `bg-gradient-to-r ${d.color} text-white shadow-lg shadow-${d.shadow}-400/30 scale-105` 
                  : 'bg-white/10 text-white/60 hover:bg-white/20 border border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-center gap-1 sm:gap-2">
                <span className="text-base sm:text-lg">{d.emoji}</span>
                <span className="whitespace-nowrap">{d.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default DifficultySelector;