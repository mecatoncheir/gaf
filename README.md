# @mecatoncheir/gaf

GAF（Global Assessment of Functioning・機能の全体的評定）尺度の点数を計算する JavaScript ライブラリです。各段の考え方を示す、12のサンプルエピソードが入っています。

GAF 尺度は、成人の心理的・社会的・職業的な機能を 1〜100 点で表す尺度で、DSM-IV / DSM-IV-TR（アメリカ精神医学会）で示されました。DSM-5 では外されましたが、日本では今も書類などで使われることがあります。

> **教育・研究・開発のための物です。** 診断や治療の判断に、これだけを使わないでください。点数は、資格のある医療職が判断します。くわしくは [DISCLAIMER.md](DISCLAIMER.md) を見てください。

- 1つのエピソードから GAF の点数を計算（基準点に調整を足し、段の中に収める）
- 12のサンプルエピソード（100-91 点〜10-1 点の各段）
- 自分のエピソードを渡して使える
- 型定義つき（TypeScript）・依存なし・Node 18 以上

## インストール

```bash
npm install @mecatoncheir/gaf
```

## 使い方

```javascript
const { MecatoncheirGAF } = require('@mecatoncheir/gaf');

const gaf = new MecatoncheirGAF();

gaf.getAvailableEpisodes().length; // 12

const result = gaf.calculateGAF('gaf_sample_006');
result.finalScore; // 48
result.tier;       // '50-41'
```

自分のエピソードを使うときは、`episodes` に渡します。

```javascript
const gaf = new MecatoncheirGAF({
  episodes: [
    {
      id: 'my_001',
      type: 'functioning',      // 'functioning'（機能）か 'symptoms'（症状）
      tier: '60-51',
      baseScore: 55,            // 1〜100 の整数
      title: '…',
      description: '…',
      severity: 'moderate',
      tierAdjustment: { adjustmentValue: -2, position: 'lower_slight' }, // 省くと調整 0
    },
  ],
});
```

画面に出すときは、`textContent` を使ってください（`innerHTML` に入れると、エピソードの文がそのまま HTML として動きます）。

## API

### `new MecatoncheirGAF(options?)`

- `options.episodes`: 使うエピソードの配列。省くと12のサンプル
- `version`: この包みの版

### `getAvailableEpisodes()`

画面に出す形のエピソードの一覧を返します。

### `getEpisodesByTier(tier)`

段（例: `"50-41"`）のエピソードを返します。

### `displayEpisode(episodeId)`

エピソードの詳しい中身を返します。見つからないときは `{ error: 'エピソードが見つかりません' }` です。

### `calculateGAF(episodeId)`

1つのエピソードから点数を出します。

```javascript
{
  episodeId: string,
  episodeTitle: string,
  baseScore: number,
  adjustment: number,
  finalScore: number,   // 基準点 + 調整を、基準点の段の中に収めた点数
  tier: string,
  severity: string,
  type: string,
  description: string
}
```

エピソードが見つからないときは `Error`、基準点が 1〜100 の整数でないときは `RangeError` を投げます。

### `GAFCalculator`

- `calculateSingleEpisodeScore(episode)`: エピソードの物から点数を出す
- `getTierByScore(score)`: 点数（1〜100 の整数）の段を返す。ほかの値は `RangeError`

1.0.0 の名前 `GAFCalculatorLimited` も、同じ物として使えます（いずれ外します）。

### `GAFEpisodeSelector`

`getEpisodesByTier`・`getAvailableTiers`・`getEpisodeById`・`searchEpisodes({ type, severity, minScore, maxScore })`・`getEpisodesForDisplay`。

## サンプルエピソード

| 段 | タイプ | タイトル | 基準点 |
|------|---------|----------|--------|
| 100-91 | 機能 | 優秀な社会機能 | 95 |
| 90-81 | 機能 | 良好な社会機能 | 85 |
| 80-71 | 機能 | 軽度の機能制限 | 75 |
| 70-61 | 機能 | 中等度の機能困難 | 65 |
| 60-51 | 機能 | 重度の機能障害 | 55 |
| 50-41 | 機能/症状 | 重大な機能障害/症状 | 45/42 |
| 40-31 | 機能/症状 | 粗大な機能欠陥/現実検討欠陥 | 35/38 |
| 30-21 | 症状 | 妄想・幻覚の影響 | 25 |
| 20-11 | 症状 | 自他害の危険 | 15 |
| 10-1 | 症状 | 持続的危険状態 | 5 |

## 1.0.0 からの変更

結果が変わる変更があります。くわしくは [CHANGELOG.md](CHANGELOG.md) を見てください。

## 開発

```bash
npm test
npm run example
```

## ライセンス

MIT

## 問い合わせ

GitHub Issues: https://github.com/mecatoncheir/gaf/issues
