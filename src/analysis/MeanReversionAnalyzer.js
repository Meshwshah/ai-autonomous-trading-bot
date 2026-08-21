/**
 * MeanReversionAnalyzer: Identifies statistical deviations
 * from the historical mean.
 *
 * Uses the traditional price-space z-score because `mean` and
 * `volatility` are both expressed in the same price units.
 */
class MeanReversionAnalyzer {
  static analyze(history, features) {
    if (
      !Array.isArray(history) ||
      history.length < 2 ||
      !features
    ) {
      return {
        direction: 'NEUTRAL',
        deviation: 0,
        zScore: 0,
        strength: 0,
        regime: 'NORMAL'
      };
    }

    const latest = history[history.length - 1];
    const mean = Number(features.mean);
    const volatility = Number(features.volatility);

    if (!Number.isFinite(latest) || !Number.isFinite(mean)) {
      return {
        direction: 'NEUTRAL',
        deviation: 0,
        zScore: 0,
        strength: 0,
        regime: 'NORMAL'
      };
    }

    const deviation = latest - mean;

    // Traditional z-score in price space.
    const zScore =
      Number.isFinite(volatility) && volatility > 0
        ? deviation / volatility
        : 0;

    let direction = 'NEUTRAL';

    if (zScore > 0.5) {
      direction = 'DOWN';
    } else if (zScore < -0.5) {
      direction = 'UP';
    }

    let regime = 'NORMAL';

    if (Math.abs(zScore) > 2) {
      regime = 'EXTREME';
    } else if (Math.abs(zScore) > 1) {
      regime = 'ELEVATED';
    }

    const strength = Math.min(
      Math.abs(zScore) / 2,
      1
    );

    return {
      direction,
      deviation: Number(deviation.toFixed(4)),
      zScore: Number(zScore.toFixed(4)),
      strength: Number(strength.toFixed(4)),
      regime
    };
  }
}

module.exports = MeanReversionAnalyzer;
