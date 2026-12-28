'use strict';
// lib/gaf-calculator.js

const TIERS = Object.freeze([
  { min: 91, max: 100, name: '100-91' },
  { min: 81, max: 90, name: '90-81' },
  { min: 71, max: 80, name: '80-71' },
  { min: 61, max: 70, name: '70-61' },
  { min: 51, max: 60, name: '60-51' },
  { min: 41, max: 50, name: '50-41' },
  { min: 31, max: 40, name: '40-31' },
  { min: 21, max: 30, name: '30-21' },
  { min: 11, max: 20, name: '20-11' },
  { min: 1, max: 10, name: '10-1' },
].map((tier) => Object.freeze(tier)));

function adjustmentOf(episode) {
  const value = episode.tierAdjustment && episode.tierAdjustment.adjustmentValue;
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

class GAFCalculator {
  /**
   * 1つのエピソードから GAF の点数を出す
   * 点数は、基準点に調整を足し、基準点の段の中に収める
   * @param {Object} episode
   * @returns {Object} 計算結果
   */
  calculateSingleEpisodeScore(episode) {
    if (!episode || typeof episode !== 'object') {
      throw new TypeError('有効なエピソードが必要です');
    }
    const baseScore = episode.baseScore;
    const adjustment = adjustmentOf(episode);
    const tier = this.getTierByScore(baseScore);
    const finalScore = Math.max(tier.min, Math.min(tier.max, baseScore + adjustment));

    return {
      episodeId: episode.id,
      episodeTitle: episode.title,
      baseScore,
      adjustment,
      finalScore,
      tier: tier.name,
      severity: episode.severity,
      type: episode.type,
      description: episode.description,
    };
  }

  /**
   * 点数の段を返す
   * @param {number} score GAF の点数（1〜100 の整数）
   * @returns {{min: number, max: number, name: string}}
   */
  getTierByScore(score) {
    if (!Number.isInteger(score) || score < 1 || score > 100) {
      throw new RangeError(`GAF の点数は 1〜100 の整数です（受け取った値: ${String(score)}）`);
    }
    return { ...TIERS.find((tier) => score >= tier.min && score <= tier.max) };
  }
}

module.exports = { GAFCalculator, adjustmentOf };
