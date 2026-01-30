# Commit & Quality Rules

## 完了の定義 (Definition of Done)
エージェントがタスク完了を宣言する前に、必ず以下のチェックリストを通過していること。

- [ ] **Lint/Format**: コードフォーマッタとLinterのエラーがないこと。
- [ ] **Tests**: 関連する単体テストが全てパスしていること。
- [ ] **Type Check**: 型定義エラーが存在しないこと。
- [ ] **Docs**: 実装に合わせてドキュメント（`docs/`）に齟齬が生じていないか確認すること。
- [ ] **Specs**: `master_spec.md` に機能仕様がマージされていること。

## Commit Message Format
`<type>: <subject>`

* `feat`: 新機能
* `fix`: バグ修正
* `docs`: ドキュメントのみの変更
* `refactor`: 仕様変更を含まないコードの変更
* `test`: テスト関連
