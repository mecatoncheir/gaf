// examples/basic-usage.js
const { MecatoncheirGAF } = require('../index');

console.log('=== @mecatoncheir/gaf の使い方の例 ===\n');

const gaf = new MecatoncheirGAF();

console.log('1. 使えるエピソードの一覧:');
const episodes = gaf.getAvailableEpisodes();
console.log(`エピソード数: ${episodes.length}`);
episodes.forEach((ep, index) => {
  console.log(`  ${index + 1}. [${ep.tier}点] ${ep.title} (${ep.type === 'symptoms' ? '症状' : '機能'})`);
});

console.log('\n2. 段ごとのエピソード (50-41点):');
gaf.getEpisodesByTier('50-41').forEach((ep) => {
  console.log(`  - ${ep.title} (基準点: ${ep.baseScore})`);
});

console.log('\n3. エピソードの詳しい中身:');
const detail = gaf.displayEpisode('gaf_sample_006');
console.log(`  ID: ${detail.id}`);
console.log(`  タイプ: ${detail.type}`);
console.log(`  タイトル: ${detail.title}`);
console.log(`  説明: ${detail.description}`);
console.log(`  基準点: ${detail.baseScore}`);
console.log(`  調整値: ${detail.adjustment}`);

console.log('\n4. GAF の点数:');
const result = gaf.calculateGAF('gaf_sample_006');
console.log(`  エピソード: ${result.episodeTitle}`);
console.log(`  基準点: ${result.baseScore}`);
console.log(`  調整値: ${result.adjustment}`);
console.log(`  GAF の点数: ${result.finalScore}`);
console.log(`  段: ${result.tier}`);
console.log(`  重症度: ${result.severity}`);

console.log('\n=== おわり ===');
