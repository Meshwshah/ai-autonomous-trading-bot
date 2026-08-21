const test = require('node:test');
const assert = require('node:assert');
const DataValidator = require('../src/data/DataValidator');

test('DataValidator: accepts valid history', () => {
  const data = { history: [10, 11, 12] };
  assert.strictEqual(DataValidator.validate(data), true);
});

test('DataValidator: rejects missing history', () => {
  assert.throws(() => DataValidator.validate({}), /history must be an array/);
});

test('DataValidator: rejects non-numeric values', () => {
  assert.throws(() => DataValidator.validate({ history: [10, 'invalid'] }), /must be a finite number/);
});

test('DataValidator: rejects invalid volume arrays', () => {
  assert.throws(() => DataValidator.validate({ history: [10, 11], volume: [1] }), /volume array length must match history length/);
});
