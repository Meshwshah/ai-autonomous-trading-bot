/**
 * MomentumAnalyzer: Determines directional momentum using
 * scale-invariant normalized returns while preserving the
 * legacy history-only interface.
 */
const FeatureEngine = require('./FeatureEngine');

class MomentumAnalyzer {
  static analyze(history, features = null) {
    if (!Array.isArray(history) || history.length < 2) {
      return { direction: 'NEUTRAL', strength: 0 };
    }

    const f = features || FeatureEngine.extract(history);

    if (!f) {
      return { direction: 'NEUTRAL', strength: 0 };
    }

    const momentum = Number.isFinite(f.normalizedMomentum)
      ? f.normalizedMomentum
      : 0;

    // Bounded, scale-independent momentum strength.
    const signal = Math.tanh(momentum * 10);
    const strength = Math.abs(Number(signal.toFixed(4)));

    let direction = 'NEUTRAL';

    if (signal > 0.05) {
      direction = 'UP';
    } else if (signal < -0.05) {
      direction = 'DOWN';
    }

    return {
      direction,
      strength
    };
  }
}

module.exports = MomentumAnalyzer;
