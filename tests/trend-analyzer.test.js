const test = require('node:test');
const assert = require('node:assert');
const TrendAnalyzer = require('../src/analysis/TrendAnalyzer');

test('TrendAnalyzer: UP trend', () => {
  const features = { smaShort: 10, smaLong: 5, volatility: 0.1 };
  const result = TrendAnalyzer.analyze([1,2,3,4,5], features);
  assert.strictEqual(result.direction, 'UP');
  assert.ok(result.strength >= 0 && result.strength <= 1);
});

test('TrendAnalyzer: DOWN trend', () => {
  const features = { smaShort: 5, smaLong: 10, volatility: 0.1 };
  const result = TrendAnalyzer.analyze([5,4,3,2,1], features);
  assert.strictEqual(result.direction, 'DOWN');
});
