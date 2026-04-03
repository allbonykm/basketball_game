import React, { useState } from 'react';

const getInitialFallback = (name) => {
    const initial = (name || '?').charAt(0).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="150" height="150" rx="75" fill="%23f97316"/><text x="50%25" y="54%25" dominant-baseline="middle" text-anchor="middle" font-size="64" font-family="sans-serif" font-weight="bold" fill="white">${initial}</text></svg>`;
    return `data:image/svg+xml,${svg}`;
};

const CharacterCard = ({ name, imagePath, isActive, status, isGod }) => {
    const [imgError, setImgError] = useState(false);

    const cardStyles = isGod
        ? 'scale-100 sm:scale-105 bg-orange-700 border-4 sm:border-8 border-yellow-400 shadow-[0_0_50px_rgba(234,88,12,0.6)]'
        : isActive
            ? 'scale-105 sm:scale-110 ring-4 ring-yellow-400 bg-orange-50 shadow-2xl overflow-hidden'
            : 'scale-100 bg-white shadow-md grayscale opacity-70 overflow-hidden';

    const avatarSize = isGod ? 'w-32 h-32 xs:w-40 xs:h-40 sm:w-80 sm:h-80' : 'w-24 h-24 xs:w-28 xs:w-28 sm:w-40 sm:h-40';
    const avatarShape = isGod ? 'rounded-3xl' : 'rounded-full';
    const textColor = isGod ? 'text-white' : 'text-slate-800';
    const statusColor = isGod ? 'text-yellow-300' : 'text-slate-500';

    return (
        <div className={`p-2.5 sm:p-6 rounded-[1.5rem] sm:rounded-[3rem] transition-all duration-500 transform ${cardStyles} max-w-full overflow-hidden shadow-lg font-sans`}>
            <div className={`relative ${avatarSize} mx-auto overflow-hidden ${avatarShape} border-4 border-white shadow-2xl bg-white`}>
                <img
                    src={imgError ? getInitialFallback(name) : imagePath}
                    alt={name}
                    className={`w-full h-full object-cover ${!imgError ? 'contrast-[1.1] saturate-[1.1] animate-fadeIn' : ''}`}
                    style={{ backgroundColor: '#fff' }}
                    onError={() => {
                        if (!imgError) setImgError(true);
                    }}
                />
                {!isGod && isActive && <div className="absolute inset-0 ring-4 ring-inset ring-orange-500/30 rounded-full animate-pulsePointer pointer-events-none"></div>}
            </div>
            <h3 className={`mt-3 sm:mt-6 text-xl sm:text-3xl font-black text-center ${textColor} drop-shadow-lg tracking-tight font-basketball`}>{name}</h3>
            {isActive && !isGod && (
                <div className="mt-2 text-center animate-bounce">
                    <span className="px-3 py-1 bg-orange-500 text-white text-[10px] sm:text-xs font-black rounded-full uppercase tracking-widest shadow-sm">
                        내 차례!
                    </span>
                </div>
            )}
            {status && (
                <p className={`mt-3 text-lg sm:text-xl text-center font-bold ${statusColor} italic drop-shadow-md`}>"{status}"</p>
            )}
        </div>
    );
};

export default CharacterCard;
