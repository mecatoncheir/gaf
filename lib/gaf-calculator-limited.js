// lib/gaf-calculator-limited.js
class GAFCalculatorLimited {
  constructor() {
    this.maxEpisodes = 1; // 制限版: 1エピソードのみ
    this.isLimitedVersion = true;
  }

  /**
   * 制限版GAF計算（1エピソード）
   * @param {Object} episode - 選択されたエピソード
   * @returns {Object} 計算結果
   */
  calculateSingleEpisodeScore(episode) {
    if (!episode || typeof episode !== 'object') {
      throw new Error('有効なエピソードが必要です');
    }

    const baseScore = episode.baseScore;
    const adjustment = episode.tierAdjustment?.adjustmentValue || 0;
    
    // 階層制限適用
    const tier = this.getTierByScore(baseScore);
    const finalScore = Math.max(tier.min, Math.min(tier.max, baseScore + adjustment));

    return {
      episodeId: episode.id,
      episodeTitle: episode.title,
      baseScore: baseScore,
      adjustment: adjustment,
      finalScore: finalScore,
      tier: tier.name,
      severity: episode.severity,
      type: episode.type,
      description: episode.description,
      isLimitedVersion: true,
      upgradeMessage: "フル機能版では3エピソード選択が可能です"
    };
  }

  /**
   * 階層情報取得
   * @param {number} score - GAF点数
   * @returns {Object} 階層情報
   */
  getTierByScore(score) {
    const tiers = [
      { min: 91, max: 100, name: '100-91' },
      { min: 81, max: 90, name: '90-81' },
      { min: 71, max: 80, name: '80-71' },
      { min: 61, max: 70, name: '70-61' },
      { min: 51, max: 60, name: '60-51' },
      { min: 41, max: 50, name: '50-41' },
      { min: 31, max: 40, name: '40-31' },
      { min: 21, max: 30, name: '30-21' },
      { min: 11, max: 20, name: '20-11' },
      { min: 1, max: 10, name: '10-1' }
    ];

    for (let tier of tiers) {
      if (score >= tier.min && score <= tier.max) {
        return tier;
      }
    }
    throw new Error(`Invalid score: ${score}`);
  }

  /**
   * API拡張版へのアップグレード案内
   * @returns {Object} アップグレード情報
   */
  getUpgradeInfo() {
    return {
      currentVersion: "limited",
      fullVersion: "api-enabled", 
      limitations: [
        "エピソード選択: 1個まで（フル版: 3個）",
        "エピソードデータ: 12例（フル版: 200例）",
        "機能: 基本計算のみ（フル版: 詳細分析・レポート）"
      ],
      upgradeInstructions: "MecatoncheirプラットフォームでAPI機能を有効化"
    };
  }
}

module.exports = { GAFCalculatorLimited };