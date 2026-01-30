# React完全再現仕様書 - Tamagoppi (Standalone)

「Tamagoppi」をReactでゼロから完全再現するための詳細仕様書です。
実装に必要なすべての定数、計算式、データ構造、UI仕様を以下に定義します。

## 1. プロジェクト概要

*   **目標**: Tamagoppiの全機能をReactで新規実装する。
*   **前提**: 既存のJS/CSSコードは参照不可。本仕様書のみに基づいて実装を行う。
*   **画像素材**: `src/assets/sprites/` 配下に画像を生成すること

## 2. 技術スタック

| カテゴリ    | 技術                 | 推奨/設定                          |
| :---------- | :------------------- | :--------------------------------- |
| Framework   | React 18+            | Vite (React Template)              |
| Language    | TypeScript           | 型安全性を確保                     |
| Styling     | CSS Modules          | コンポーネント単位でスタイルを定義 |
| State       | useReducer + Context | グローバルなゲーム状態管理         |
| Persistence | LocalStorage         | ブラウザリロード時の状態保持       |

## 3. データ定義

以下のデータを定数として定義し、アプリケーション内で利用すること。

### 3.1. キャラクター定義 (Character Data)

`src/data/CharacterData.js` として実装する。

```javascript
export const CHARACTER_DATA = {
    pippi: {
        id: 'pippi',
        name: 'ピッピ',
        description: '緑のセキセイインコ',
        personality: '活発・元気',
        color: '#4CAF50',
        rarity: 'common',
        spawnRate: 30,
        traits: {
            hungerDecayMultiplier: 1.5,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 80, happiness: 70, cleanliness: 70 }
    },
    ruri: {
        id: 'ruri',
        name: 'ルリ',
        description: '青のセキセイインコ',
        personality: '穏やか・甘えん坊',
        color: '#2196F3',
        rarity: 'common',
        spawnRate: 30,
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.5,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 70, happiness: 80, cleanliness: 70 }
    },
    momo: {
        id: 'momo',
        name: 'モモ',
        description: 'ピンクのオカメインコ',
        personality: 'マイペース',
        color: '#E91E63',
        rarity: 'uncommon',
        spawnRate: 20,
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 0.5
        },
        baseStats: { maxHp: 100, hunger: 70, happiness: 70, cleanliness: 90 }
    },
    lemon: {
        id: 'lemon',
        name: 'レモン',
        description: '黄色のセキセイインコ',
        personality: '好奇心旺盛',
        color: '#FFEB3B',
        rarity: 'common',
        spawnRate: 15,
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 75, happiness: 75, cleanliness: 75 }
    },
    onyx: {
        id: 'onyx',
        name: 'オニキス',
        description: '黒のセキセイインコ',
        personality: 'クール・ミステリアス',
        color: '#424242',
        rarity: 'rare',
        spawnRate: 5,
        traits: {
            hungerDecayMultiplier: 0.8,
            happinessDecayMultiplier: 0.8,
            cleanlinessDecayMultiplier: 0.8
        },
        // 特殊: 最大HPが高い
        baseStats: { maxHp: 120, hunger: 80, happiness: 60, cleanliness: 80 }
    }
};
```

### 3.2. アクション定義 (Actions)

各アクションの効果とクールダウン時間（ミリ秒）。

| ID      | 名前         | アイコン | 効果       | クールダウン    | 備考        |
| :------ | :----------- | :------- | :--------- | :-------------- | :---------- |
| `feed`  | エサをあげる | 🍎        | 空腹度 +30 | 30,000ms (30秒) | 上限100     |
| `play`  | 遊ぶ         | 🎾        | 幸福度 +20 | 60,000ms (1分)  | 上限100     |
| `clean` | 掃除する     | 🧹        | 清潔度 +40 | 120,000ms (2分) | 上限100     |
| `sleep` | 寝かせる     | 💤        | 全回復(微) | 300,000ms (5分) | HP+10, 他+5 |

## 4. ゲームロジック仕様

### 4.1. ゲームループ (Time Tick)

*   **インターバル**: 1分 (60,000ms) ごとに `tick(minutes)` 処理を実行する。
*   **引数**: `minutes` = 経過分数（基本は1、オフライン復帰時は経過時間分）。

### 4.2. パラメータ減少計算式

各 `tick` ごとに以下の順序で計算し、値を更新する。
なお、パラメータの下限は 0 とする。

1.  **空腹度 (Hunger)**
    *   減少量 = `minutes * 1.0 * traits.hungerDecayMultiplier`
2.  **幸福度 (Happiness)**
    *   減少量 = `minutes * 0.5 * traits.happinessDecayMultiplier`
3.  **清潔度 (Cleanliness)**
    *   減少量 = `minutes * 0.33 * traits.cleanlinessDecayMultiplier`

### 4.3. ペナルティ判定

パラメータ減少後、以下の条件で追加ダメージを与える。

*   **HP減少**: `hunger` が 0 または `happiness` が 0 の場合
    *   `hp -= minutes * 1.0`
*   **幸福度追加減少**: `cleanliness` が 0 の場合
    *   `happiness -= minutes * 0.5`

### 4.4. ゲームオーバー判定
*   `hp <= 0` となった時点で、ゲーム状態 (`state`) を `gameover` に変更する。

## 5. 状態遷移と画面仕様

アプリケーションは以下の5つの状態を持つ。

### 5.1. Title (`title`)
*   初期状態（セーブデータがない場合）。
*   「ゲームスタート」ボタンを表示。
*   クリックで `egg` 状態へ遷移。

### 5.2. Egg Shop (`egg`)
*   卵購入画面。
*   仕様:
    *   所持コインを確認（初期100コイン）。
    *   卵価格: 50コイン。
    *   「購入する」ボタン押下でコインを減らし、`hatching` へ遷移。
    *   コイン不足時はアラート表示。

### 5.3. Hatching (`hatching`)
*   孵化演出画面。
*   仕様:
    *   卵の画像を表示し、アニメーション（CSSアニメーション）させる。
    *   数秒後、あるいはユーザーのクリックで、ランダムにキャラクターを決定（`spawnRate`に基づく）。
    *   `playing` へ遷移。

### 5.4. Playing (`playing`)
*   メイン育成画面。
*   常時ゲームループが稼働し、パラメータが変動する。
*   **レイアウト**:
    *   レスポンシブ対応（モバイルは縦積み、PCは横並び2カラム）。
    *   **左側**: キャラクター表示エリア（背景パターンあり）。
    *   **右側**: ステータスバー（HP/Hunger/Happiness/Cleanliness）とアクションボタン4つ。
*   **アクションボタン**:
    *   クールダウン中は非活性（グレーアウト＋残り時間表示等は任意だが、連打不可にする）。
    *   実行時にエフェクト（アニメーションやポップアップ）を表示推奨。

### 5.5. Game Over (`gameover`)
*   死亡画面。
*   「リスタート」ボタンを表示。
*   クリックでデータをリセット（コインは100にリセット）し、`egg` 状態へ戻る。

## 6. アセット参照パス

画像ファイルは以下のパスに配置し利用すること。

*   `pippi`: `/src/assets/sprites/pippi.png`
*   `ruri`: `/src/assets/sprites/ruri.png`
*   `momo`: `/src/assets/sprites/momo.png`
*   `lemon`: `/src/assets/sprites/lemon.png`
*   `onyx`: `/src/assets/sprites/onyx.png`
*   その他ロゴ等があれば適宜利用。

## 7. 実装ステップの指針

1.  **データ層**: `CharacterData.js` と `GameEngine` ロジック（Reducer/Hook）を実装し、テストする。
2.  **UI層**:
    *   CSSは `module.css` 等で新規作成。
    *   画面ごとのコンポーネントを作成。
3.  **結合**: ループを回し、パラメータの減少とアクションによる回復が正しく動くか確認。
4.  **永続化**: リロードしても状態が維持され、オフライン時間の経過分が計算されるように `useEffect` でロード処理を実装する。
