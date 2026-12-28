// lib/episode-selector.js
class GAFEpisodeSelector {
  constructor(episodes = null) {
    // API拡張対応: 外部からエピソードを注入可能
    this.episodes = episodes || require('../data/sample-episodes').sampleEpisodes;
    this.isLimitedMode = episodes === null; // 制限モード判定
  }

  /**
   * 階層別エピソード取得
   * @param {string} tier - 階層名 (例: "50-41")
   * @returns {Array} 該当階層のエピソード配列
   */
  getEpisodesByTier(tier) {
    return this.episodes.filter(episode => episode.tier === tier);
  }

  /**
   * 全階層一覧取得
   * @returns {Array} 階層情報配列
   */
  getAvailableTiers() {
    const tiers = [...new Set(this.episodes.map(ep => ep.tier))];
    return tiers.sort((a, b) => {
      const aMin = parseInt(a.split('-')[1] || a.split('-')[0]);
      const bMin = parseInt(b.split('-')[1] || b.split('-')[0]);
      return bMin - aMin; // 降順ソート
    });
  }

  /**
   * エピソード詳細取得
   * @param {string} episodeId - エピソードID
   * @returns {Object|null} エピソード詳細
   */
  getEpisodeById(episodeId) {
    return this.episodes.find(ep => ep.id === episodeId) || null;
  }

  /**
   * エピソード検索（API拡張用）
   * @param {Object} criteria - 検索条件
   * @returns {Array} 検索結果
   */
  searchEpisodes(criteria = {}) {
    let results = [...this.episodes];

    if (criteria.type) {
      results = results.filter(ep => ep.type === criteria.type);
    }
    if (criteria.severity) {
      results = results.filter(ep => ep.severity === criteria.severity);
    }
    if (criteria.minScore !== undefined) {
      results = results.filter(ep => ep.baseScore >= criteria.minScore);
    }
    if (criteria.maxScore !== undefined) {
      results = results.filter(ep => ep.baseScore <= criteria.maxScore);
    }

    return results;
  }

  /**
   * エピソード選択用データ整形
   * @returns {Array} UI表示用データ
   */
  getEpisodesForDisplay() {
    return this.episodes.map(episode => ({
      id: episode.id,
      tier: episode.tier,
      type: episode.type,
      title: episode.title,
      baseScore: episode.baseScore,
      description: episode.description,
      severity: episode.severity,
      adjustmentValue: episode.tierAdjustment.adjustmentValue
    }));
  }
}

module.exports = { GAFEpisodeSelector };