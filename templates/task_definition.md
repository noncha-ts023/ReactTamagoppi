# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    <!-- ここに機能の概要を1行で書く -->
  </Summary>

  <Context>
    <!-- 背景や動機 -->
  </Context>

  <Requirements>
    <!-- 具体的な要件 -->
  </Requirements>

  <References>
    <!-- 参照すべきドキュメントへのパス -->
    - Master Spec: docs/specs/master_spec.md
    - Domain: docs/domain/
    - Architecture: docs/architecture.md
  </References>

  <AcceptanceCriteria>
    <!-- 完了条件・テストケース -->
    - [ ] 正常系: 
    - [ ] 異常系: 
    - [ ] commit-rules.md に従い静的解析をパスすること
    - [ ] master_spec.md に機能仕様がマージされていること
  </AcceptanceCriteria>
</TaskDefinition>

## 次のステップ
1. この要件に基づき `docs/specs/features/{feature}_spec.md` を作成する
2. ユーザーのレビュー・承認を得る
3. TDD実装を開始する
