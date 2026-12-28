// A conversation holds at most this many turns, counting both sides.
export const maxChatMessages = 50;

// From this many turns on, the limit banner warns that the end is near.
export const chatWarnThreshold = 45;

// The scroll-to-bottom button shows past this distance from the bottom...
export const scrollShowThresholdPx = 160;

// ...and goes away only within this nearer distance, so it cannot flicker on the boundary.
export const scrollHideThresholdPx = 40;
