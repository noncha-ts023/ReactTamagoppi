# Feature Specification: Room Decoration (お部屋の模様替え)

## 1. 概要
コインを消費して「壁紙」「床」「家具」などのアイテムを購入し、ゲーム画面（`PlayingScene`）の背景や前景をカスタマイズできる機能。
また、プレイ画面でのコイン所持数表示を追加する。

## 2. 目的
- **コイン消費の動機付け**: 稼いだコインを使う楽しみを提供し、ゲームプレイ（ミニゲーム等）の継続率を高める。
- **愛着の形成**: 自分だけの部屋を作ることで、キャラクターへの愛着を深める。

## 3. 仕様詳細

### 3.1 データモデル

#### Item (アイテム)
```typescript
type ItemType = 'wallpaper' | 'floor' | 'furniture';

interface Item {
  id: string;
  name: string;
  type: ItemType;
  price: number;
  assetUrl: string; // CSS background or Image URL
  description: string;
}
```

#### Inventory & Room State (所持品・部屋状態)
`GameState` を拡張する。
```typescript
interface GameState {
  // ... existing fields
  inventory: string[]; // List of owned specific item IDs (e.g., ['wallpaper_forest', 'floor_wood'])
  currentRoom: {
    wallpaper: string; // ID (default: 'wallpaper_default')
    floor: string;     // ID (default: 'floor_default')
    furniture: string | null; // ID or null
  };
}
```
*初期状態*: デフォルトの壁紙・床を所持および装備済みとする。

### 3.2 ショップ機能 (Shop System)
*   **アクセス**: 既存の「タマゴショップ」を拡張、または新しい「インテリアショップ」ボタンをメニューに追加（要UI検討、今回はタマゴショップとは別に「ショップ」タブを設けるか、既存ショップ画面にタブを作る）。
    *   **提案**: タイトル画面のメニュー、またはプレイ画面の設定ボタンからアクセス。今回は**タイトル画面の「ショップ」ボタン**を汎用的なショップメニューとし、そこで「タマゴ」「インテリア」を選べるようにする。
*   **UI**:
    *   アイテム一覧表示（アイコン、名前、価格）。
    *   購入ボタン（所持済みなら「所持済み」、コイン不足ならグレーアウト）。
    *   購入時の確認ダイアログ。

### 3.3 模様替え機能 (Decoration System)
*   **アクセス**: プレイ画面のサブメニュー、または専用の「もようがえ」ボタンを追加。
*   **UI**:
    *   カテゴリ選択（かべがみ / ゆか / かぐ）。
    *   所持アイテム一覧。
    *   選択するとプレビューまたは即時反映。
    *   「保存」で確定。

### 3.4 プレイ画面 (Playing Scene) の変更
*   **背景描画**: `currentRoom.wallpaper` に応じてコンテナの背景を変更。
*   **床描画**: `currentRoom.floor` に応じて下部のデザインを変更。
*   **家具描画**: `currentRoom.furniture` がある場合、キャラクターの背後または手前に画像を表示。
*   **コイン表示 (New)**:
    *   画面右上（またはステータス周辺）に現在の所持コイン数を常時表示する。
    *   デザイン: 💰 アイコン + 数字 (例: `💰 150`)。

## 4. アイテムリスト案 (MVP)

| ID                  | Name           | Type      | Price | Description                |
| :------------------ | :------------- | :-------- | :---- | :------------------------- |
| `wallpaper_default` | シンプルなかべ | wallpaper | 0     | 初期の壁紙。               |
| `floor_default`     | フローリング   | floor     | 0     | 初期の床。                 |
| `wallpaper_forest`  | 森のけしき     | wallpaper | 200   | マイナスイオンたっぷり。   |
| `floor_grass`       | 芝生           | floor     | 150   | ふかふかの緑。             |
| `furniture_perch`   | 止まり木       | furniture | 300   | 鳥さんが休みやすい木。     |
| `wallpaper_space`   | 宇宙           | wallpaper | 500   | 星がきらめく神秘的な空間。 |

## 5. UI/UX フロー案

1.  **コイン確認**: プレイ画面右上で所持コイン `💰 220` を確認。
2.  **ショップへ**: 一旦タイトルに戻り（またはメニューから）「ショップ」へ。
3.  **購入**: 「森のけしき(200)」を購入。コインが `💰 20` に減る。
4.  **模様替え**: プレイ画面に戻り、「模様替え」ボタンを押す。
5.  **適用**: 「森のけしき」を選択。背景が森に変わる。
6.  **完了**: 満足してゲームに戻る。

## 6. 実装ステップ
1.  **Type定義**: `Item`, `Inventory` 等の定義追加。
2.  **データ作成**: `ItemData.ts` にアイテム基本データを登録。
3.  **State拡張**: `gameReducer` に `BUY_ITEM`, `EQUIP_ITEM` アクションを追加。
4.  **UI実装**:
    - `CoinDisplay` コンポーネント。
    - `PlayingScene` への組み込み（背景反映ロジック含む）。
    - `ShopScene` / `ShopModal` の実装（タブ切り替え）。
    - `DecorationModal` の実装。

## 7. テスト項目
- [ ] コイン表示が正しく更新されるか。
- [ ] コイン不足で購入できないこと。
- [ ] 購入したアイテムがインベントリに追加されること。
- [ ] 装備したアイテムがプレイ画面に反映されること。
- [ ] データのセーブ・ロードで装備状態が維持されること。

## 8. アセット制作方針
壁紙やアイテムの画像素材は、以下の手段で用意します。

1.  **壁紙 (Wallpapers)**:
    - シンプルな柄（水玉、ストライプ等）: **CSSグラデーション/パターン** で実装（軽量化のため）。
    - 風景（森、宇宙等）: **画像生成ツール (`generate_image`)** を使用して作成し、`src/assets/backgrounds/` に配置。
2.  **アイテム (Items)**:
    - 家具・置物: **画像生成ツール** でピクセルアート風の画像を生成。背景透過処理 (`remove-checkerboard-background` skill) を行い、`src/assets/items/` に配置。
