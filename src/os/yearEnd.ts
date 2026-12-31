/** The computer is set on the last day of 2026. Visitors who arrive later are told they are revisiting it. */
export const LAST_DAY = new Date(2026, 11, 31);
export const yearEnded = (now = new Date()) => now >= new Date(2027, 0, 1);
