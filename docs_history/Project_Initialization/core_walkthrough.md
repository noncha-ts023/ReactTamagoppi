# Walkthrough: Core Implementation (TDD)

コアロジックの実装と単体テストによる検証が完了しました。

## 実施した変更

### テスト環境の構築
*   `vitest`, `@testing-library/react` を導入し、TDD環境を整えました。
*   `vite.config.ts` にテスト設定を追加しました。

### 型定義・データ実装
*   `src/types/index.ts`: `GameState`, `Character`, `ActionDef` などの型を定義。
*   `src/data/CharacterData.ts`: 仕様書に基づき5種類のキャラクター（Pippi, Ruri, Momo, Lemon, Onyx）とアクションを定義。

### コアロジック (TDD)
*   `src/__tests__/gameLogic.test.ts`: 以下のロジックを検証するテストケースを作成・実装しました。
    *   **時間経過 (Tick)**: 空腹・幸福・清潔度の減少計算。
    *   **ペナルティ**: 各ステータス枯渇時のHP減少と追加ペナルティ。
    *   **ゲームオーバー**: HPが0になった際の自動遷移。
    *   **アクション**: エサやり、遊び、掃除、睡眠の効果と上限キャップ。

### 状態管理 (Context & Reducer)
*   `src/context/gameReducer.ts`: `TICK`, `ACTION`, `START_GAME`, `RESET` アクションを処理するReducerを実装。
*   `src/context/GameContext.tsx`: アプリケーション全体で状態を共有するProviderを実装。
*   `src/hooks/useGameLoop.ts`: 1分間隔のゲームループを実装。
*   `src/hooks/usePersistence.ts`: LocalStorageへの自動保存と、オフライン経過時間の反映ロジックを実装。

## 検証結果

### ビルド・テスト
*   `npm test`: 全テストケース (7 tests) **PASS**
*   `npm run build`: コンパイルとビルド **SUCCESS**

## 次のステップ
UI実装フェーズに進みます。
まずは全体のレイアウトと、各シーン（Title, EggShop等）のコンポーネントを作成します。
