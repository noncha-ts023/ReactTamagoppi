# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    発見したキャラクターを記録・閲覧できる「図鑑（コレクション）」機能を実装する。
  </Summary>

  <Context>
    キャラクターの種類が増えましたが、一度育て終わると記録に残りません。
    プレイヤーの収集意欲を刺激するため、過去に育てたキャラクターを図鑑として記録します。
  </Context>

  <Requirements>
    1. **データ保存**:
       - ゲーム状態 (`GameState`) に `unlockedCharacterIds` (発見済みIDリスト) を持たせる。
       - キャラクター入手時（孵化、進化）にIDをリストに追加し、永続化する。
    2. **図鑑画面 (Album Scene)**:
       - タイトル画面から「ずかん」ボタンで遷移。
       - 全キャラクター（Baby, Child, Adult含む）をグリッド表示。
    3. **表示ルール**:
       - **発見済み**: カラー画像と名前を表示。
       - **未発見**: シルエット（黒塗り）または「？」アイコンを表示。名前は「？？？」。
    4. **遷移**:
       - 図鑑画面から「もどる」ボタンでタイトル画面へ。
  </Requirements>

  <References>
    - [Master Spec](docs/specs/master_spec.md)
  </References>

  <AcceptanceCriteria>
    - [ ] `GameState` にコレクションデータが保存されること。
    - [ ] 孵化・進化時にデータが正しく更新されること。
    - [ ] タイトル画面に「図鑑」ボタンがあること。
    - [ ] 図鑑画面で発見/未発見の区別がされていること。
  </AcceptanceCriteria>
</TaskDefinition>

## 実装案 (Proposed Design)

### 1. データ構造
```typescript
interface GameState {
  // ...
  unlockedCharacterIds: string[]; // ['tamago_baby', 'pippi', ...]
}
```

### 2. ロジック変更
- `START_GAME` (初期化・孵化): 誕生したキャラクターIDを追加。
- `EVOLVE` (進化): 進化後のキャラクターIDを追加。
- `LOAD`: ロード時に既存のリストを維持。

### 3. UI実装
- `AlbumScene.tsx`: 新規シーン。
  - `CHARACTER_DATA` の全キーをループして表示。
  - `unlockedCharacterIds.includes(id)` で判定。
  - CSS filter: `brightness(0)` でシルエット表現が可能。
- `TitleScene.tsx`: 「ずかん」ボタン追加。
- `gameReducer`: シーン遷移アクション `OPEN_ALBUM` を追加。
