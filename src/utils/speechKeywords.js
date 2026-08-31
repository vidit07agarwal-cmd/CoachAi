/**
 * Filler words checked against the live transcript to compute the
 * "Filler Words" telemetry metric. Word-boundary matched, case-insensitive.
 */
export const FILLER_WORDS = ['um', 'uh', 'uhh', 'umm', 'like', 'you know', 'actually', 'basically', 'sort of', 'kind of'];

// A stricter list used when "Strict Filler Word Detection" is enabled in Settings —
// catches shorter/softer hesitation sounds too.
export const STRICT_FILLER_WORDS = [...FILLER_WORDS, 'so', 'i mean', 'right', 'okay so'];

/**
 * Lightweight keyword heuristic for STAR method coverage.
 * This is a simple, transparent heuristic (not real NLP) — it looks for
 * common phrasing patterns that map to each STAR element.
 */
export const STAR_KEYWORDS = {
  situation: ['the situation', 'at the time', 'we were', 'i was working on', 'context was'],
  task: ['my task', 'i needed to', 'the goal was', 'i was responsible', 'needed to'],
  action: ['so i', 'i decided', 'i took the initiative', 'my approach', 'i implemented', 'i worked'],
  result: ['as a result', 'in the end', 'the outcome', 'we achieved', 'this led to', 'ultimately'],
};
