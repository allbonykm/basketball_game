import React, { useState } from 'react';
import CharacterCard from './CharacterCard';
const StartScreen = ({ onStart, defaultMode = 3 }) => {
    const [selectedMode, setSelectedMode] = useState(defaultMode);
    const modes = [
        { value: 3, label: '🏀 보통', description: '번호 3개를 맞춰라!', color: 'from-orange-500 to-orange-700', border: 'border-orange-400', ring: 'ring-orange-400', shadow: 'shadow-orange-500/30' },
        { value: 4, label: '🔥 도전', description: '번호 4개를 맞춰라!', color: 'from-red-500 to-red-700', border: 'border-red-400', ring: 'ring-red-400', shadow: 'shadow-red-500/30' },
    ];
    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-8 space-y-8 animate-fadeIn font-sans">
            <div className="text-center space-y-2">
                <h1 className="text-4xl sm:text-6xl font-black text-white drop-shadow-lg tracking-tight font-basketball">농구의 <span className="text-orange-400">신</span></h1>
                <CharacterCard name="농구의 신" imagePath="images/basketball_god.webp" isActive={false} status="내 수비를 뚫고 슛을 넣을 수 있겠어? 😏" isGod={true} />
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-6 sm:p-8 shadow-xl">
                <h2 className="text-xl sm:text-2xl font-black text-white mb-4 flex items-center gap-2">📖 게임 규칙</h2>
                <div className="space-y-3 text-white/90 text-sm sm:text-base">
                    <p className="font-semibold text-orange-300">농구의 신이 정한 비밀 번호를 맞춰보세요!</p>
                    <div className="bg-white/10 rounded-2xl p-4 space-y-2 font-mono">
                        <p className="text-white/70 text-xs uppercase tracking-widest mb-2 font-sans font-bold">예시: 정답이 1 2 3 일 때</p>
                        <div className="flex items-center gap-3">
                            <span className="bg-white/20 px-3 py-1 rounded-lg font-bold">1 2 3</span>
                            <span>→</span>
                            <span className="bg-orange-500/80 px-2 py-0.5 rounded-full text-xs font-bold font-basketball">3P</span>
                            <span className="text-yellow-400 font-bold font-sans">🏀 클린 샷!</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="bg-white/20 px-3 py-1 rounded-lg font-bold">1 3 5</span>
                            <span>→</span>
                            <span className="bg-orange-500/80 px-2 py-0.5 rounded-full text-xs font-bold font-basketball">1P</span>
                            <span className="bg-amber-600/80 px-2 py-0.5 rounded-full text-xs font-bold font-basketball">1R</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="bg-white/20 px-3 py-1 rounded-lg font-bold">4 5 6</span>
                            <span>→</span>
                            <span className="bg-slate-500/80 px-2 py-0.5 rounded-full text-xs font-bold font-basketball">A (Airshot)</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-center">
                        <div className="bg-orange-500/20 border border-orange-400/30 rounded-xl p-2"><span className="font-bold text-orange-300 font-basketball">🏀 Point (P)</span><p className="text-xs text-white/70 mt-1">숫자와 위치 모두 맞음</p></div>
                        <div className="bg-amber-500/20 border border-amber-400/30 rounded-xl p-2"><span className="font-bold text-amber-300 font-basketball">🔥 Rim (R)</span><p className="text-xs text-white/70 mt-1">숫자는 맞지만 위치 다름</p></div>
                        <div className="bg-slate-500/20 border border-slate-400/30 rounded-xl p-2"><span className="font-bold text-slate-300 font-basketball">💨 Airshot (A)</span><p className="text-xs text-white/70 mt-1">맞는 숫자가 없음</p></div>
                    </div>
                </div>
            </div>
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    {modes.map((mode) => (
                        <button key={mode.value} onClick={() => setSelectedMode(mode.value)} className={`relative bg-gradient-to-br ${mode.color} p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 ${selectedMode === mode.value ? `${mode.border} ring-4 ${mode.ring} scale-105 ${mode.shadow} shadow-2xl` : 'border-white/20 opacity-60 hover:opacity-80'}`}>
                            {selectedMode === mode.value && <div className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shadow-lg animate-bounce">✓</div>}
                            <div className="text-2xl sm:text-4xl font-black text-white mb-1 sm:mb-2 font-basketball">{mode.label}</div>
                            <p className="text-white/80 text-xs sm:text-sm font-medium font-sans">{mode.description}</p>
                        </button>
                    ))}
                </div>
            </div>
            <button onClick={() => onStart(selectedMode)} className="w-full py-5 sm:py-6 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-slate-900 font-black text-xl sm:text-2xl rounded-2xl sm:rounded-3xl shadow-2xl transition-all transform hover:scale-[1.02] active:scale-95 border-b-6 border-orange-600 font-basketball">게임 시작! 🏀</button>
        </div>
    );
};
export default StartScreen;
