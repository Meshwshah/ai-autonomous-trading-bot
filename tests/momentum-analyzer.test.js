const test = require('node:test');
const assert = require('node:assert');
const MomentumAnalyzer = require('../src/analysis/MomentumAnalyzer');

test('MomentumAnalyzer: UP momentum', () => {
  const result = MomentumAnalyzer.analyze([10, 20]);
  assert.strictEqual(result.direction, 'UP');
});

test('MomentumAnalyzer: DOWN momentum', () => {
  const result = MomentumAnalyzer.analyze([20, 10]);
  assert.strictEqual(result.direction, 'DOWN');
});

test('MomentumAnalyzer: NEUTRAL momentum', () => {
  const result = MomentumAnalyzer.analyze([10, 10]);
  assert.strictEqual(result.direction, 'NEUTRAL');
});
