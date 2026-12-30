import { add } from './solution';

function assertEqual(actual: number, expected: number, label: string): void {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

assertEqual(add(2, 3), 5, 'add(2, 3)');
assertEqual(add(-1, 1), 0, 'add(-1, 1)');
console.log('public tests passed');
