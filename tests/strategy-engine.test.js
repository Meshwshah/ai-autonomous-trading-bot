const test = require('node:test');
const assert = require('node:assert');
const StrategyEngine = require('../src/engine/StrategyEngine');

test('StrategyEngine: strong upward history returns UP', () => {
  const result = StrategyEngine.analyze([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.strictEqual(result.direction, 'UP');
  assert.ok(result.score > 0);
  assert.ok(result.confidence > 0);
});

test('StrategyEngine: strong downward history returns DOWN', () => {
  const result = StrategyEngine.analyze([20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10]);
  assert.strictEqual(result.direction, 'DOWN');
});

test('StrategyEngine: sideways history returns NEUTRAL', () => {
  const result = StrategyEngine.analyze([10, 10.1, 9.9, 10, 10.1, 9.9, 10]);
  assert.strictEqual(result.direction, 'NEUTRAL');
});

test('StrategyEngine: insufficient history returns NEUTRAL', () => {
  const result = StrategyEngine.analyze([10, 11]);
  assert.strictEqual(result.direction, 'NEUTRAL');
});

test('StrategyEngine: result contains required fields and valid ranges', () => {
  const result = StrategyEngine.analyze([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  
  assert.ok(['UP', 'DOWN', 'NEUTRAL'].includes(result.direction));
  assert.ok(result.score >= 0 && result.score <= 1);
  assert.ok(result.confidence >= 0 && result.confidence <= 1);
  assert.ok(result.consensus >= 0 && result.consensus <= 1);
  assert.ok(typeof result.regime === 'string');
  
  // Safety checks
  assert.ok(!Number.isNaN(result.score));
  assert.ok(!Number.isNaN(result.confidence));
  assert.ok(Number.isFinite(result.score));
  assert.ok(Number.isFinite(result.confidence));
});
