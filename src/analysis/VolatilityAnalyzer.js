/**
 * VolatilityAnalyzer: Determines volatility regime.
 */
class VolatilityAnalyzer {
  static analyze(history, features) {
    const vol = features.volatility;
    return {
      regime: vol > 0.1 ? 'HIGH' : (vol > 0.02 ? 'NORMAL' : 'LOW'),
      score: Math.min(vol * 5, 1)
    };
  }
}
module.exports = VolatilityAnalyzer;
