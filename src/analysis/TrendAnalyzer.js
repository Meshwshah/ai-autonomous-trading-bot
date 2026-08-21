/**
 * TrendAnalyzer: Analyzes directional trends using moving average crossovers.
 *
 * Uses the SMA difference relative to price volatility and suppresses
 * insignificant movements that are likely to be noise.
 */
class TrendAnalyzer {
  static analyze(history, features) {
    if (!Array.isArray(history) || history.length < 2 || !features) {
      return {
        direction: 'NEUTRAL',
        strength: 0
      };
    }

    const smaShort = Number(features.smaShort);
    const smaLong = Number(features.smaLong);
    const volatility = Number(features.volatility);

    if (!Number.isFinite(smaShort) || !Number.isFinite(smaLong)) {
      return {
        direction: 'NEUTRAL',
        strength: 0
      };
    }

    const diff = smaShort - smaLong;

    if (!Number.isFinite(volatility) || volatility <= 0) {
      return {
        direction: diff > 0 ? 'UP' : diff < 0 ? 'DOWN' : 'NEUTRAL',
        strength: diff === 0 ? 0 : 0.5
      };
    }

    /*
     * Compare the SMA difference with volatility.
     *
     * A crossover smaller than 50% of the observed price volatility
     * is treated as noise rather than a genuine trend.
     */
    const normalizedDiff = Math.abs(diff) / volatility;
    const noiseThreshold = 0.5;

    if (normalizedDiff < noiseThreshold) {
      return {
        direction: 'NEUTRAL',
        strength: 0
      };
    }

    const direction = diff > 0 ? 'UP' : 'DOWN';

    const strength = Math.min(
      Math.tanh(normalizedDiff),
      1
    );

    return {
      direction,
      strength: Number(strength.toFixed(4))
    };
  }
}

module.exports = TrendAnalyzer;
