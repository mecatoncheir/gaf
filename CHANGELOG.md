# 変更の記録

## 2.0.0（2026-12）

結果が変わる変更があります。1.0.0 から上げるときは、次を確かめてください。

- **フル機能版の案内を外した。** `getUpgradeInfo()`、結果の `isLimitedVersion` と `upgradeMessage` は、もう無い（フル機能版は無いため）
- 計算の部品の名前を `GAFCalculator` にした。古い `GAFCalculatorLimited` も同じ物として残す（いずれ外す）
- **点数は 1〜100 の整数だけを受け付ける。** ほかの値は `RangeError` で、分かる言葉で止まる（1.0.0 は `Invalid score` だけだった）
- 調整の欄（`tierAdjustment`）が無いエピソードを渡しても落ちない（調整は 0）
- `version` は包みの版（1.0.0 は `"1.0.0-limited"` と書いてあった）
- README の「厚生労働省推奨」という書き方を直した。DSM-5 で GAF が外されたことを書いた
- 例の HTML（`innerHTML` を使っていた）を外した
- 型定義（`index.d.ts`）を入れた。依存は 0（使っていなかった `assert` を外した）。Node 18 以上

## 1.0.0（2025-08）

- 初回リリース
