const FeatureEngine = require('../analysis/FeatureEngine');
const MomentumAnalyzer = require('../analysis/MomentumAnalyzer');
const VolatilityAnalyzer = require('../analysis/VolatilityAnalyzer');
const TrendAnalyzer = require('../analysis/TrendAnalyzer');
const MeanReversionAnalyzer = require('../analysis/MeanReversionAnalyzer');

class StrategyEngine {
  static WEIGHTS = {
    MOMENTUM: 0.35,
    TREND: 0.40,
    MEAN_REVERSION: 0.25
  };

  static analyze(history) {
    if (!Array.isArray(history) || history.length < 5) {
      return {
        direction: 'NEUTRAL',
        score: 0,
        confidence: 0,
        reasoning: ['Insufficient data']
      };
    }

    const features = FeatureEngine.extract(history);

    if (!features) {
      return {
        direction: 'NEUTRAL',
        score: 0,
        confidence: 0,
        reasoning: ['Feature extraction failed']
      };
    }

    const analyses = {
      // Pass the same feature set to avoid inconsistent calculations.
      momentum: MomentumAnalyzer.analyze(history, features),
      volatility: VolatilityAnalyzer.analyze(history, features),
      trend: TrendAnalyzer.analyze(history, features),
      meanReversion: MeanReversionAnalyzer.analyze(history, features)
    };

    const getValue = (direction) => {
      if (direction === 'UP') return 1;
      if (direction === 'DOWN') return -1;
      return 0;
    };

    const weightedScore =
      getValue(analyses.momentum.direction) *
        analyses.momentum.strength *
        this.WEIGHTS.MOMENTUM +

      getValue(analyses.trend.direction) *
        analyses.trend.strength *
        this.WEIGHTS.TREND +

      getValue(analyses.meanReversion.direction) *
        analyses.meanReversion.strength *
        this.WEIGHTS.MEAN_REVERSION;

    const absScore = Math.abs(weightedScore);

    // Very small aggregate signals should remain neutral.
    const directionThreshold = 0.10;

    const candidateDirection =
      weightedScore > 0 ? 'UP' :
      weightedScore < 0 ? 'DOWN' :
      'NEUTRAL';

    const activeDirections = [
      analyses.momentum.direction,
      analyses.trend.direction,
      analyses.meanReversion.direction
    ].filter(direction => direction !== 'NEUTRAL');

    const consensus =
      activeDirections.length > 0
        ? activeDirections.filter(
            direction => direction === candidateDirection
          ).length / activeDirections.length
        : 0;

    const direction =
      absScore > directionThreshold && consensus >= 0.5
        ? candidateDirection
        : 'NEUTRAL';

    return {
      direction,
      score: Number(absScore.toFixed(4)),
      confidence: Number((absScore * consensus).toFixed(4)),
      regime: analyses.volatility.regime,
      consensus: Number(consensus.toFixed(4)),
      features,
      analyses,
      reasoning: [
        `Direction ${direction} determined with ${Math.round(
          consensus * 100
        )}% signal consensus.`
      ]
    };
  }
}

module.exports = StrategyEngine;
