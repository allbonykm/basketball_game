import React from 'react';
const ResultModal = ({ winner, onRestart, onBackToStart }) => {
    if (!winner) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300 font-sans">
            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center transform animate-in zoom-in slide-in-from-bottom-10 duration-500">
                <div className="text-8xl mb-6 animate-bounce">🏆</div>
                <h2 className="text-4xl font-black text-slate-800 mb-2 font-basketball">승리!</h2>
                <p className="text-xl text-slate-600 mb-8"><span className="font-bold text-orange-600">${winner}</span> 선수가 농구의 신을 이겼습니다!</p>
                <div className="bg-orange-50 rounded-2xl p-6 mb-8 border border-orange-100">
                    <p className="text-sm text-orange-700 font-bold uppercase tracking-widest mb-2">새로운 기록</p>
                    <p className="text-2xl font-bold text-slate-800 font-basketball">다음 경기 선공: ${winner}</p>
                </div>
                <div className="space-y-3">
                    <button onClick={onRestart} className="w-full py-4 px-8 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xl rounded-2xl shadow-lg font-basketball">다시 하기 🏀</button>
                    {onBackToStart && <button onClick={onBackToStart} className="w-full py-3 px-8 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-base rounded-2xl border border-slate-200 font-sans">🎮 모드 바꾸기</button>}
                </div>
            </div>
        </div>
    );
};
export default ResultModal;
