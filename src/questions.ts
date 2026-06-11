interface Question {
  id: number;
  expression: string;
  correctAnswer: number;
  options: number[];
  level: number;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface LevelConfig {
  maxNum: number;
  ops: ('+' | '-' | '*')[];
  optionOffset: number;
}

const LEVEL_CONFIGS: Record<number, LevelConfig> = {
  1: { maxNum: 10, ops: ['+', '-'], optionOffset: 3 },
  2: { maxNum: 20, ops: ['+', '-'], optionOffset: 5 },
  3: { maxNum: 50, ops: ['+', '-'], optionOffset: 8 },
  4: { maxNum: 100, ops: ['+', '-'], optionOffset: 10 },
  5: { maxNum: 100, ops: ['+', '-', '*'], optionOffset: 15 },
};

function getLevelConfig(level: number): LevelConfig {
  const l = Math.max(1, Math.min(5, level));
  return LEVEL_CONFIGS[l];
}

function generateQuestion(id: number, level: number = 3): Question {
  const config = getLevelConfig(level);
  const op = config.ops[randInt(0, config.ops.length - 1)];
  let a: number, b: number, answer: number;

  if (op === '+') {
    a = randInt(1, config.maxNum);
    b = randInt(1, config.maxNum);
    answer = a + b;
  } else if (op === '-') {
    a = randInt(2, config.maxNum);
    b = randInt(1, a);
    answer = a - b;
  } else {
    a = randInt(2, Math.min(12, Math.floor(config.maxNum / 10)));
    b = randInt(2, Math.min(12, Math.floor(config.maxNum / 10)));
    answer = a * b;
  }

  const expression = `${a} ${op} ${b}`;

  const optionSet = new Set<number>([answer]);
  while (optionSet.size < 3) {
    const offset = randInt(1, config.optionOffset) * (Math.random() < 0.5 ? 1 : -1);
    const fake = answer + offset;
    if (fake >= 0 && fake !== answer) {
      optionSet.add(fake);
    }
  }

  return { id, expression, correctAnswer: answer, options: shuffle([...optionSet]), level };
}

export function generateQuestions(count: number = 50, level: number = 3): Question[] {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion(i + 1, level));
  }
  return questions;
}

export function generateOneQuestion(id: number, level: number = 3): Question {
  return generateQuestion(id, level);
}

export type { Question };
