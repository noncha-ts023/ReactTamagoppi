# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    コインを稼ぎ、きげんを回復するためのミニゲーム（High & Low）を実装する。
  </Summary>

  <Context>
    現在は「遊ぶ」コマンドできげんを回復していますが、能動的にコインを稼ぐ手段がありません。
    シンプルなカードゲームを導入することで、ゲームプレイの多様性を高めます。
  </Context>

  <Requirements>
    1. **ゲームルール (High & Low)**:
       - 1〜13のトランプカードを使用。
       - 基準となるカードが表示される。
       - 次のカードが「High（より大きい）」か「Low（より小さい）」かを予想する。
       - 同じ数字の場合は負け（または引き分け）。
    2. **報酬**:
       - 勝利: コイン +50、きげん +30
       - 敗北: きげん +10（参加賞）
    3. **UI**:
       - プレイ画面からモーダルウィンドウでミニゲーム画面を開く。
       - カードのグラフィック（数字だけorドット絵カード）。
       - "High", "Low" ボタン。
       - 結果表示演出（Win/Lose）。
    4. **制限**:
       - 連続プレイ不可（クールダウンを設定、例: 1分）。
  </Requirements>

  <References>
    - [Master Spec](docs/specs/master_spec.md)
  </References>

  <AcceptanceCriteria>
    - [ ] 「ミニゲーム」ボタンが追加されていること。
    - [ ] モーダルでゲームがプレイできること。
    - [ ] High/Lowの判定が正しいこと。
    - [ ] 結果に応じてコインとステータスが増加すること。
  </AcceptanceCriteria>
</TaskDefinition>

## 実装案 (Proposed Design)

### 1. データ構造
`GameState` にミニゲームの状態を持つ必要はない（一時的なUIの状態）。
結果が出た時に `dispatch({ type: 'MINIGAME_RESULT', payload: { win: boolean } })` のようにアクションを送る。

### 2. コンポーネント構成
- `MiniGameModal.tsx`: ミニゲームのロジックとUIを担当。
  - 状態: `currentCard`, `nextCard` (非公開), `gameState` ('ready', 'playing', 'result')
- `PlayingScene.tsx`: モーダルを表示するためのボタンと状態管理。

### 3. Reducer
- `MINIGAME_COMPLETE` アクションを追加。
  - ペイロード: `{ coins: number, happiness: number }`
  - 勝利/敗北ロジックはコンポーネント側で判定し、結果の増減値をReducerに送る（またはReducerで判定するが、今回はシンプルに結果だけ送る）。

### 4. アセット
- カード画像が必要？ -> CSSとテキストで表現するか、簡易的なドット絵スプライトを使用。
- 今回はCSSでリッチなカード風UIを作る（アセット生成の手間を省くため）。
