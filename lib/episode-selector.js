'use strict';
// lib/episode-selector.js
const { adjustmentOf } = require('./gaf-calculator');

class GAFEpisodeSelector {
  /**
   * @param {Array|null} episodes 使うエピソード。省くと12のサンプル
   */
  constructor(episodes = null) {
    this.episodes = episodes || require('../data/sample-episodes').sampleEpisodes;
  }

  /**
   * 段ごとのエピソード
   * @param {string} tier 段の名前（例: "50-41"）
   */
  getEpisodesByTier(tier) {
    return this.episodes.filter((episode) => episode.tier === tier);
  }

  /** 段の一覧（点数の高い順） */
  getAvailableTiers() {
    const tiers = [...new Set(this.episodes.map((ep) => ep.tier))];
    const lower = (name) => Number.parseInt(name.split('-')[1] || name.split('-')[0], 10);
    return tiers.sort((a, b) => lower(b) - lower(a));
  }

  /** id でエピソードを探す。無ければ null */
  getEpisodeById(episodeId) {
    return this.episodes.find((ep) => ep.id === episodeId) || null;
  }

  /**
   * 条件でエピソードを探す
   * @param {{type?: string, severity?: string, minScore?: number, maxScore?: number}} criteria
   */
  searchEpisodes(criteria = {}) {
    return this.episodes.filter((ep) =>
      (criteria.type === undefined || ep.type === criteria.type) &&
      (criteria.severity === undefined || ep.severity === criteria.severity) &&
      (criteria.minScore === undefined || ep.baseScore >= criteria.minScore) &&
      (criteria.maxScore === undefined || ep.baseScore <= criteria.maxScore));
  }

  /** 画面に出す形のエピソードの一覧 */
  getEpisodesForDisplay() {
    return this.episodes.map((episode) => ({
      id: episode.id,
      tier: episode.tier,
      type: episode.type,
      title: episode.title,
      baseScore: episode.baseScore,
      description: episode.description,
      severity: episode.severity,
      adjustmentValue: adjustmentOf(episode),
    }));
  }
}

module.exports = { GAFEpisodeSelector };
