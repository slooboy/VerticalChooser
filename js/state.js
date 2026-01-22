// Shared application state
import { CONFIG } from './config.js';

export const state = {
    scrollOffset: 0,
    isDragging: false,
    isSnapping: false,
    startY: 0,
    startScrollOffset: 0,
    currentScale: 1,
    rowWrappers: [],
    allEvents: []
};
