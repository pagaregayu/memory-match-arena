import React, { useEffect, useState } from 'react';
import ThemeSelector from './ThemeSelector';
import DifficultySelector from './DifficultySelector';

function HomeScreen({
  gameMode,
  setGameMode,
  difficulty,
  setDifficulty,
  theme,
  setTheme,
  startGame,
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      {/* Main Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950"></div>
      
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-pink-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-cyan-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.15]" style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }}></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
            }}
          ></div>
        ))}
      </div>

      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl relative z-10">
        {/* Logo Section - Enhanced */}
        <div className={`text-center mb-6 sm:mb-8 md:mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative inline-block mb-3">
            {/* Glowing Ring */}
            <div className="absolute -inset-8 rounded-full border-2 border-purple-500/30 animate-rotate-slow"></div>
            <div className="absolute -inset-12 rounded-full border border-blue-500/20 animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '8s' }}></div>
            
            {/* Logo Icon */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/30 animate-float">
              <span className="text-4xl sm:text-5xl drop-shadow-lg">🎮</span>
              <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/60 animate-pulse"></div>
              <div className="absolute -bottom-1 -left-1 w-3 h-3 sm:w-4 sm:h-4 bg-pink-400 rounded-full shadow-lg shadow-pink-400/60 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black drop-shadow-2xl">
            <span className="text-gradient bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 drop-shadow-lg">
              Memory
            </span>
            <span className="text-white drop-shadow-2xl">Match</span>
          </h1>
          <p className="text-white/70 text-xs sm:text-sm mt-2 tracking-wider font-medium drop-shadow-lg">
            ⚡ Challenge Your Mind • Match All Pairs
          </p>
          
          {/* Decorative Dots */}
          <div className="flex justify-center gap-2 sm:gap-3 mt-3">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50 animate-bounce-subtle"></span>
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-pink-400 shadow-lg shadow-pink-400/50 animate-bounce-subtle" style={{ animationDelay: '0.2s' }}></span>
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50 animate-bounce-subtle" style={{ animationDelay: '0.4s' }}></span>
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-bounce-subtle" style={{ animationDelay: '0.6s' }}></span>
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50 animate-bounce-subtle" style={{ animationDelay: '0.8s' }}></span>
          </div>
        </div>

        {/* Menu Card - Enhanced Glass Effect */}
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl border border-white/10 card-hover relative overflow-hidden">
            {/* Card Glow Effect */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"></div>
            
            {/* Game Mode */}
            <div className="mb-4 sm:mb-5 md:mb-6 relative z-10">
              <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
                <span className="text-base sm:text-lg md:text-xl drop-shadow-lg">👥</span>
                <label className="text-white/80 text-[10px] sm:text-xs font-bold uppercase tracking-wider drop-shadow-lg">
                  Game Mode
                </label>
              </div>
              <div className="flex flex-col xs:flex-row gap-2">
                <button
                  onClick={() => setGameMode('computer')}
                  className={`flex-1 py-2.5 sm:py-3 px-3 rounded-xl transition-all duration-300 font-bold text-xs sm:text-sm ${
                    gameMode === 'computer'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                      : 'bg-white/10 text-white/60 hover:bg-white/20 border border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 sm:gap-2">
                    <span className="text-base sm:text-lg">🎮</span>
                    <span className="whitespace-nowrap">vs Computer</span>
                  </div>
                </button>
                <button
                  onClick={() => setGameMode('friend')}
                  className={`flex-1 py-2.5 sm:py-3 px-3 rounded-xl transition-all duration-300 font-bold text-xs sm:text-sm ${
                    gameMode === 'friend'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 scale-105'
                      : 'bg-white/10 text-white/60 hover:bg-white/20 border border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 sm:gap-2">
                    <span className="text-base sm:text-lg">👫</span>
                    <span className="whitespace-nowrap">vs Friend</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Theme Selector */}
            <ThemeSelector theme={theme} setTheme={setTheme} />

            {/* Difficulty Selector */}
            <DifficultySelector difficulty={difficulty} setDifficulty={setDifficulty} />

            {/* Start Button - Enhanced */}
            <button
              onClick={startGame}
              className="w-full mt-4 sm:mt-5 md:mt-6 px-4 sm:px-6 py-3 sm:py-3.5 md:py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold text-sm sm:text-base rounded-xl shadow-2xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 btn-shine group relative overflow-hidden"
            >
              {/* Button Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="text-lg sm:text-xl group-hover:rotate-12 transition-transform duration-300 drop-shadow-lg relative z-10">🚀</span>
              <span className="drop-shadow-lg relative z-10 text-sm sm:text-base">Start Game</span>
              <span className="text-base sm:text-lg group-hover:translate-x-1 transition-transform duration-300 drop-shadow-lg relative z-10">✨</span>
            </button>

            {/* Footer */}
            <div className="mt-4 sm:mt-5 md:mt-6 pt-4 sm:pt-5 md:pt-6 border-t border-white/10 relative z-10">
              <div className="flex justify-center gap-4 sm:gap-6 md:gap-8 text-white/40 text-[10px] sm:text-xs font-medium">
                <span className="flex items-center gap-1 sm:gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 shadow-lg shadow-green-400/50"></span>
                  Easy
                </span>
                <span className="flex items-center gap-1 sm:gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50"></span>
                  Medium
                </span>
                <span className="flex items-center gap-1 sm:gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-400 shadow-lg shadow-red-400/50"></span>
                  Hard
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeScreen;