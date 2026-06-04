import { test } from 'node:test';
import assert from 'node:assert';
import { boats, last } from './boats.js';

test('the last boat goes at eleven', () => {
  assert.strictEqual(last(), 23);
});

test('every boat goes at a time that exists', () => {
  for (const boat of boats) assert.ok(boat.hour < 24, boat.hour + ' is not a time');
});

test('the boats are in the right order', () => {
  const hours = boats.map((boat) => boat.hour);
  assert.deepStrictEqual(hours, hours.toSorted((a, b) => a - b));
});
