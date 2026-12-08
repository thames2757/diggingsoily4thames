import { DifficultyLevel, MathOperation, MathQuestion } from '../types/game';

const LEVEL_OPERATIONS: Record<DifficultyLevel, MathOperation[]> = {
  easy: ['addition'],
  medium: ['subtraction'],
  hard: ['multiplication', 'division'],
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildOptions(correct: number): number[] {
  const candidates = new Set<number>([correct]);
  const offsets = [-10, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 10, 12];

  let safety = 0;
  while (candidates.size < 4 && safety < 80) {
    safety++;
    const offset = offsets[randomInt(0, offsets.length - 1)];
    const candidate = correct + offset;
    if (candidate >= 0 && candidate !== correct) {
      candidates.add(candidate);
    }
  }

  let fallback = 1;
  while (candidates.size < 4) {
    if (!candidates.has(correct + fallback)) {
      candidates.add(correct + fallback);
    }
    fallback++;
  }

  return shuffleArray(Array.from(candidates));
}

export function generateMathQuestion(
  level: DifficultyLevel = 'easy',
  preferredOp?: MathOperation
): MathQuestion {
  const operations = LEVEL_OPERATIONS[level];
  const operation = preferredOp ?? operations[randomInt(0, operations.length - 1)];

  let expression = '';
  let correctAnswer = 0;

  switch (operation) {
    case 'addition': {
      // Easy level: Ones and Tens addition (operands and sum stay within 1..99, no hundreds)
      const mode = randomInt(0, 2);
      let a = 0;
      let b = 0;
      if (mode === 0) {
        // Ones + Ones (1-digit + 1-digit)
        a = randomInt(2, 9);
        b = randomInt(2, 9);
      } else if (mode === 1) {
        // Tens & Ones + Ones (e.g. 24 + 5)
        a = randomInt(10, 89);
        b = randomInt(1, Math.min(9, 99 - a));
      } else {
        // Tens & Ones + Tens & Ones (sum <= 99)
        a = randomInt(10, 79);
        b = randomInt(10, 99 - a);
      }
      correctAnswer = a + b;
      expression = `${a} + ${b}`;
      break;
    }
    case 'subtraction': {
      const b = randomInt(4, 32);
      const result = randomInt(3, 42);
      const a = b + result;
      correctAnswer = result;
      expression = `${a} − ${b}`;
      break;
    }
    case 'multiplication': {
      const a = randomInt(2, 12);
      const b = randomInt(2, 12);
      correctAnswer = a * b;
      expression = `${a} × ${b}`;
      break;
    }
    case 'division': {
      const divisor = randomInt(2, 12);
      const quotient = randomInt(2, 12);
      const dividend = divisor * quotient;
      correctAnswer = quotient;
      expression = `${dividend} ÷ ${divisor}`;
      break;
    }
  }

  return {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    operation,
    expression,
    correctAnswer,
    options: buildOptions(correctAnswer),
  };
}
