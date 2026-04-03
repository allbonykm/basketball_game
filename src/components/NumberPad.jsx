import React from 'react';
const NumberPad = ({ onNumberClick, onDelete, onEnter, currentGuess, digitCount = 3 }) => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    return (
        <div className="bg-white/60 backdrop-blur-md p-4 sm:p-6 rounded-[2.5rem] border border-white/40 shadow-2xl">
            <div className="grid grid-cols-5 gap-2 sm:gap-3 mb-4">
                {numbers.map((num) => (
                    <button key={num} onClick={() => onNumberClick(num)} disabled={currentGuess.length >= digitCount || currentGuess.includes(num)} className="h-14 sm:h-16 flex items-center justify-center bg-white hover:bg-orange-50 disabled:bg-slate-100 disabled:text-slate-300 text-2xl font-black text-slate-700 rounded-2xl shadow-sm transition-all border-b-4 border-slate-200">
                        {num}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <button onClick={onDelete} className="py-4 bg-red-100 hover:bg-red-200 text-red-600 font-bold rounded-2xl border-b-4 border-red-200 font-sans">지우기</button>
                <button onClick={onEnter} disabled={currentGuess.length < digitCount} className="py-4 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white font-bold rounded-2xl border-b-4 border-orange-800 font-sans">슛! 🏀</button>
            </div>
        </div>
    );
};
export default NumberPad;
