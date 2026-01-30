# GEMINI.md - The Map for Autonomous Agents

このファイルは、エージェントがプロジェクトの構造を理解するためのエントリーポイントです。
詳細な仕様は以下のリンク先を参照してください。

## 📍 Documentation Index (Must Read)

* **設計の憲法 (Architecture & Rules)**
    * `docs/architecture.md`: アーキテクチャのレイヤー構造と実装判断基準。**実装前に必ず確認すること。**
    * `docs/commit-rules.md`: コミットとPRの品質基準。**完了宣言をする前に必ず確認すること。**

* **仕様書 (Specifications)**
    * `docs/specs/master_spec.md`: **現在のプロダクト全体仕様。常に最新状態を反映。**
    * `docs/specs/features/`: 機能別の詳細仕様書。

* **ドメイン知識 (Domain Knowledge)**
    * `docs/domain/`: ビジネスルールと用語集。機能実装時は、関連するドメインファイルを `markdown-reader` スキルで参照すること。

* **開発ログ (Dev Logs)**
    * `logs/`: 開発の軌跡、試行錯誤、結果分析を記録する場所。タスク完了時には必ずここへ記録を残すこと。

## 🔄 開発フロー

```
1. 要件定義 (task_definition.md)
       ↓
2. 仕様設計 (docs/specs/features/{feature}_spec.md を作成)
       ↓
3. レビュー・承認 (ユーザーに確認)
       ↓
4. TDD実装 (tdd-architect-scribe スキルを使用)
       ↓
5. master_spec.md を更新 (機能仕様をマージ)
       ↓
6. 完了・ログ記録 (logs/)
```

## 🛠️ Tools & Skills
* `markdown-reader`: ドキュメントを段階的に読み込むためのスキル。コンテキスト消費を抑えるために必須。
* `tdd-architect-scribe`: テスト駆動開発(TDD)を行いながら開発ログを記録するスキル。実装時は必ずこれを使用する。
* `npm-security-check`: **npmパッケージのインストール前に必ず使用する。** サプライチェーン攻撃を防止するセキュリティチェックスキル。
* `remove-checkerboard-background`: 市松模様の背景を持つ画像から背景を透過（削除）するスキル。キャラクター画像生成後に使用する。

## 🖼️ アセット生成ワークフロー (Character Image)

新しいキャラクター画像（ドット絵など）を生成する際は、以下の手順に従うこと。

1.  **画像生成**: `generate_image` ツールを使用してキャラクター画像を生成する。
    *   背景は「透過を示す市松模様」として生成されることがある。
2.  **バックアップ**: 生成された元画像を安全な場所（例: `src/assets/sprites/backup/`）にコピーする。
3.  **背景透過処理**: `remove-checkerboard-background` スキルを使用して市松模様を除去し、真の透過PNG画像を作成する。
4.  **配置**: 透過処理後の画像を `src/assets/sprites/` に配置して使用する。

## 📝 Task Format
* **プロジェクト立ち上げ時**: `templates/project_init_spec.md` を使用して初期設計を行います。
* タスクの依頼は `templates/task_definition.md` の形式で行われます。
* 機能仕様書は `templates/feature_spec_template.md` を使用して作成します。
