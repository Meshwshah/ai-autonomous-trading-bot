const test = require('node:test');
const assert = require('node:assert');
const MeanReversionAnalyzer = require('../src/analysis/MeanReversionAnalyzer');

test('MeanReversionAnalyzer: identifies signals', () => {
  const history = [10, 10, 10, 10, 20];
  const features = { mean: 12, volatility: 4 };
  const result = MeanReversionAnalyzer.analyze(history, features);
  assert.strictEqual(result.direction, 'DOWN'); // High deviation revert down
});

test('MeanReversionAnalyzer: identifies regimes', () => {
  const features = { mean: 10, volatility: 1 };
  const result = MeanReversionAnalyzer.analyze([10, 10, 10, 10, 15], features); // z = 5
  assert.strictEqual(result.regime, 'EXTREME');
});
