# 機能拡張: Phase 4 図鑑機能 - 実装計画

## 目標
育成したキャラクターを記録し、コレクションとして閲覧できる機能を実装する。

## 変更内容

### 1. 型定義の拡張
**[MODIFY] src/types/index.ts**
- `GameState` に `unlockedCharacterIds: string[]` を追加。
- `Scene` 型に `'album'` を追加。

### 2. Reducerの拡張
**[MODIFY] src/context/gameReducer.ts**
- `OPEN_ALBUM`, `BACK_TO_TITLE` アクションの追加。
- `START_GAME`, `EVOLVE` アクションで `unlockedCharacterIds` を更新するロジック追加。
  - ※注意: `Set` を使って重複排除する（または `includes` チェック）。

### 3. 初期状態の更新
**[MODIFY] src/utils/gameLogic.ts**
- `INITIAL_GAME_STATE` に `unlockedCharacterIds: []` を追加。

### 4. UI実装
**[NEW] src/components/Scenes/AlbumScene.tsx**
- 全キャラクターをグリッド表示。
- 未発見キャラのシルエット化ロジック。

**[NEW] src/components/Scenes/AlbumScene.module.css**
- グリッドレイアウト、シルエット用スタイル。

**[MODIFY] src/components/Scenes/TitleScene.tsx**
- 「ずかん」ボタンの追加。

**[MODIFY] src/App.tsx (or Main Layout)**
- `state.scene === 'album'` の場合のレンダリング分岐追加。

## 検証計画
- ブラウザテスト:
  - タイトルから図鑑を開けるか。
  - 初期状態ですべて未発見（シルエット）か。
  - ゲームを開始し、タマゴちゃんが生まれた後、図鑑に登録されているか。
  - 進化後、進化したキャラが登録されているか。
