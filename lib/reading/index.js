import p1 from './part-01';
import p2 from './part-02';
import p3 from './part-03';
import p4 from './part-04';

export const READINGS = [...p1, ...p2, ...p3, ...p4];
export const READING_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export function reading(slug) { return READINGS.find((r) => r.slug === slug) || null; }
export const TOTAL_READINGS = READINGS.length;
export const TOTAL_READING_QUESTIONS = READINGS.reduce((n, r) => n + r.questions.length, 0);
