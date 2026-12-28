// examples/basic-usage.js
const { MecatoncheirGAF } = require('../index');

console.log('=== Mecatoncheir GAF Package - Basic Usage Example ===\n');

// GAFインスタンス作成
const gaf = new MecatoncheirGAF();

console.log('1. 利用可能なエピソード一覧取得:');
const episodes = gaf.getAvailableEpisodes();
console.log(`エピソード数: ${episodes.length}`);
episodes.forEach((ep, index) => {
  console.log(`  ${index + 1}. [${ep.tier}点] ${ep.title} (${ep.type === 'symptoms' ? '症状' : '機能'})`);
});

console.log('\n2. 階層別エピソード取得例 (50-41点階層):');
const tierEpisodes = gaf.getEpisodesByTier('50-41');
tierEpisodes.forEach(ep => {
  console.log(`  - ${ep.title} (基準点: ${ep.baseScore})`);
});

console.log('\n3. 特定エピソード詳細表示:');
const episodeDetail = gaf.displayEpisode('gaf_sample_006');
console.log(`  ID: ${episodeDetail.id}`);
console.log(`  タイプ: ${episodeDetail.type}`);
console.log(`  タイトル: ${episodeDetail.title}`);
console.log(`  説明: ${episodeDetail.description}`);
console.log(`  基準点: ${episodeDetail.baseScore}`);
console.log(`  調整値: ${episodeDetail.adjustment}`);

console.log('\n4. GAF計算実行:');
try {
  const result = gaf.calculateGAF('gaf_sample_006');
  console.log('  計算結果:');
  console.log(`    エピソード: ${result.episodeTitle}`);
  console.log(`    基準点: ${result.baseScore}`);
  console.log(`    調整値: ${result.adjustment}`);
  console.log(`    最終GAF点数: ${result.finalScore}`);
  console.log(`    階層: ${result.tier}`);
  console.log(`    重症度: ${result.severity}`);
  console.log(`    制限版: ${result.isLimitedVersion ? 'はい' : 'いいえ'}`);
  console.log(`    アップグレード: ${result.upgradeMessage}`);
} catch (error) {
  console.log(`  エラー: ${error.message}`);
}

console.log('\n5. アップグレード情報:');
const upgradeInfo = gaf.getUpgradeInfo();
console.log(`  現在のバージョン: ${upgradeInfo.currentVersion}`);
console.log(`  フル機能版: ${upgradeInfo.fullVersion}`);
console.log('  制限事項:');
upgradeInfo.limitations.forEach(limitation => {
  console.log(`    - ${limitation}`);
});
console.log(`  アップグレード方法: ${upgradeInfo.upgradeInstructions}`);

console.log('\n=== デモ終了 ===');