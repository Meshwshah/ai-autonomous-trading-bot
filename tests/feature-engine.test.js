const test = require('node:test');
const assert = require('node:assert');
const FeatureEngine = require('../src/analysis/FeatureEngine');

test('FeatureEngine: correctly calculates basic metrics', () => {
  const history = [10, 20];
  const features = FeatureEngine.extract(history);
  assert.strictEqual(features.momentum, 10);
  assert.strictEqual(features.mean, 15);
  assert.strictEqual(features.volatility, 5);
});

test('FeatureEngine: correctly calculates short/long SMA', () => {
  const history = [1, 2, 3, 4, 5, 6];
  const features = FeatureEngine.extract(history);
  // SMA Short (5): (2+3+4+5+6)/5 = 4
  assert.strictEqual(features.smaShort, 4);
});

test('FeatureEngine: handles insufficient input safely', () => {
  assert.strictEqual(FeatureEngine.extract([10]), null);
});
