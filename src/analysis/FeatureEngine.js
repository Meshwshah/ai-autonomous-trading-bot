/**
 * FeatureEngine: Calculates robust, deterministic technical metrics.
 * Preserves backward compatibility by including absolute metrics alongside new normalized features.
 */
class FeatureEngine {
  static extract(history) {
    if (!history || history.length < 2) return null;

    const latest = history[history.length - 1];
    const first = history[0];
    const mean = history.reduce((a, b) => a + b, 0) / history.length;
    
    // Original absolute volatility: standard deviation of raw price
    const variance = history.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b) / history.length;
    const volatility = Math.sqrt(variance);

    // SMA (Simple Moving Average)
    const sma = (period) => {
        const p = Math.min(period, history.length);
        return history.slice(-p).reduce((a, b) => a + b, 0) / p;
    };

    const min = Math.min(...history);
    const max = Math.max(...history);

    return {
      momentum: latest - first, // Absolute (Legacy)
      normalizedMomentum: first !== 0 ? (latest - first) / first : 0, // New
      mean: mean, // Legacy
      volatility: volatility, // Legacy
      normalizedVolatility: mean !== 0 ? volatility / mean : 0, // New
      smaShort: sma(5),
      smaLong: sma(20),
      trendDirection: latest > mean ? 'UP' : 'DOWN',
      trendStrength: Math.min(Math.abs(latest - mean) / (volatility || 1), 1),
      rateOfChange: first !== 0 ? (latest - first) / first : 0,
      priceRange: max - min
    };
  }
}
module.exports = FeatureEngine;
