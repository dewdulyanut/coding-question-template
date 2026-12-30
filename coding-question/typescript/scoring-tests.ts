import { add } from './solution';

function assertEqual(actual: number, expected: number, label: string): void {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

assertEqual(add(0, 0), 0, 'add(0, 0)');
assertEqual(add(100, 250), 350, 'add(100, 250)');
assertEqual(add(-5, -7), -12, 'add(-5, -7)');
assertEqual(add(123456, 654321), 777777, 'add(123456, 654321)');
console.log('scoring tests passed');
