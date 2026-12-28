// data/sample-episodes.js
const sampleEpisodes = [
  // 90-100点階層: 機能エピソード1件
  {
    id: "gaf_sample_001",
    type: "functioning",
    tier: "100-91",
    baseScore: 95,
    title: "優秀な社会機能",
    description: "広範囲の活動に参加し、多数の長所で他者から求められている",
    severity: "none",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  },

  // 80-89点階層: 機能エピソード1件
  {
    id: "gaf_sample_002",
    type: "functioning", 
    tier: "90-81",
    baseScore: 85,
    title: "良好な社会機能",
    description: "すべての面でよい機能、広範囲の活動に興味をもち参加",
    severity: "minimal",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  },

  // 70-79点階層: 機能エピソード1件
  {
    id: "gaf_sample_003",
    type: "functioning",
    tier: "80-71", 
    baseScore: 75,
    title: "軽度の機能制限",
    description: "社会的機能にごくわずかな障害、有意義な対人関係あり",
    severity: "mild",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  },

  // 60-69点階層: 機能エピソード1件
  {
    id: "gaf_sample_004",
    type: "functioning",
    tier: "70-61",
    baseScore: 65,
    title: "中等度の機能困難", 
    description: "友達が少なく、仲間や仕事の同僚との葛藤がある",
    severity: "moderate",
    tierAdjustment: { adjustmentValue: -3, position: "lower_slight" }
  },

  // 50-59点階層: 機能エピソード1件
  {
    id: "gaf_sample_005",
    type: "functioning",
    tier: "60-51",
    baseScore: 55,
    title: "重度の機能障害",
    description: "友達がおらず、仕事が続かない状態",
    severity: "serious",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  },

  // 40-49点階層: 機能エピソード1件 + 症状エピソード1件
  {
    id: "gaf_sample_006",
    type: "functioning",
    tier: "50-41",
    baseScore: 45,
    title: "重大な機能障害",
    description: "仕事や学校、家族関係、判断、思考に粗大な欠陥",
    severity: "severe",
    tierAdjustment: { adjustmentValue: +3, position: "upper_slight" }
  },
  {
    id: "gaf_sample_007", 
    type: "symptoms",
    tier: "50-41",
    baseScore: 42,
    title: "重大な症状",
    description: "自殺の考え、強迫的儀式がひどい、しょっちゅう万引する",
    severity: "severe",
    tierAdjustment: { adjustmentValue: -5, position: "lower_moderate" }
  },

  // 30-39点階層: 機能エピソード1件 + 症状エピソード1件
  {
    id: "gaf_sample_008",
    type: "functioning", 
    tier: "40-31",
    baseScore: 35,
    title: "粗大な機能欠陥",
    description: "一日中床についている、仕事も家庭も友達もない",
    severity: "extreme",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  },
  {
    id: "gaf_sample_009",
    type: "symptoms",
    tier: "40-31", 
    baseScore: 38,
    title: "現実検討の欠陥",
    description: "会話は時々非論理的、あいまい、関係性がなくなる",
    severity: "extreme",
    tierAdjustment: { adjustmentValue: +5, position: "upper_moderate" }
  },

  // 20-29点階層: 症状エピソード1件
  {
    id: "gaf_sample_010",
    type: "symptoms",
    tier: "30-21",
    baseScore: 25,
    title: "妄想・幻覚の影響",
    description: "行動は妄想や幻覚に相当影響されている",
    severity: "extreme", 
    tierAdjustment: { adjustmentValue: -3, position: "lower_slight" }
  },

  // 10-19点階層: 症状エピソード1件
  {
    id: "gaf_sample_011",
    type: "symptoms",
    tier: "20-11",
    baseScore: 15,
    title: "自他害の危険",
    description: "自己または他者を傷つける危険がかなりある",
    severity: "extreme",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  },

  // 1-9点階層: 症状エピソード1件
  {
    id: "gaf_sample_012", 
    type: "symptoms",
    tier: "10-1",
    baseScore: 5,
    title: "持続的危険状態",
    description: "自己または他者をひどく傷つける危険が続いている",
    severity: "extreme",
    tierAdjustment: { adjustmentValue: 0, position: "neutral" }
  }
];

module.exports = { sampleEpisodes };