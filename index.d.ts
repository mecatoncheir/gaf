export type GAFEpisodeType = 'functioning' | 'symptoms';

export interface GAFEpisode {
  id: string;
  type: GAFEpisodeType;
  /** 段の名前（例: "50-41"） */
  tier: string;
  /** 基準点（1〜100 の整数） */
  baseScore: number;
  title: string;
  description: string;
  severity: string;
  /** 省くと調整 0 */
  tierAdjustment?: { adjustmentValue: number; position: string };
}

export interface GAFTier {
  min: number;
  max: number;
  name: string;
}

export interface GAFResult {
  episodeId: string;
  episodeTitle: string;
  baseScore: number;
  adjustment: number;
  /** 基準点 + 調整を、基準点の段の中に収めた点数 */
  finalScore: number;
  tier: string;
  severity: string;
  type: GAFEpisodeType;
  description: string;
}

export interface GAFEpisodeForDisplay {
  id: string;
  tier: string;
  type: GAFEpisodeType;
  title: string;
  baseScore: number;
  description: string;
  severity: string;
  adjustmentValue: number;
}

export interface GAFEpisodeDetail {
  id: string;
  tier: string;
  type: '症状' | '機能';
  title: string;
  description: string;
  baseScore: number;
  severity: string;
  adjustment: number;
  adjustmentReason: string;
}

export class GAFCalculator {
  calculateSingleEpisodeScore(episode: GAFEpisode): GAFResult;
  /** 1〜100 の整数でなければ RangeError */
  getTierByScore(score: number): GAFTier;
}

/** @deprecated 2.0.0 から GAFCalculator。同じ物 */
export const GAFCalculatorLimited: typeof GAFCalculator;

export class GAFEpisodeSelector {
  constructor(episodes?: GAFEpisode[] | null);
  episodes: GAFEpisode[];
  getEpisodesByTier(tier: string): GAFEpisode[];
  getAvailableTiers(): string[];
  getEpisodeById(episodeId: string): GAFEpisode | null;
  searchEpisodes(criteria?: {
    type?: GAFEpisodeType;
    severity?: string;
    minScore?: number;
    maxScore?: number;
  }): GAFEpisode[];
  getEpisodesForDisplay(): GAFEpisodeForDisplay[];
}

export class MecatoncheirGAF {
  constructor(options?: { episodes?: GAFEpisode[] });
  calculator: GAFCalculator;
  episodeSelector: GAFEpisodeSelector;
  version: string;
  getAvailableEpisodes(): GAFEpisodeForDisplay[];
  getEpisodesByTier(tier: string): GAFEpisode[];
  displayEpisode(episodeId: string): GAFEpisodeDetail | { error: string };
  calculateGAF(episodeId: string): GAFResult;
}

export const sampleEpisodes: GAFEpisode[];
