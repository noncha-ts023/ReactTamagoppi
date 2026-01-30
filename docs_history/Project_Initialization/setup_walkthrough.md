# Walkthrough: Project Setup & Asset Generation

プロジェクトの基盤構築と画像素材の生成が完了しました。

## 実施した変更

### プロジェクトセットアップ
*   ViteによるReact + TypeScriptプロジェクトをルートディレクトリに作成しました。
*   `tamagoppi-core` という一時ディレクトリを経由して、既存のドキュメント構造を維持しつつ初期化しました。
*   不要な初期ファイル（`App.css`, `index.css`, `react.svg` 等）を削除し、クリーンな状態にしました。
*   `src` 配下に `components`, `context`, `hooks`, `types`, `data` などのディレクトリ構造を作成しました。

### アセット生成
`src/assets/sprites/` に以下のピクセルアート画像を生成・配置しました。

| キャラクター | ファイル名  | 説明                 |
| :----------- | :---------- | :------------------- |
| **ピッピ**   | `pippi.png` | 緑のセキセイインコ   |
| **ルリ**     | `ruri.png`  | 青のセキセイインコ   |
| **モモ**     | `momo.png`  | ピンクのオカメインコ |
| **レモン**   | `lemon.png` | 黄色のセキセイインコ |
| **オニキス** | `onyx.png`  | 黒のセキセイインコ   |

### プレビュー
以下は生成された画像の一部です（実物は `src/assets/sprites` にあります）。

![Pippi](/Users/tasuzuki/.gemini/antigravity/brain/6aeb0d9a-b8bd-4d54-9371-a01794e91751/pippi_1769574599380.png)
![Ruri](/Users/tasuzuki/.gemini/antigravity/brain/6aeb0d9a-b8bd-4d54-9371-a01794e91751/ruri_1769574616920.png)
![Momo](/Users/tasuzuki/.gemini/antigravity/brain/6aeb0d9a-b8bd-4d54-9371-a01794e91751/momo_1769574632194.png)

## 次のステップ
コアロジック（型定義、データ、Context）の実装に進みます。
まずはTDDの原則に従い、Vitestのセットアップと最初のテストケース作成を行います。
