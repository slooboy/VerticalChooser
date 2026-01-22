import { CONFIG } from './config.js';

// Function to get row label (A-Z, then AA, AB, etc.)
export function getRowLabel(rowIndex) {
    if (rowIndex < 26) {
        return CONFIG.letters[rowIndex];
    } else {
        const firstLetter = CONFIG.letters[Math.floor((rowIndex - 26) / 26)];
        const secondLetter = CONFIG.letters[(rowIndex - 26) % 26];
        return firstLetter + secondLetter;
    }
}

// Function to get row heading label based on absolute row index
// Headings are fixed to specific rows and move with them
export function getRowHeading(rowIndex) {
    const baseCenterRowIndex = Math.floor(CONFIG.rows / 2); // 14 (row O) - the initial center row
    const offset = rowIndex - baseCenterRowIndex;
    
    if (offset === 0) return 'FOR YOU';
    if (offset === -1) return 'TODAY';
    if (offset === -2) return 'THIS WEEK';
    if (offset === -3) return 'ONGOING';
    if (offset === -4) return 'COMING UP';
    if (offset === 1) return 'WHAT\'S HOT';
    if (offset === 2) return 'CULTURE';
    if (offset === 3) return 'ACTIVITIES';
    
    return ''; // No heading for other rows
}

// Function to get scale for a position relative to center
export function getScaleForPosition(position) {
    const distance = Math.abs(position);
    if (distance === 0) return 1.0;
    if (distance === 1) return 0.66;
    if (distance === 2) return 0.5;
    if (distance === 3) return 0.4;
    if (distance === 4) return 0.33;
    return 1 / (1 + distance * 0.5);
}

// Function to get height for a position
export function getHeightForPosition(position) {
    return CONFIG.baseHeight * getScaleForPosition(position);
}
