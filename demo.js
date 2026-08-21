const AIAnalyzer = require('./src/analysis/AIAnalyzer');
const MomentumAnalyzer = require('./src/analysis/MomentumAnalyzer');
const HistoryStore = require('./src/storage/HistoryStore');

console.log('--- AI Autonomous Trading Agent Demo ---');

// Mock Data
const mockData = { value: 0.65, volume: 150000, volatility: 0.8 };
const history = [0.5, 0.52, 0.55, 0.58, 0.62];

// Analysis
const signal = AIAnalyzer.analyze(mockData);
const momentum = MomentumAnalyzer.analyze(history);

console.log('Signal:', signal);
console.log('Momentum:', momentum);

// Storage demo (memory-mapped)
const store = new HistoryStore(':memory:');
store.save(mockData);
console.log('Data saved successfully.');

console.log('--- Demo Complete ---');
