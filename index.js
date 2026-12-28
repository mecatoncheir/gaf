'use strict';
// index.js
const { GAFCalculator, adjustmentOf } = require('./lib/gaf-calculator');
const { GAFEpisodeSelector } = require('./lib/episode-selector');
const { sampleEpisodes } = require('./data/sample-episodes');
const { version } = require('./package.json');

class MecatoncheirGAF {
  /**
   * @param {{episodes?: Array}} options episodes を省くと12のサンプルを使う
   */
  constructor(options = {}) {
    this.calculator = new GAFCalculator();
    this.episodeSelector = new GAFEpisodeSelector(options.episodes);
    this.version = version;
  }

  /** 使えるエピソードの一覧（画面に出す形） */
  getAvailableEpisodes() {
    return this.episodeSelector.getEpisodesForDisplay();
  }

  /** 段ごとのエピソード（例: "50-41"） */
  getEpisodesByTier(tier) {
    return this.episodeSelector.getEpisodesByTier(tier);
  }

  /** エピソードの詳しい中身。無ければ { error } */
  displayEpisode(episodeId) {
    const episode = this.episodeSelector.getEpisodeById(episodeId);
    if (!episode) {
      return { error: 'エピソードが見つかりません' };
    }
    return {
      id: episode.id,
      tier: episode.tier,
      type: episode.type === 'symptoms' ? '症状' : '機能',
      title: episode.title,
      description: episode.description,
      baseScore: episode.baseScore,
      severity: episode.severity,
      adjustment: adjustmentOf(episode),
      adjustmentReason: episode.tierAdjustment ? episode.tierAdjustment.position : 'neutral',
    };
  }

  /** 1つのエピソードから GAF の点数を出す */
  calculateGAF(episodeId) {
    const episode = this.episodeSelector.getEpisodeById(episodeId);
    if (!episode) {
      throw new Error('指定されたエピソードが見つかりません');
    }
    return this.calculator.calculateSingleEpisodeScore(episode);
  }
}

module.exports = {
  MecatoncheirGAF,
  GAFCalculator,
  /** @deprecated 2.0.0 から GAFCalculator。同じ物 */
  GAFCalculatorLimited: GAFCalculator,
  GAFEpisodeSelector,
  sampleEpisodes,
};
