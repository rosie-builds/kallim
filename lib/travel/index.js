import p1 from './part-01';
import p2 from './part-02';
export const TRAVEL = [...p1, ...p2];
export function travelScript(slug) { return TRAVEL.find((t) => t.slug === slug) || null; }
export const TOTAL_TRAVEL = TRAVEL.length;
