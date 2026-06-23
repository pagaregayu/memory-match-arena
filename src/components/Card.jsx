import { useState, useEffect } from 'react';

function Card({
  card,
  onCardClick,
  disabled,
  matchPlayer,
}) {
  const handleClick = () => {
    if (
      disabled ||
      card.flipped ||
      card.matched
    )
      return;

    onCardClick(card);
  };

  // Get match colors (darker versions for overlay only)
  const getMatchColors = () => {
    if (matchPlayer === 1) return {
      glow: '0 0 30px rgba(59, 130, 246, 0.4)',
      border: '2px solid rgba(59, 130, 246, 0.5)',
      pulse: 'rgba(59, 130, 246, 0.15)',
      text: 'text-blue-400',
      bg: 'bg-blue-400',
    };
    if (matchPlayer === 2) return {
      glow: '0 0 30px rgba(239, 68, 68, 0.4)',
      border: '2px solid rgba(239, 68, 68, 0.5)',
      pulse: 'rgba(239, 68, 68, 0.15)',
      text: 'text-red-400',
      bg: 'bg-red-400',
    };
    return { glow: 'none', border: 'none', pulse: 'none', text: '', bg: '' };
  };

  const matchColors = getMatchColors();

  return (
    <div className="relative">
      <div
        className={`memory-card ${
          card.flipped || card.matched ? "flipped" : ""
        } ${card.matched ? 'match-animate' : ''}`}
        onClick={handleClick}
        style={{
          transform: card.matched ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="card-inner">
          <div className="card-front">
            ❓
          </div>

          <div className="card-back" style={{
            border: card.matched ? matchColors.border : 'none',
            boxShadow: card.matched ? matchColors.glow : 'none',
            transition: 'all 0.5s ease',
          }}>
            {card.emoji}
          </div>
        </div>

        {/* Energy Pulse Effect */}
        {card.matched && (
          <div className="absolute inset-0 pointer-events-none rounded-[18px] overflow-hidden">
            <div className={`absolute inset-0 ${matchPlayer === 1 ? 'bg-blue-500/10' : 'bg-red-500/10'} animate-ping`}></div>
          </div>
        )}

        {/* Star Particles */}
        {card.matched && (
          <div className="absolute inset-0 pointer-events-none overflow-visible">
            {[...Array(8)].map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              return (
                <div
                  key={i}
                  className={`absolute rounded-full ${matchPlayer === 1 ? 'bg-blue-400' : 'bg-red-400'}`}
                  style={{
                    width: '4px',
                    height: '4px',
                    left: '50%',
                    top: '50%',
                    animation: `star-burst 0.6s ease-out forwards`,
                    animationDelay: `${i * 0.04}s`,
                    '--tx': `${Math.cos(angle) * 50}px`,
                    '--ty': `${Math.sin(angle) * 50}px`,
                  }}
                ></div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Badge */}
      {card.matched && matchPlayer && (
        <div className={`
          absolute -top-8 left-1/2 -translate-x-1/2
          ${matchPlayer === 1 ? 'text-blue-400' : 'text-red-400'}
          text-[10px] font-bold uppercase tracking-wider
          animate-float-up
          bg-black/60 backdrop-blur-sm
          px-2 py-0.5 rounded-full
          border ${matchPlayer === 1 ? 'border-blue-500/30' : 'border-red-500/30'}
          whitespace-nowrap z-20
        `}>
          {matchPlayer === 1 ? '👤 P1 Match!' : '👤 P2 Match!'}
        </div>
      )}

      {/* +1 Point */}
      {card.matched && matchPlayer && (
        <div className={`
          absolute -top-10 left-1/2 -translate-x-1/2
          ${matchPlayer === 1 ? 'text-blue-400' : 'text-red-400'}
          text-sm font-bold
          animate-float-up-score
          z-20
        `}>
          +1 ✨
        </div>
      )}
    </div>
  );
}

export default Card;