/**
 * Generates unique random digits from 0-9.
 * @param {number} length - Number of digits to generate (default: 3)
 * @returns {number[]}
 */
export const generateTargetNumber = (length = 3) => {
    const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const result = [];
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * (digits.length));
        result.push(digits.splice(randomIndex, 1)[0]);
    }
    return result;
};

export const checkGuess = (target, guess) => {
    let point = 0;
    let rim = 0;
    guess.forEach((digit, index) => {
        if (digit === target[index]) {
            point++;
        } else if (target.includes(digit)) {
            rim++;
        }
    });
    return { point, rim, airshot: point === 0 && rim === 0 };
};

const STORAGE_KEY = 'basketball_game_record';
export const loadGameRecord = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : { lastWinner: null, score: { Choyul: 0, Gecko: 0 } };
};
export const saveGameRecord = (record) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
};
