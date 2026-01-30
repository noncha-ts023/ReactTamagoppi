# Master Specification: Tamagoppi (Version 2.0)

このドキュメントは、プロダクトの現在の完全な仕様を定義します。
機能追加・変更時は、必ずこのドキュメントを更新してください。

## 1. プロダクト概要
**Tamagoppi** は、Reactで実装される「Kawaii」と「Retro-Future」を融合させたバーチャルペット育成シミュレーションゲームです。
ユーザーは卵を購入し、孵化させ、誕生した鳥のキャラクター（インコ等）を世話します。リアルタイム（1分間隔）で変動するステータス（おなか、きげん等）を管理し、愛情を持って育てることが目的です。

### デザインコンセプト
*   **テーマ**: "Soft & Kawaii" (柔らかく、可愛い)
*   **スタイル**: パステルカラー、角丸 (Large Border Radius)、ソフトなくぼみやドロップシャドウを使用したおもちゃのような質感。
*   **フォント**:
    *   メイン (日本語): `Zen Maru Gothic` (丸ゴシック体)
    *   アクセント (英語/数字): `Press Start 2P` (Pixel Art Font)

## 2. 機能一覧

### 2.1 ゲームコア (Game Core)
*   **ゲームループ**: 1分間隔 (`useGameLoop`) で時間が進行（Tick）。
*   **ステータス変動**:
    *   時間経過により「おなか」「きげん」「せいけつ」が減少。
    *   ステータスが0になると「げんき (HP)」が減少。
    *   HPが0になるとキャラクターは死亡（Game Over）。
*   **永続化**: `localStorage` に状態を保存。ブラウザを閉じても再開時に経過時間を計算し、ステータスを減少させる（オフライン進行）。

### 2.2 キャラクターシステム (Character System)
*   **進化システム**:
    *   **Baby (幼年期)**: 全員共通の「タマゴちゃん」。3分で進化。
    *   **Child (成長期)**: 育成状況（パラメータ）によって3タイプに分岐。5分で進化。
    *   **Adult (成熟期)**: 全16種類の鳥キャラクター。
    *   **うんち機能**: 時間経過で画面上に発生。放置すると「せいけつ」の減少が加速する。
*   **種類**:
    *   **Baby**: Tamago Baby
    *   **Child**: Nature (森系), City (街系), Dark (夜系)
    *   **Adult**: Pippi, Ruri, Momo, Lemon, Onyx など全16種
*   **個性**: キャラクターごとに減少速度などの特性（Traits）が異なる。
*   **進化条件**: 時間経過に加え、パラメータ（きげん、おなか、せいけつ）の値によって進化先が分岐する。

### 2.3 ユーザーインターフェース (UI/UX)
*   **完全日本語化**: アプリ内のテキストは全て直感的な日本語表記。
*   **レスポンシブ & PC最適化**:
    *   **モバイル (< 768px)**: 伝統的な携帯ゲーム機風のフレーム表示。
    *   **PC (>= 768px)**: フレームを撤廃し、画面全体を使用した2カラムレイアウト。
        *   左: 巨大なドット絵キャラクターと背景アニメーション。
        *   右: ガラスモーフィズム風の操作パネル（ステータス、アクション）。

### 2.4 アクション & 機能
*   **お世話アクション**:
    *   🍎 エサをあげる (おなか回復)
    *   🎾 遊ぶ (きげん回復)
    *   🧹 掃除する (せいけつ回復)
    *   💤 寝かせる (HP回復・微回復)
    *   *各アクションにはクールダウンタイムが存在*
*   **ミニゲーム (High & Low)**:
    *   プレイ画面からいつでも挑戦可能。
    *   HighかLowかを予想し、勝利するとコイン(+50)ときげん(+30)を獲得。
    *   敗北時も参加賞としてきげん(+10)を獲得。
*   **図鑑機能 (Collection Album)**:
    *   タイトル画面「📖 ずかん」からアクセス。
    *   発見済みのキャラクターをカラーで表示。未発見はシルエット。
    *   孵化・進化時に自動で発見リストに追加される。
*   **リセット機能**:
    *   プレイ中、任意のタイミングで「最初からやり直す」ことが可能。
    *   確認ダイアログを経てデータを全消去し、タイトル画面へ戻る。

## 3. シーン遷移と画面仕様

### 3.1 タイトル画面 (Title Scene)
*   ロゴ: "TAMAGOPPI" (Pixel Art)
*   アクション: [スタート] ボタンでショップへ遷移。
*   演出: フェードイン、バウンスするボタン。

### 3.2 タマゴショップ (Egg Shop Scene)
*   表示: 巨大なタマゴのアイコン、価格（50コイン）、所持コイン。
*   アクション: [こうにゅう] ボタン。
*   ロジック: コイン不足時は購入不可。購入成功で孵化シーンへ。

### 3.3 孵化シーン (Hatching Scene)
*   演出: タマゴが割れるアニメーション（3秒間）。
*   結果: ランダムに選ばれたキャラクターが表示され、プレイ画面へ自動遷移。

### 3.4 プレイ画面 (Playing Scene)
*   **メイン表示**: 現在のキャラクター画像（アニメーション付き）。
*   **ステータス表示 (日本語)**:
    *   ❤️ げんき (HP)
    *   🍗 おなか (Hunger)
    *   🎵 きげん (Happiness)
    *   ✨ せいけつ (Cleanliness)
*   **アクションボタン**: 4種類のお世話ボタン（クールダウン中はプログレス表示）。
*   **サブ機能**: 「🔄 最初からやり直す」ボタン。

### 3.5 ゲームオーバー (Game Over Scene)
*   表示: 🪦 お墓のアイコン、「たまごっぴは星になりました...」のメッセージ。
*   アクション: [リスタート] ボタン（データリセットして再開）。

## 4. データモデル

### GameState
```typescript
interface GameState {
  scene: 'title' | 'egg' | 'hatching' | 'playing' | 'gameover' | 'album';
  coins: number; // Default: 100
  currentCharacter: Character | null;
  status: {
    hp: number;          // 0-100
    hunger: number;      // 0-100
    happiness: number;   // 0-100
    cleanliness: number; // 0-100
    age: number;         // Minutes alive
  };
  poops: Poop[];         // Active poops on screen
  unlockedCharacterIds: string[]; // For Collection Album
  isEvolving?: boolean;  // Trigger for evolution animation
  evolutionTargetId?: string;
  lastTick: number; // Timestamp
}
```

### Character & Systems Data
```typescript
type EvolutionStage = 'baby' | 'child' | 'adult';

interface Character {
  id: string;   // 'pippi', 'ruri', etc.
  name: string; // 日本語名
  stage: EvolutionStage;
  evolutionTime?: number; // Minutes to evolve
  evolutions?: Evolution[]; // Potential usage for branching logic
  traits: Traits;
  baseStats: BaseStats;
  // ... visuals (color, icon, etc.)
}

interface Poop {
  id: string;
  x: number; // 0-100%
  y: number; // 0-100%
}
```

## 5. デザインシステム (Variables)

`src/index.css` に定義された主要変数は以下の通り。

*   **Colors (Soft/Pastel)**:
    *   Primary: `#FF9EAA` (Soft Pink)
    *   Secondary: `#FFD0D0` (Pale Pink)
    *   Accent: `#A5F1E9` (Mint)
    *   Background: `#2A2640` (Soft Dark Purple)
*   **Fonts**:
    *   Main: `'Zen Maru Gothic'`
    *   Pixel: `'Press Start 2P'`
*   **Effects**:
    *   Glass: `rgba(255, 255, 255, 0.15)` + `backdrop-filter: blur(30px)`
    *   Radius: `32px` (Large), `20px` (Medium)

## 6. ディレクトリ構成
```
src/
├── assets/
│   └── sprites/       <-- キャラクター画像
├── components/
│   ├── Layout/        <-- レスポンシブレイアウト (PC/Mobile切替)
│   └── Scenes/        <-- 各シーンコンポーネント (日本語化済み)
├── context/           <-- GameContext, GameReducer
├── hooks/             <-- useGameLoop, usePersistence
├── types/             <-- TypeScript型定義
├── data/              <-- キャラクターデータ, アクション定義
└── utils/             <-- 計算ロジック
```

## 更新履歴
| 日付       | バージョン | 変更内容                                     |
| ---------- | ---------- | -------------------------------------------- |
| 2026-01-28 | v1.0       | 初期MVP実装 (CUIライク/Glassmorphism)        |
| 2026-01-28 | v2.0       | デザイン刷新(Kawaii), 日本語化, PCレイアウト |
| 2026-01-31 | v2.1       | データモデル詳細化 (うんち, 進化, 図鑑機能)  |
