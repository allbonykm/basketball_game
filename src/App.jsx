import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import StartScreen from './components/StartScreen';
function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [digitCount, setDigitCount] = useState(() => {
    const saved = localStorage.getItem('basketball_digit_mode');
    return saved ? parseInt(saved, 10) : 3;
  });
  const handleStart = (mode) => {
    setDigitCount(mode);
    localStorage.setItem('basketball_digit_mode', mode.toString());
    setGameStarted(true);
  };
  const handleBackToStart = () => setGameStarted(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-600 via-red-500 to-amber-800 text-white selection:bg-yellow-400 selection:text-slate-900 font-sans">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -right-24 w-64 h-64 bg-orange-300 rounded-full filter blur-3xl" style={{ animationDelay: '2s' }}></div>
      </div>
      <main className="relative z-10 py-6 sm:py-12">
        <div className={`transition-all duration-500 ${gameStarted ? 'animate-fadeIn' : ''}`}>
          {gameStarted ? <GameBoard digitCount={digitCount} onBackToStart={handleBackToStart} /> : <StartScreen onStart={handleStart} defaultMode={digitCount} />}
        </div>
      </main>
      <footer className="relative z-10 text-center py-8 text-white/60 text-sm font-medium font-sans">
        <p>© 20260403 조율, 백합과 함께 만든 농구의 신 게임입니다! 🏀</p>
        <p className="mt-1">모두모두 최고! 슬램덩크! 🔥</p>
      </footer>
    </div>
  );
}
export default App;
