# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    筆毛（ほげ）の出現位置を調整し、キャラクターの頭部に自然に表示されるようにする。
  </Summary>

  <Context>
    現在の筆毛（Pin Feather）の出現位置ロジックが、キャラクター画像の頭部位置と合っておらず、
    宙に浮いているように見えてしまっています。これを修正し、より「頭に生えている」感を出します。
  </Context>

  <Requirements>
    1. **出現座標の最適化**:
       - 現状のランダム生成ロジック (X: 20-80%, Y: 5-25%) を見直し、より頭部に集中させる。
       - 例: X: 35-65% (中心寄り), Y: 10-25% (少し下げる) など。
    2. **表示範囲の確認**:
       - `KakikakiOverlay` がキャラクター画像と完全に一致しているか確認し、ずれている場合は修正する。
       - CSSでの位置合わせ（position: absolute）が正しいか。
  </Requirements>

  <References>
    - [Game Logic](src/utils/gameLogic.ts)
    - [Overlay Component](src/components/Interaction/KakikakiOverlay.tsx)
    - [Playing Scene CSS](src/components/Scenes/PlayingScene.module.css)
  </References>

  <AcceptanceCriteria>
    - [ ] 筆毛がキャラクターの頭部付近（画像の上部中央）に表示されること
    - [ ] 宙に浮いているような違和感がないこと
  </AcceptanceCriteria>
</TaskDefinition>

## 次のステップ
1. `src/utils/gameLogic.ts` の生成座標ロジックを修正する
2. 必要であれば `PlayingScene.module.css` のレイアウトを確認・修正する
