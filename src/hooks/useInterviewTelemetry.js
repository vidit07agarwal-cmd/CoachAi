import { useEffect, useMemo, useRef, useState } from 'react';
import { FILLER_WORDS, STRICT_FILLER_WORDS, STAR_KEYWORDS } from '../utils/speechKeywords';

function countWords(text) {
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).length;
}

function countFillerWords(text, fillerList) {
  const lower = text.toLowerCase();
  return fillerList.reduce((count, phrase) => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matches = lower.match(new RegExp(`\\b${escaped}\\b`, 'g'));
    return count + (matches ? matches.length : 0);
  }, 0);
}

function detectStarElements(text) {
  const lower = text.toLowerCase();
  const detected = {};
  Object.entries(STAR_KEYWORDS).forEach(([element, phrases]) => {
    detected[element] = phrases.some((phrase) => lower.includes(phrase));
  });
  return detected;
}

/**
 * useInterviewTelemetry
 *
 * Derives REAL, transcript-based metrics (words-per-minute, filler word
 * count, STAR element coverage) from the live speech transcript.
 *
 * NOTE on face analysis: real-time eye-contact/composure tracking requires
 * a computer-vision model (e.g. face-api.js, MediaPipe FaceMesh) which is
 * intentionally out of scope for this frontend-only phase (no backend, no
 * external ML services wired up). The `faceAnalysis` values below are a
 * clearly-labeled simulation driven by elapsed recording time so the UI is
 * fully interactive today — swap `simulateFaceAnalysis()` for a real
 * face-tracking hook later without changing any consuming component.
 */
export default function useInterviewTelemetry({
  transcript,
  elapsedSeconds,
  isActive,
  strictFillerDetection = false,
}) {
  const [faceAnalysis, setFaceAnalysis] = useState({ eyeContact: 'Good', composure: 'Steady' });
  const tickRef = useRef(0);

  const wordCount = useMemo(() => countWords(transcript), [transcript]);

  const wpm = useMemo(() => {
    if (elapsedSeconds < 3) return 0;
    return Math.round((wordCount / elapsedSeconds) * 60);
  }, [wordCount, elapsedSeconds]);

  const fillerList = strictFillerDetection ? STRICT_FILLER_WORDS : FILLER_WORDS;
  const fillerCount = useMemo(() => countFillerWords(transcript, fillerList), [transcript, fillerList]);

  const starElements = useMemo(() => detectStarElements(transcript), [transcript]);
  const starScore = Object.values(starElements).filter(Boolean).length;

  // Simulated face analysis — see note above.
  useEffect(() => {
    if (!isActive) return undefined;

    const interval = setInterval(() => {
      tickRef.current += 1;
      const eyeContactGood = tickRef.current % 7 !== 0; // occasional dip, mostly "Good"
      const composureSteady = tickRef.current % 5 !== 0; // occasional "Shifting"
      setFaceAnalysis({
        eyeContact: eyeContactGood ? 'Good' : 'Look at camera',
        composure: composureSteady ? 'Steady' : 'Shifting',
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  const confidenceScore = useMemo(() => {
    if (elapsedSeconds < 3) return null;
    let score = 100;
    score -= Math.min(fillerCount * 6, 40);
    if (wpm < 100 || wpm > 160) score -= 15;
    score -= (4 - starScore) * 8;
    if (faceAnalysis.eyeContact !== 'Good') score -= 8;
    if (faceAnalysis.composure !== 'Steady') score -= 8;
    return Math.max(0, Math.min(100, Math.round(score)));
  }, [fillerCount, wpm, starScore, faceAnalysis, elapsedSeconds]);

  const confidenceLabel = useMemo(() => {
    if (confidenceScore === null) return 'Waiting…';
    if (confidenceScore >= 80) return 'Excellent';
    if (confidenceScore >= 60) return 'Good';
    if (confidenceScore >= 40) return 'Fair';
    return 'Poor';
  }, [confidenceScore]);

  return {
    wordCount,
    wpm,
    fillerCount,
    starElements,
    starScore,
    faceAnalysis,
    confidenceScore,
    confidenceLabel,
  };
}
