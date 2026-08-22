const StrategyEngine = require('./src/engine/StrategyEngine');

console.log('--- AI Autonomous Trading Agent Demo ---');

const scenarios = {
  'Strong Uptrend': [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  'Strong Downtrend': [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10],
  'Sideways Market': [10, 10.1, 9.9, 10, 10.1, 9.9, 10]
};

for (const [name, history] of Object.entries(scenarios)) {
  const result = StrategyEngine.analyze(history);

  console.log(`\n--- ${name} ---`);
  console.log('Direction:', result.direction);
  console.log('Score:', result.score);
  console.log('Confidence:', result.confidence);
  console.log('Consensus:', result.consensus);
  console.log('Regime:', result.regime);
}

console.log('\n--- Demo Complete ---');
