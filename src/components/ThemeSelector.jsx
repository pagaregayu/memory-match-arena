import React from 'react';

function ThemeSelector({ theme, setTheme }) {
  const themes = [
    { value: 'space', emoji: '🌌', label: 'Space', color: 'from-purple-400 to-indigo-500', shadow: 'purple' },
    { value: 'animals', emoji: '🐾', label: 'Animals', color: 'from-green-400 to-emerald-500', shadow: 'green' },
    { value: 'food', emoji: '🍕', label: 'Food', color: 'from-orange-400 to-red-500', shadow: 'orange' },
  ];

  return (
    <div className="mb-4 sm:mb-5 md:mb-6 relative z-10">
      <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
        <span className="text-base sm:text-lg md:text-xl drop-shadow-lg">🎨</span>
        <label className="text-white/80 text-[10px] sm:text-xs font-bold uppercase tracking-wider drop-shadow-lg">
          Select Theme
        </label>
      </div>
      
      <div className="flex flex-col xs:flex-row gap-2">
        {themes.map((t) => {
          const isActive = theme === t.value;
          return (
            <button
              key={t.value}
              onClick={() => setTheme(t.value)}
              className={`flex-1 py-2.5 sm:py-3 px-3 rounded-xl transition-all duration-300 font-bold text-xs sm:text-sm ${
                isActive 
                  ? `bg-gradient-to-r ${t.color} text-white shadow-lg shadow-${t.shadow}-400/30 scale-105` 
                  : 'bg-white/10 text-white/60 hover:bg-white/20 border border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-center gap-1 sm:gap-2">
                <span className="text-base sm:text-lg">{t.emoji}</span>
                <span className="whitespace-nowrap">{t.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ThemeSelector;