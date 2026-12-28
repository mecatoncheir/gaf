'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { MecatoncheirGAF, GAFCalculator, GAFEpisodeSelector, sampleEpisodes } = require('../index');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('計算の結果に、無いフル版の案内が入っていない', () => {
  const result = new MecatoncheirGAF().calculateGAF('gaf_sample_006');
  assert.equal(result.finalScore, 48);
  assert.equal(result.tier, '50-41');
  assert.ok(!('isLimitedVersion' in result));
  assert.ok(!('upgradeMessage' in result));
});

test('getUpgradeInfo は無い', () => {
  assert.equal(typeof new MecatoncheirGAF().getUpgradeInfo, 'undefined');
  assert.equal(typeof new GAFCalculator().getUpgradeInfo, 'undefined');
});

test('版の表示は package.json と同じ', () => {
  const { version } = JSON.parse(read('package.json'));
  assert.equal(new MecatoncheirGAF().version, version);
});

test('点数は 1〜100 の整数だけ（ほかは分かる言葉で止める）', () => {
  const calc = new GAFCalculator();
  assert.equal(calc.getTierByScore(91).name, '100-91');
  assert.equal(calc.getTierByScore(1).name, '10-1');
  for (const bad of [0, 101, 90.5, NaN, Infinity, '50', undefined]) {
    assert.throws(() => calc.getTierByScore(bad), /1〜100 の整数/, String(bad));
  }
});

test('調整の欄が無いエピソードを渡しても落ちない（調整は 0）', () => {
  const episodes = [
    { id: 'x1', type: 'functioning', tier: '60-51', baseScore: 55, title: 't', description: 'd', severity: 'moderate' },
  ];
  const gaf = new MecatoncheirGAF({ episodes });
  assert.equal(gaf.getAvailableEpisodes()[0].adjustmentValue, 0);
  assert.equal(gaf.displayEpisode('x1').adjustment, 0);
  assert.equal(gaf.calculateGAF('x1').finalScore, 55);
});

test('12の例は、どれも計算でき、点数は自分の段の中', () => {
  assert.equal(sampleEpisodes.length, 12);
  const gaf = new MecatoncheirGAF();
  const calc = new GAFCalculator();
  for (const one of sampleEpisodes) {
    const result = gaf.calculateGAF(one.id);
    assert.equal(calc.getTierByScore(result.finalScore).name, one.tier, one.id);
  }
});

test('文書と例に、無いフル版・言い過ぎの言葉が無い', () => {
  const files = ['README.md', 'DISCLAIMER.md', 'examples/basic-usage.js', 'index.js', 'lib/gaf-calculator.js', 'lib/episode-selector.js'];
  for (const file of files) {
    const text = read(file);
    for (const word of ['フル機能版', 'フル版', 'アップグレード', '厚生労働省推奨', '制限版']) {
      assert.ok(!text.includes(word), `${file} に「${word}」`);
    }
  }
});

test('例は innerHTML を使わない（例の HTML は入れない）', () => {
  assert.ok(!fs.existsSync(path.join(root, 'examples/web-integration.html')));
});

test('古い名前 GAFCalculatorLimited は、同じ物として残す', () => {
  assert.equal(require('../index').GAFCalculatorLimited, GAFCalculator);
  assert.equal(typeof GAFEpisodeSelector, 'function');
});
