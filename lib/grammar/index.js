import p1 from './part-01';
import p2 from './part-02';
import p3 from './part-03';
import p4 from './part-04';
import p5 from './part-05';
import p6 from './part-06';
import p7 from './part-07';
import p8 from './part-08';
import p9 from './part-09';
import p10 from './part-10';
import p11 from './part-11';
import p12 from './part-12';

export const GRAMMAR = [...p1, ...p2, ...p3, ...p4, ...p5, ...p6, ...p7, ...p8, ...p9, ...p10, ...p11, ...p12];

export const GRAMMAR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export function grammarTopic(slug) {
  return GRAMMAR.find((g) => g.slug === slug) || null;
}

export function grammarByLevel(level) {
  return GRAMMAR.filter((g) => g.level === level);
}

export const TOTAL_GRAMMAR = GRAMMAR.length;
export const TOTAL_GRAMMAR_EXERCISES = GRAMMAR.reduce((n, g) => n + g.exercises.length, 0);
