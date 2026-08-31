export const CATEGORIES = {
  behavioral: { label: 'Behavioral', key: 'behavioral' },
  hr: { label: 'HR', key: 'hr' },
  situational: { label: 'Situational', key: 'situational' },
  technical: { label: 'Technical', key: 'technical' },
};

export function getCategoryKey(label) {
  const match = Object.values(CATEGORIES).find(
    (c) => c.label.toLowerCase() === String(label).toLowerCase()
  );
  return match ? match.key : 'behavioral';
}
