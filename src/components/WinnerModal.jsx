import React, { useEffect, useState, useRef } from 'react';

function WinnerModal({ winner, player1Score, player2Score, restartGame, goHome, gameMode }) {
  const [showCelebration, setShowCelebration] = useState(true);
  const [confetti, setConfetti] = useState([]);
  const [balloons, setBalloons] = useState([]);
  const [fireworks, setFireworks] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [stars, setStars] = useState([]);
  const [screenShake, setScreenShake] = useState(false);
  const [confettiCannons, setConfettiCannons] = useState([]);
  const [streamers, setStreamers] = useState([]);
  const audioContextRef = useRef(null);

  // Get winner name
  // Get winner name
const getWinnerName = () => {

  if (
    winner === "👤 Player 1" ||
    winner === "Player 1"
  ) {
    return "Player 1";
  }

  if (
    winner === "👤 Player 2" ||
    winner === "Player 2"
  ) {
    return "Player 2";
  }

  if (
    winner === "🤖 Computer" ||
    winner === "Computer"
  ) {
    return "Computer";
  }

  if (
    winner === "🤝 Draw" ||
    winner === "Draw"
  ) {
    return "Draw";
  }

  return winner || "Winner";
};

  const getWinnerEmoji = () => {
    if (winner === 1) return '👤';
    if (winner === 2) {
      return gameMode === 'computer' ? '🤖' : '👤';
    }
    return '🎮';
  };

  // ===== PLEASANT VICTORY AUDIO =====
  const playVictoryAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }
      const ctx = audioContextRef.current;

      // Helper: Play a pleasant note with soft attack and release
      const playPleasantNote = (freq, duration, type = 'sine', volume = 0.15, delay = 0) => {
        setTimeout(() => {
          try {
            // Main note with soft envelope
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            
            // Soft attack and release (no clicks)
            gain.gain.setValueAtTime(0.001, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration);

            // Add gentle harmony (soft and pleasant)
            if (volume > 0.1) {
              const osc2 = ctx.createOscillator();
              const gain2 = ctx.createGain();
              osc2.type = 'sine';
              osc2.frequency.setValueAtTime(freq * 1.25, ctx.currentTime);
              gain2.gain.setValueAtTime(0.001, ctx.currentTime);
              gain2.gain.linearRampToValueAtTime(volume * 0.25, ctx.currentTime + 0.05);
              gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
              osc2.connect(gain2);
              gain2.connect(ctx.destination);
              osc2.start(ctx.currentTime);
              osc2.stop(ctx.currentTime + duration);
            }
          } catch (e) {}
        }, delay * 1000);
      };

      // 1. GENTLE PARTY POPPER (Soft, not harsh)
      const playGentlePopper = () => {
        // Soft noise burst (not loud)
        const bufferSize = ctx.sampleRate * 0.3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          const t = i / ctx.sampleRate;
          const envelope = Math.exp(-t * 6);
          data[i] = (Math.random() * 2 - 1) * envelope * 0.25;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        noise.connect(gainNode);
        gainNode.connect(ctx.destination);
        noise.start(ctx.currentTime);
        noise.stop(ctx.currentTime + 0.3);

        // Gentle sparkle (soft high frequencies)
        for (let i = 0; i < 15; i++) {
          setTimeout(() => {
            try {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(1500 + Math.random() * 1000, ctx.currentTime);
              gain.gain.setValueAtTime(0.001, ctx.currentTime);
              gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(ctx.currentTime);
              osc.stop(ctx.currentTime + 0.08);
            } catch (e) {}
          }, i * 20 + Math.random() * 30);
        }
      };

      // 2. PLEASANT APPLAUSE (Soft, rhythmic)
      const playPleasantApplause = () => {
        // Soft clapping
        for (let i = 0; i < 25; i++) {
          setTimeout(() => {
            try {
              const bufferSize = ctx.sampleRate * 0.015;
              const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
              const data = buffer.getChannelData(0);
              for (let j = 0; j < bufferSize; j++) {
                data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.15));
              }
              const noise = ctx.createBufferSource();
              noise.buffer = buffer;
              const gainNode = ctx.createGain();
              gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
              gainNode.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.005);
              gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.015);
              noise.connect(gainNode);
              gainNode.connect(ctx.destination);
              noise.start(ctx.currentTime);
              noise.stop(ctx.currentTime + 0.015);
            } catch (e) {}
          }, 600 + i * 70 + Math.random() * 30);
        }

        // Soft "cheer" (musical)
        const cheerNotes = [523, 587, 659, 784];
        cheerNotes.forEach((freq, i) => {
          playPleasantNote(freq, 0.15, 'sine', 0.05, 0.8 + i * 0.1);
        });
      };

      // 3. HAPPY CELEBRATION MELODY (Like a victory fanfare)
      const playVictoryMelody = () => {
        const melody = [
          { freq: 523, dur: 0.2, vol: 0.15, delay: 1.2 },
          { freq: 587, dur: 0.2, vol: 0.15, delay: 1.35 },
          { freq: 659, dur: 0.2, vol: 0.15, delay: 1.5 },
          { freq: 784, dur: 0.3, vol: 0.2, delay: 1.7 },
          { freq: 880, dur: 0.25, vol: 0.2, delay: 2.0 },
          { freq: 988, dur: 0.25, vol: 0.2, delay: 2.2 },
          { freq: 1175, dur: 0.35, vol: 0.25, delay: 2.5 },
          { freq: 1318, dur: 0.4, vol: 0.3, delay: 2.9 },
        ];

        melody.forEach((note) => {
          playPleasantNote(note.freq, note.dur, 'sine', note.vol, note.delay);
        });

        // Soft sparkle at the end
        setTimeout(() => {
          [1047, 1318, 1568].forEach((freq, i) => {
            playPleasantNote(freq, 0.15, 'sine', 0.06, i * 0.08);
          });
        }, 3500);
      };

      // 4. GENTLE FIREWORK BURSTS (Soft, pleasant)
      const playGentleFireworks = () => {
        const chords = [
          [523, 659, 784],
          [659, 784, 988],
          [784, 988, 1175],
        ];

        chords.forEach((chord, chordIndex) => {
          setTimeout(() => {
            chord.forEach((freq, i) => {
              playPleasantNote(freq, 0.4, 'sine', 0.08, i * 0.05);
            });
          }, 3800 + chordIndex * 700);
        });

        // Final soft chord
        setTimeout(() => {
          [523, 659, 784, 1047].forEach((freq, i) => {
            playPleasantNote(freq, 0.5, 'sine', 0.1, i * 0.06);
          });
        }, 5500);
      };

      // Play all audio with soft timing
      setTimeout(playGentlePopper, 100);
      setTimeout(playPleasantApplause, 400);
      setTimeout(playVictoryMelody, 600);
      setTimeout(playGentleFireworks, 3000);

      // Final "ta-da" moment
      setTimeout(() => {
        [784, 1047, 1318, 1568].forEach((freq, i) => {
          playPleasantNote(freq, 0.3, 'sine', 0.12, i * 0.06);
        });
      }, 6000);

    } catch (e) {
      console.log('Audio not supported');
    }
  };

  // ===== GENERATE VISUAL EFFECTS =====
  useEffect(() => {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#ff9f43', '#00d2d3', '#ff4757', '#2ed573', '#ff6348', '#7bed9f', '#e056a0', '#f0932b'];
    const newConfetti = [];
    const newBalloons = [];
    const newFireworks = [];
    const newSparkles = [];
    const newStars = [];
    const newCannons = [];
    const newStreamers = [];

    // ===== CONFETTI CANNONS =====
    for (let c = 0; c < 2; c++) {
      const particles = [];
      const isLeft = c === 0;
      for (let i = 0; i < 150; i++) {
        const angle = (isLeft ? -30 : 30) + Math.random() * 60;
        const distance = 50 + Math.random() * 80;
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push({
          x: (isLeft ? 0 : 100) + (isLeft ? 1 : -1) * Math.cos(angle * Math.PI / 180) * distance,
          y: 100 - Math.sin(angle * Math.PI / 180) * distance * 0.8,
          size: 4 + Math.random() * 10,
          color: color,
          delay: Math.random() * 0.3,
          rotation: Math.random() * 360,
        });
      }
      newCannons.push({
        id: c,
        x: isLeft ? 0 : 100,
        y: 100,
        particles: particles,
        isLeft: isLeft,
      });
    }

    // ===== STREAMERS =====
    for (let i = 0; i < 40; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      newStreamers.push({
        id: i,
        x: 5 + Math.random() * 90,
        y: -5 - Math.random() * 20,
        color: color,
        width: 3 + Math.random() * 5,
        height: 20 + Math.random() * 30,
        delay: Math.random() * 0.5,
        duration: 3 + Math.random() * 3,
        rotation: Math.random() * 360,
      });
    }

    // ===== CONFETTI =====
    for (let i = 0; i < 300; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 4 + Math.random() * 12;
      newConfetti.push({
        id: i,
        x: Math.random() * 100,
        y: -10 - Math.random() * 30,
        color: color,
        size: size,
        rotation: Math.random() * 360,
        delay: 0.3 + Math.random() * 4,
        duration: 4 + Math.random() * 4,
        width: size * (0.5 + Math.random()),
        height: size * (0.3 + Math.random() * 0.7),
        shape: Math.random() > 0.5 ? 'rounded-sm' : 'rounded-full',
      });
    }

    // ===== BALLOONS =====
    const balloonColors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#ff9f43', '#00d2d3', '#ff4757', '#2ed573', '#ff6348', '#7bed9f'];
    for (let i = 0; i < 50; i++) {
      const size = 40 + Math.random() * 45;
      const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      newBalloons.push({
        id: i,
        x: 2 + Math.random() * 96,
        y: 100 + Math.random() * 40,
        color: color,
        size: size,
        delay: Math.random() * 7,
        duration: 6 + Math.random() * 5,
        rotation: (Math.random() - 0.5) * 30,
        shadow: color + '60',
      });
    }

    // ===== FIREWORKS =====
    for (let i = 0; i < 15; i++) {
      const centerX = 10 + Math.random() * 80;
      const centerY = 10 + Math.random() * 50;
      const particles = [];
      const numParticles = 40 + Math.floor(Math.random() * 50);
      const fireworkColor = colors[Math.floor(Math.random() * colors.length)];
      for (let j = 0; j < numParticles; j++) {
        const angle = (Math.PI * 2 * j) / numParticles + Math.random() * 0.2;
        const distance = 50 + Math.random() * 100;
        particles.push({
          x: centerX + Math.cos(angle) * distance,
          y: centerY + Math.sin(angle) * distance,
          size: 2 + Math.random() * 6,
          delay: Math.random() * 0.5,
          color: fireworkColor,
        });
      }
      newFireworks.push({
        id: i,
        x: centerX,
        y: centerY,
        color: fireworkColor,
        particles: particles,
        delay: i * 0.6 + Math.random() * 0.3,
      });
    }

    // ===== SPARKLES =====
    for (let i = 0; i < 100; i++) {
      newSparkles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 5,
        delay: Math.random() * 7,
        color: '#ffd700',
        duration: 1 + Math.random() * 2,
      });
    }

    // ===== STARS =====
    for (let i = 0; i < 50; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 3 + Math.random() * 6,
        delay: Math.random() * 8,
        color: '#fff',
      });
    }

    setConfetti(newConfetti);
    setBalloons(newBalloons);
    setFireworks(newFireworks);
    setSparkles(newSparkles);
    setStars(newStars);
    setConfettiCannons(newCannons);
    setStreamers(newStreamers);

    // Screen shake effect
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 800);

    // Play audio
    setTimeout(() => {
      playVictoryAudio();
    }, 200);

    // Auto hide celebration after 10 seconds
    const timer = setTimeout(() => {
      setShowCelebration(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ===== CELEBRATION OVERLAY ===== */}
      {showCelebration && (
        <div className={`fixed inset-0 pointer-events-none z-50 overflow-hidden celebration-overlay ${screenShake ? 'animate-screen-shake' : ''}`}>
          
          {/* ===== CONFETTI CANNONS ===== */}
          {confettiCannons.map((cannon) => (
            <div
              key={cannon.id}
              className="absolute"
              style={{
                left: `${cannon.x}%`,
                bottom: '0',
                transform: cannon.isLeft ? 'rotate(-15deg)' : 'rotate(15deg)',
              }}
            >
              {cannon.particles.map((p, idx) => (
                <div
                  key={idx}
                  className="absolute rounded-sm"
                  style={{
                    left: `${p.x - (cannon.isLeft ? 0 : 100)}%`,
                    top: `${-p.y}%`,
                    width: `${p.size}px`,
                    height: `${p.size * 0.6}px`,
                    backgroundColor: p.color,
                    transform: `rotate(${p.rotation}deg)`,
                    animation: `cannonBlast 1.2s ease-out forwards`,
                    animationDelay: `${p.delay}s`,
                    boxShadow: `0 0 10px ${p.color}40`,
                    opacity: 0,
                  }}
                ></div>
              ))}
            </div>
          ))}

          {/* ===== STREAMERS ===== */}
          {streamers.map((streamer) => (
            <div
              key={streamer.id}
              className="absolute"
              style={{
                left: `${streamer.x}%`,
                top: `${streamer.y}%`,
                width: `${streamer.width}px`,
                height: `${streamer.height}px`,
                backgroundColor: streamer.color,
                transform: `rotate(${streamer.rotation}deg)`,
                animation: `streamerFall ${streamer.duration}s ease-in forwards`,
                animationDelay: `${streamer.delay}s`,
                opacity: 0,
                borderRadius: '2px',
              }}
            ></div>
          ))}

          {/* ===== FIREWORKS ===== */}
          {fireworks.map((fw) => (
            <div
              key={fw.id}
              className="absolute"
              style={{
                left: `${fw.x}%`,
                top: `${fw.y}%`,
                animation: 'fade-in 0.5s ease forwards',
                animationDelay: `${fw.delay}s`,
              }}
            >
              {fw.particles.map((p, idx) => (
                <div
                  key={idx}
                  className="absolute rounded-full"
                  style={{
                    left: `${p.x - fw.x}%`,
                    top: `${p.y - fw.y}%`,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    boxShadow: `0 0 20px ${p.color}80`,
                    animation: 'fireworkParticle 1.2s ease-out forwards',
                    animationDelay: `${p.delay}s`,
                    opacity: 0,
                  }}
                ></div>
              ))}
            </div>
          ))}

          {/* ===== STARS ===== */}
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute clip-star"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size * 2}px`,
                height: `${star.size * 2}px`,
                backgroundColor: star.color,
                animation: 'starPulse 2s ease-in-out infinite',
                animationDelay: `${star.delay}s`,
                opacity: 0.5,
              }}
            ></div>
          ))}

          {/* ===== CONFETTI ===== */}
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className={`absolute ${piece.shape}`}
              style={{
                left: `${piece.x}%`,
                top: `${piece.y}%`,
                width: `${piece.width}px`,
                height: `${piece.height}px`,
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotation}deg)`,
                animation: `confettiFall ${piece.duration}s ease-in forwards`,
                animationDelay: `${piece.delay}s`,
                boxShadow: `0 2px 10px ${piece.color}40`,
              }}
            ></div>
          ))}

          {/* ===== BALLOONS ===== */}
          {balloons.map((balloon) => (
            <div
              key={balloon.id}
              className="absolute"
              style={{
                left: `${balloon.x}%`,
                bottom: '-15%',
                animation: `balloonRise ${balloon.duration}s ease-out forwards`,
                animationDelay: `${balloon.delay}s`,
                transform: `rotate(${balloon.rotation}deg)`,
              }}
            >
              <div
                className="relative rounded-full"
                style={{
                  width: `${balloon.size}px`,
                  height: `${balloon.size * 1.25}px`,
                  backgroundColor: balloon.color,
                  boxShadow: `0 0 50px ${balloon.shadow}, inset -8px -8px 25px rgba(0,0,0,0.15)`,
                }}
              >
                <div className="absolute top-[12%] left-[18%] w-[35%] h-[30%] rounded-full bg-white/40 transform -rotate-12"></div>
                <div className="absolute top-[18%] left-[22%] w-[15%] h-[15%] rounded-full bg-white/60 transform -rotate-12"></div>
                <div 
                  className="absolute bottom-[-10px] left-1/2 -translate-x-1/2"
                  style={{
                    width: '4px',
                    height: '14px',
                    backgroundColor: balloon.color,
                    borderRadius: '2px',
                    opacity: 0.7,
                  }}
                ></div>
                <div 
                  className="absolute bottom-[-24px] left-1/2 -translate-x-1/2"
                  style={{
                    width: '1px',
                    height: '35px',
                    background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(255,255,255,0.05))',
                  }}
                ></div>
              </div>
            </div>
          ))}

          {/* ===== SPARKLES ===== */}
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="absolute rounded-full animate-sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                width: `${sparkle.size}px`,
                height: `${sparkle.size}px`,
                backgroundColor: sparkle.color,
                boxShadow: `0 0 30px ${sparkle.color}80`,
                animationDelay: `${sparkle.delay}s`,
                animationDuration: `${sparkle.duration}s`,
              }}
            ></div>
          ))}

          {/* ===== WINNER TEXT ===== */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center z-20 w-full px-4">
            <div className="text-8xl sm:text-9xl md:text-[100px] font-black animate-bounce-subtle">
              🏆
            </div>
            
            <div className="winner-text text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mt-3">
              CONGRATULATIONS, {getWinnerName()}! 🎊
            </div>
            
            <div className="text-white/90 text-xl sm:text-2xl md:text-3xl font-bold mt-2 animate-pulse">
              ✨ MEMORY MASTER! ✨
            </div>
            
            <div className="flex justify-center gap-4 mt-4">
              <span className="text-3xl animate-bounce-subtle">⭐</span>
              <span className="text-3xl animate-bounce-subtle" style={{ animationDelay: '0.3s' }}>🌟</span>
              <span className="text-3xl animate-bounce-subtle" style={{ animationDelay: '0.6s' }}>⭐</span>
              <span className="text-3xl animate-bounce-subtle" style={{ animationDelay: '0.9s' }}>🌟</span>
              <span className="text-3xl animate-bounce-subtle" style={{ animationDelay: '1.2s' }}>⭐</span>
            </div>

            {/* Golden Particles */}
            <div className="relative mt-6 h-16">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: '6px',
                    height: '6px',
                    backgroundColor: '#ffd700',
                    boxShadow: '0 0 15px #ffd700',
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${i * 30}deg) translateX(-80px)`,
                    animation: `rotate-particle 3s linear infinite`,
                    animationDelay: `${i * 0.25}s`,
                  }}
                ></div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto relative z-30">
              <button
                onClick={restartGame}
                className="px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold text-lg sm:text-xl rounded-2xl shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 btn-shine"
              >
                <span className="text-xl">🔄</span>
                Play Again
                <span className="text-lg">✨</span>
              </button>

              <button
                onClick={goHome}
                className="px-8 sm:px-10 py-3.5 sm:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl border border-white/20 hover:border-white/30 text-white font-bold text-lg sm:text-xl transition-all duration-300 flex items-center gap-3"
              >
                <span className="text-xl">🏠</span>
                Home
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== WINNER MODAL (Fallback) ===== */}
      {!showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 animate-fade-in p-4">
          <div className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-white/10 shadow-2xl animate-slide-up relative overflow-hidden">
            
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl"></div>

            <div className="text-center mb-4 relative z-10">
              <div className="inline-block text-6xl sm:text-7xl animate-bounce-subtle">🏆</div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
                {getWinnerEmoji()} {getWinnerName()} Wins!
              </h2>
              <p className="text-white/60 text-xs sm:text-sm mt-1">
                🎯 Great game! You matched all pairs!
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 mb-6 relative z-10">
              <div className="flex justify-around">
                <div className="text-center">
                  <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wider">Player 1</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{player1Score}</p>
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wider">vs</p>
                  <p className="text-2xl sm:text-3xl text-white/40">⚔️</p>
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wider">
                    {gameMode === 'computer' ? 'Computer' : 'Player 2'}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{player2Score}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 relative z-10">
              <button
                onClick={restartGame}
                className="flex-1 py-3 sm:py-3.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold text-sm sm:text-base rounded-xl shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 btn-shine"
              >
                <span className="text-lg">🔄</span>
                Play Again
                <span className="text-base">✨</span>
              </button>
              <button
                onClick={goHome}
                className="flex-1 py-3 sm:py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 text-white font-bold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span className="text-lg">🏠</span>
                Home
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default WinnerModal;