# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    お部屋の模様替え (Room Decoration) 機能の実装。コインを使用して壁紙やインテリアを購入し、ゲーム画面の見た目をカスタマイズできるようにする。
  </Summary>

  <Context>
    現在のゲームにはコインを消費する明確な動機が不足しています。
    プレイヤーがコインを集めるモチベーションを高め、愛着を持ってプレイを継続できるようにするため、
    背景やアイテムを自由にカスタマイズできる「模様替え」機能を導入します。
    「森セット」「宇宙セット」などのテーマ性を持たせることで、コレクション要素も強化します。
  </Context>

  <Requirements>
    1. **データモデルの拡張**:
       - `Item` 型の定義 (ID, 名前, タイプ(壁紙/床/家具), 価格, アセットパス, 効果)。
       - `GameState` に `inventory` (所持アイテム) と `currentRoom` (現在の配置) を追加。
    2. **ショップ機能**:
       - アイテム一覧を表示し、コインで購入できるUI。
       - 所持コイン不足時の制御。
    3. **模様替え機能**:
       - 所持アイテムから選択して装備（配置）するUI。
       - 背景（壁紙）と前景（置物）の切り替え。
    4. **ゲーム画面への反映**:
       - `PlayingScene` で現在の `currentRoom` 設定に基づいて背景やアイテムを描画する。
  </Requirements>

  <References>
    - Master Spec: docs/specs/master_spec.md
    - Types: src/types/index.ts
    - Scene: src/components/Scenes/PlayingScene.tsx
  </References>

  <AcceptanceCriteria>
    - [ ] アイテム（壁紙・置物）をコインで購入できること
    - [ ] 購入したアイテムを「模様替え」画面で選択・適用できること
    - [ ] 適用したアイテムがゲームプレイ画面に正しく反映されること
    - [ ] コインが減少し、データが保存されること
    - [ ] commit-rules.md に従い静的解析をパスすること
    - [ ] master_spec.md に機能仕様がマージされていること
  </AcceptanceCriteria>
</TaskDefinition>

## 次のステップ
1. この要件に基づき `docs/specs/features/room_decoration_spec.md` を作成する
2. ユーザーのレビュー・承認を得る
3. TDD実装を開始する
