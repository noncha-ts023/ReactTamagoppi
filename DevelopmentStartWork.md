

指示：プロジェクトの初期構造をセットアップしてください

あなたはGoogle Antigravityの熟練アーキテクトです。現在、このプロジェクトは空の状態です。
以下の仕様に従い、ベストプラクティスに準拠したディレクトリ構造と初期ファイルを一括で作成してください。

## 1. 作成するディレクトリ構造

```
project-root/
├── .antigravity/skills/
├── templates/
├── docs/
│   ├── domain/
│   └── specs/
│       └── features/      <-- 機能別仕様書
├── logs/                  <-- 開発ログ格納用
└── src/
```

## 2. 作成するファイルとその内容

以下のファイルパスと内容で、実際にファイルを作成してください。
各ファイルは `<!-- FILE_START -->` と `<!-- FILE_END -->` で区切られています。

---

<!-- FILE_START: GEMINI.md -->
### File: `GEMINI.md`

```markdown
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

## 📝 Task Format
* **プロジェクト立ち上げ時**: `templates/project_init_spec.md` を使用して初期設計を行います。
* タスクの依頼は `templates/task_definition.md` の形式で行われます。
* 機能仕様書は `templates/feature_spec_template.md` を使用して作成します。
```
<!-- FILE_END: GEMINI.md -->

---

<!-- FILE_START: README.md -->
### File: `README.md`

```markdown
# Project Name

## 概要
Google Antigravity Best Practices に基づく開発プロジェクト。

## 開発フロー
1. `GEMINI.md` を読み、ドキュメントの場所を把握する。
2. `templates/task_definition.md` に基づく指示を受け取る。
3. `templates/feature_spec_template.md` を使って仕様書を作成する。
4. ユーザーのレビュー・承認を得る。
5. `tdd-architect-scribe` スキルでTDD実装する。
6. `docs/specs/master_spec.md` に機能仕様をマージする。
7. 作業完了後、`logs/` に開発ログを記録し、知見を蓄積する。
```
<!-- FILE_END: README.md -->

---

<!-- FILE_START: templates/task_definition.md -->
### File: `templates/task_definition.md`

```markdown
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
```
<!-- FILE_END: templates/task_definition.md -->

---

<!-- FILE_START: templates/project_init_spec.md -->
### File: `templates/project_init_spec.md`

```markdown
# プロジェクト初期設計仕様書

このドキュメントはAIエージェントと共同で埋めていく、プロジェクト立ち上げ時の設計仕様書です。
各セクションを順番に議論しながら決定していきます。

---

## 1. プロジェクト概要

### 1.1 プロジェクト名
<!-- プロジェクトの名称 -->

### 1.2 目的・ゴール
<!-- このプロジェクトで達成したいこと -->

### 1.3 ターゲットユーザー
<!-- 誰が使うのか、どんなシーンで使うのか -->

### 1.4 成功指標
<!-- 何をもって成功とするか（定量的なら尚良し） -->

---

## 2. スコープ定義

### 2.1 MVP（最小限のプロダクト）に含めるもの
- [ ] 
- [ ] 
- [ ] 

### 2.2 MVP後に検討するもの（Phase 2以降）
- 
- 

### 2.3 スコープ外（やらないこと）
- 
- 

---

## 3. 技術選定

### 3.1 フロントエンド
| 項目           | 選定 | 理由 |
| -------------- | ---- | ---- |
| フレームワーク |      |      |
| UIライブラリ   |      |      |
| 状態管理       |      |      |
| ビルドツール   |      |      |

### 3.2 バックエンド
| 項目           | 選定 | 理由 |
| -------------- | ---- | ---- |
| 言語           |      |      |
| フレームワーク |      |      |
| ORM/DB接続     |      |      |

### 3.3 データベース
| 項目         | 選定 | 理由 |
| ------------ | ---- | ---- |
| RDBMS/NoSQL  |      |      |
| ホスティング |      |      |

### 3.4 インフラ・デプロイ
| 項目         | 選定 | 理由 |
| ------------ | ---- | ---- |
| ホスティング |      |      |
| CI/CD        |      |      |
| コンテナ     |      |      |

### 3.5 その他ツール
| 項目      | 選定 | 理由 |
| --------- | ---- | ---- |
| 認証      |      |      |
| ログ/監視 |      |      |
| テスト    |      |      |

---

## 4. アーキテクチャ設計

### 4.1 システム構成図
<!-- Mermaid図やテキストで記述 -->
```
[ユーザー] → [フロントエンド] → [API] → [データベース]
```

### 4.2 採用するアーキテクチャパターン
<!-- Clean Architecture, MVC, Layered, etc. -->

### 4.3 ディレクトリ構成案
```
src/
├── 
├── 
└── 
```

---

## 5. 非機能要件

### 5.1 パフォーマンス
<!-- 応答時間、同時接続数など -->

### 5.2 セキュリティ
<!-- 認証方式、データ暗号化、脆弱性対策 -->

### 5.3 可用性・スケーラビリティ
<!-- SLA、スケールアウト戦略 -->

### 5.4 保守性
<!-- ログ、監視、アラート -->

---

## 6. 開発環境

### 6.1 必要なツール・バージョン
| ツール  | バージョン | 備考 |
| ------- | ---------- | ---- |
| Node.js |            |      |
| Python  |            |      |
| Docker  |            |      |

### 6.2 環境構築手順
1. 
2. 
3. 

### 6.3 開発時のルール
- コーディング規約: 
- ブランチ戦略: 
- コミットメッセージ: `docs/commit-rules.md` 参照

---

## 7. 制約・前提条件

### 7.1 技術的制約
<!-- 使用できない技術、既存システムとの互換性など -->

### 7.2 ビジネス的制約
<!-- 予算、スケジュール、人員など -->

### 7.3 前提条件
<!-- この設計が成り立つための前提 -->

---

## 8. リスクと対策

| リスク | 影響度 | 発生確率 | 対策 |
| ------ | ------ | -------- | ---- |
|        |        |          |      |

---

## 9. 決定事項サマリ

### 確定した項目
- [ ] プロジェクト概要
- [ ] スコープ定義
- [ ] 技術選定
- [ ] アーキテクチャ設計
- [ ] 非機能要件
- [ ] 開発環境

### 次のアクション
1. このドキュメントの内容を `docs/specs/master_spec.md` に反映する
2. MVP機能ごとに `docs/specs/features/{feature}_spec.md` を作成する
3. 環境構築を開始する
```
<!-- FILE_END: templates/project_init_spec.md -->

---

<!-- FILE_START: templates/feature_spec_template.md -->
### File: `templates/feature_spec_template.md`

```markdown
# 機能仕様書: {Feature Name}

## 概要
<!-- この機能が何をするか、1-2行で説明 -->

## 背景・動機
<!-- なぜこの機能が必要か -->

## 機能要件

### ユースケース
<!-- ユーザーがこの機能をどう使うか -->

### 入出力仕様
| 項目   | 型  | 説明 |
| ------ | --- | ---- |
| Input  |     |      |
| Output |     |      |

### ビジネスルール
<!-- 守るべきルール、制約条件 -->

## 非機能要件
<!-- パフォーマンス、セキュリティ等 -->

## 依存関係
<!-- 他の機能やモジュールとの関係 -->

## 受け入れ基準
- [ ] 
- [ ] 
- [ ] 

## 実装メモ
<!-- 実装完了後に記入 -->
- 実装日: 
- 関連ファイル: 
- テストファイル: 
```
<!-- FILE_END: templates/feature_spec_template.md -->

---

<!-- FILE_START: docs/specs/master_spec.md -->
### File: `docs/specs/master_spec.md`

```markdown
# Master Specification

このドキュメントは、プロダクトの現在の全体仕様を記載しています。
機能追加・変更時は、必ずこのドキュメントを更新してください。

## プロダクト概要
<!-- プロダクトの目的と概要 -->

## 機能一覧

| 機能名 | 概要 | 仕様書リンク | ステータス |
| ------ | ---- | ------------ | ---------- |
|        |      |              |            |

## アーキテクチャ概要
<!-- システム構成の概要図や説明 -->

## データモデル
<!-- 主要なエンティティとその関係 -->

## API一覧
<!-- 公開APIのエンドポイント一覧 -->

## 更新履歴
| 日付 | 変更内容 | 関連仕様書 |
| ---- | -------- | ---------- |
|      |          |            |
```
<!-- FILE_END: docs/specs/master_spec.md -->

---

<!-- FILE_START: docs/specs/features/_index.md -->
### File: `docs/specs/features/_index.md`

```markdown
# Feature Specifications Index

このディレクトリには、機能別の詳細仕様書が格納されます。

## 仕様書作成ルール
1. `templates/feature_spec_template.md` をコピーして使用する
2. ファイル名は `{feature_name}_spec.md` とする（例: `auth_spec.md`）
3. 実装完了後は `master_spec.md` に内容をマージする

## 仕様書一覧
<!-- 機能仕様書へのリンクを追記 -->
```
<!-- FILE_END: docs/specs/features/_index.md -->

---

<!-- FILE_START: logs/template_log.md -->
### File: `logs/template_log.md`

```markdown
# Dev Log: [YYYY-MM-DD] [Task Summary]

## 🎯 目的 (Goal)
* 今回のタスクで達成しようとしたこと

## 🤖 行動ログ (Action Log)
* [試行] どのようなアプローチをとったか
* [変更] どのファイルを修正したか

## 🔍 分析と学び (Analysis & Insights)
* **Result**: 成功 / 失敗
* **Why**: なぜうまくいったのか、またはなぜ失敗したのか
* **Improvement**: 次回への改善点、またはドキュメント(`docs/`)へのフィードバック

## ⏭️ Next Actions
* 次に行うべきタスク
```
<!-- FILE_END: logs/template_log.md -->

---

<!-- FILE_START: docs/architecture.md -->
### File: `docs/architecture.md`

```markdown
# Architecture Guide

## 基本思想
* **Clean Architecture / Layered Architecture** を採用する。
* 依存の方向は `Presentation -> Application -> Domain <- Infrastructure` とする。

## レイヤー定義と責務
1.  **Presentation**: UI、APIエンドポイント。ロジックを持たず、Application層へ委譲する。
2.  **Application**: ユースケース。ドメインオブジェクトを協調させて目的を達成する。
3.  **Domain**: ビジネスロジック、エンティティ。フレームワークに依存しない純粋なコード。
4.  **Infrastructure**: DBアクセス、外部API通信。Domain層のInterfaceを実装する。

## 実装判断基準 (Decision Flow)

### Q: ロジックをどこに書くべきか？
* そのロジックは「画面の表示」に関わる？ -> **Presentation**
* そのロジックは「ビジネスのルール」？ -> **Domain**
* そのロジックは「手順の制御」？ -> **Application**

### Q: Entity vs Value Object?
1.  識別子（ID）が必要か？ -> YES: **Entity**
2.  属性が変わっても同一とみなすか？ -> YES: **Entity**
3.  値を交換可能として扱うか？ -> YES: **Value Object**
```
<!-- FILE_END: docs/architecture.md -->

---

<!-- FILE_START: docs/commit-rules.md -->
### File: `docs/commit-rules.md`

```markdown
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
```
<!-- FILE_END: docs/commit-rules.md -->

---

<!-- FILE_START: docs/domain/_index.md -->
### File: `docs/domain/_index.md`

```markdown
# Domain Knowledge Index

このディレクトリには、ビジネスドメインごとの知識（用語、ルール、状態遷移）が格納されます。
新しいドメインが登場した場合は、このディレクトリに新しいMarkdownファイルを作成してください。
```
<!-- FILE_END: docs/domain/_index.md -->

---

<!-- FILE_START: .antigravity/skills/tdd-architect-scribe/SKILL.md -->
### File: `.antigravity/skills/tdd-architect-scribe/SKILL.md`

```markdown
---
name: tdd-architect-scribe
description: Use this skill when the user is developing software, writing code, refactoring, or setting up a development environment. It enforces Test Driven Development (TDD) cycles and logs progress.
---

# TDD Architect & Scribe

## 説明
テスト駆動開発（TDD）のサイクル（Red -> Green -> Refactor）を厳格に遵守させ、同時に開発の軌跡を詳細なログとして記録するスキルです。
言語やフレームワークを問わず、実装コードを書く前にテストコードの存在を必須とし、開発プロセスそのものをドキュメント化します。

## アクション手順

### Phase 1: Test First (Red)
1.  **要件の確認**: 実装する機能の要件を入出力（Input/Output）レベルで明確にします。
2.  **テスト作成**: 実装コードを書く**前に**、必ず失敗するテストケースを作成します。
    - 対象: ロジックの境界値、異常系、UIの期待される挙動など。
3.  **確認**: テストを実行し、意図通りに失敗（Red）することを確認します。

### Phase 2: Implementation (Green)
1.  **最小実装**: テストを通過させるための必要最小限のコードを実装します。
2.  **検証**: テストが通過（Green）することを確認します。

### Phase 3: Logging (The Scribe)
開発の節目（テスト作成時、実装完了時、エラー解決時）に、自動的に以下のフォーマットで `docs/development_log.md` に追記します。
（ファイルが存在しない場合は作成します）

- **Timestamp**: (現在時刻)
- **Phase**: [TDD-Red / TDD-Green / Refactor / Environment-Setup]
- **Change**: (行った変更の要約)
- **Reason**: (なぜその変更が必要だったか、技術的な選定理由)
- **Next**: (次に行うべきステップ)

## 制約事項
- テストコードが存在しない機能の実装コードを提案してはいけません。
- 環境構築の手順（0から1へ）も、実行コマンドと共にログに記録してください。
```
<!-- FILE_END: .antigravity/skills/tdd-architect-scribe/SKILL.md -->

---

<!-- FILE_START: .antigravity/skills/markdown-reader/SKILL.md -->
### File: `.antigravity/skills/markdown-reader/SKILL.md`

```markdown
---
name: markdown-reader
description: A tool to progressively read markdown files by their headings to reduce context consumption.
---

# Markdown Progressive Reader

## 説明
【重要】長大なドキュメントを一度に全て読み込むと、エージェントのコンテキストウィンドウ（短期記憶）を圧迫し、思考能力の低下やコスト増大（＝重力）を招きます。
このスキルは、ドキュメントの「見出しだけ」を先に読み、必要な箇所のみをピンポイントで取得するための「反重力装置」として機能します。
エージェントは必ずこのツールを通してドキュメントを参照してください。

## Usage
Use the python script located at `scripts/reader.py` inside this skill directory.

```bash
python3 .antigravity/skills/markdown-reader/scripts/reader.py --tree <filepath>
```
```
<!-- FILE_END: .antigravity/skills/markdown-reader/SKILL.md -->

---

<!-- FILE_START: .antigravity/skills/markdown-reader/scripts/reader.py -->
### File: `.antigravity/skills/markdown-reader/scripts/reader.py`

```python
# A simple script to help agents read markdown progressively
# Purpose: To reduce context consumption by reading only necessary sections.
import argparse
import os

def read_markdown_tree(filepath):
    """
    Reads only the headings of a markdown file to display structure.
    This helps agents navigate large files without loading full content.
    """
    if not os.path.exists(filepath):
        return "Error: File not found."
    
    tree_lines = []
    with open(filepath, 'r', encoding='utf-8') as f:
        for line in f:
            if line.strip().startswith('#'):
                tree_lines.append(line.strip())
    return "\n".join(tree_lines)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Markdown Progressive Reader Skill")
    parser.add_argument("--tree", action="store_true", help="Show headings only (Low token usage)")
    parser.add_argument("file", type=str, help="Target markdown file path")
    args = parser.parse_args()
    
    if args.tree:
        print(read_markdown_tree(args.file))
    else:
        # Default behavior: read full content
        # In a full implementation, this would allow section-based reading.
        with open(args.file, 'r', encoding='utf-8') as f:
            print(f.read())
```
<!-- FILE_END: .antigravity/skills/markdown-reader/scripts/reader.py -->

---

<!-- FILE_START: .antigravity/skills/npm-security-check/SKILL.md -->
### File: `.antigravity/skills/npm-security-check/SKILL.md`

```markdown
---
name: npm-security-check
description: npmパッケージをインストールする前にセキュリティチェックを行い、サプライチェーン攻撃を防止するスキル。
---

# NPM Security Check

## 説明
【重要】npmサプライチェーン攻撃は、悪意のあるパッケージや乗っ取られたパッケージを通じてプロジェクトを侵害します。
このスキルは、パッケージをインストールする**前に**セキュリティチェックを行い、リスクを軽減します。

## 使用タイミング
**必ず以下のタイミングで使用すること：**
- `npm install <package>` を実行する前
- `package.json` に新しい依存関係を追加する前
- 既存プロジェクトの依存関係を監査する時

## チェック項目

### 1. パッケージ基本情報
- パッケージ名のtyposquatting（類似名詐欺）チェック
- 最終更新日（長期間更新されていないものは注意）
- 週間ダウンロード数（極端に少ないものは注意）
- メンテナー情報

### 2. 脆弱性チェック
- `npm audit` による既知の脆弱性確認
- Snyk/Socket.dev等の外部サービスでの追加チェック

### 3. サプライチェーン攻撃指標
- postinstall スクリプトの有無と内容確認
- 依存関係の数と深さ（過度に多い場合は注意）
- 最近のメンテナー変更（乗っ取りの可能性）
- GitHubリポジトリの存在と整合性

## 使用方法

### 単一パッケージのチェック
```bash
bash .antigravity/skills/npm-security-check/scripts/check.sh <package-name>
```

### 全依存関係の監査
```bash
npm audit
npm audit --audit-level=high
```

### 推奨ワークフロー
1. パッケージ名を確認（typosquattingに注意）
2. npmjs.com でパッケージページを確認
3. `check.sh` でセキュリティチェック実行
4. 問題なければインストール
5. `npm audit` で最終確認

## 危険サイン（Red Flags）
- ⚠️ 週間ダウンロード数が極端に少ない（< 1000）
- ⚠️ 最終更新が2年以上前
- ⚠️ postinstall スクリプトで外部通信している
- ⚠️ 依存関係が100以上
- ⚠️ メンテナーが最近変更された
- ⚠️ GitHubリポジトリが存在しない or 不一致

## 安全なパッケージ選定基準
- ✅ 週間ダウンロード数 10万以上
- ✅ 定期的にメンテナンスされている
- ✅ 著名な組織/開発者が管理
- ✅ TypeScript型定義が提供されている
- ✅ テストカバレッジが高い
```
<!-- FILE_END: .antigravity/skills/npm-security-check/SKILL.md -->

---

<!-- FILE_START: .antigravity/skills/npm-security-check/scripts/check.sh -->
### File: `.antigravity/skills/npm-security-check/scripts/check.sh`

```bash
#!/bin/bash
# NPM Package Security Check Script
# Usage: ./check.sh <package-name>

PACKAGE=$1

if [ -z "$PACKAGE" ]; then
    echo "Usage: ./check.sh <package-name>"
    exit 1
fi

echo "========================================"
echo "🔍 NPM Security Check: $PACKAGE"
echo "========================================"
echo ""

# 1. パッケージ基本情報
echo "📦 Package Info:"
npm view "$PACKAGE" name version description homepage repository.url --json 2>/dev/null || echo "⚠️ Package not found or error"
echo ""

# 2. メンテナー情報
echo "👤 Maintainers:"
npm view "$PACKAGE" maintainers --json 2>/dev/null
echo ""

# 3. 最終更新日
echo "📅 Last Modified:"
npm view "$PACKAGE" time.modified 2>/dev/null
echo ""

# 4. 週間ダウンロード数（npmjs API）
echo "📊 Weekly Downloads:"
curl -s "https://api.npmjs.org/downloads/point/last-week/$PACKAGE" | grep -o '"downloads":[0-9]*' || echo "Unable to fetch"
echo ""

# 5. 依存関係の数
echo "📚 Dependencies Count:"
npm view "$PACKAGE" dependencies --json 2>/dev/null | grep -c '"' || echo "0"
echo ""

# 6. postinstall スクリプトの確認
echo "⚠️ Install Scripts (check for suspicious activity):"
npm view "$PACKAGE" scripts.postinstall scripts.preinstall scripts.install --json 2>/dev/null || echo "No install scripts"
echo ""

# 7. 既知の脆弱性チェック
echo "🛡️ Known Vulnerabilities:"
npm audit --package-lock-only --json 2>/dev/null | head -50 || echo "Run 'npm audit' after install for full check"
echo ""

echo "========================================"
echo "✅ Check complete. Review the above before installing."
echo "========================================"
```
<!-- FILE_END: .antigravity/skills/npm-security-check/scripts/check.sh -->

---

<!-- FILE_START: .gitignore -->
### File: `.gitignore`

```gitignore
# =====================================================
# Node.js / npm / yarn
# =====================================================
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# Optional npm cache directory
.npm

# yarn v2+ (berry)
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/sdks
!.yarn/versions

# =====================================================
# ビルド成果物 (Build Output)
# =====================================================
dist/
build/
out/
.next/
.nuxt/
.output/
*.tsbuildinfo

# =====================================================
# 環境変数・シークレット (Environment & Secrets)
# 【重要】絶対にコミットしないこと！
# =====================================================
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
.env*.local
*.pem
secrets/
credentials/

# =====================================================
# IDE・エディタ設定 (IDE / Editor)
# =====================================================
# VSCode (ただしワークスペース推奨設定は許可する場合もある)
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
!.vscode/launch.json
!.vscode/extensions.json

# JetBrains (IntelliJ, WebStorm, etc.)
.idea/
*.iml
*.iws
*.ipr

# Vim / Neovim
*.swp
*.swo
*~
.netrwhist

# Emacs
*~
\#*\#
.dir-locals.el

# =====================================================
# OS固有ファイル (OS-Specific)
# =====================================================
# macOS
.DS_Store
.AppleDouble
.LSOverride
._*
.Spotlight-V100
.Trashes

# Windows
Thumbs.db
ehthumbs.db
Desktop.ini
$RECYCLE.BIN/
*.lnk

# Linux
*~
.fuse_hidden*
.directory
.Trash-*

# =====================================================
# テスト・カバレッジ (Testing & Coverage)
# =====================================================
coverage/
.nyc_output/
*.lcov
.coverage
htmlcov/
junit*.xml
test-results/

# =====================================================
# キャッシュ (Cache)
# =====================================================
.cache/
.parcel-cache/
.eslintcache
.stylelintcache
*.cache
.turbo/

# =====================================================
# ログ・デバッグ (Logs & Debug)
# =====================================================
logs/
*.log
lerna-debug.log*

# =====================================================
# パッケージ管理 (Package Managers)
# =====================================================
# shrinkwrap (use package-lock.json instead)
npm-shrinkwrap.json

# =====================================================
# Electron (デスクトップアプリ開発時)
# =====================================================
.electron/
*.dmg
*.app
*.exe
*.msi

# =====================================================
# Python (バックエンドにPythonを使う場合)
# =====================================================
__pycache__/
*.py[cod]
*$py.class
.Python
venv/
.venv/
ENV/
env/
*.egg-info/

# =====================================================
# その他 (Miscellaneous)
# =====================================================
*.local
.terraform/
*.tfstate*
.serverless/
```
<!-- FILE_END: .gitignore -->

---

## 💡 Gitignore 設定ガイド

### なぜ .gitignore が重要か

| リスク                 | 説明                                                                  |
| ---------------------- | --------------------------------------------------------------------- |
| 🔐 **セキュリティ**     | `.env` や秘密鍵がコミットされると、認証情報漏洩につながる             |
| 📦 **リポジトリ肥大化** | `node_modules/` は数百MBになることもあり、Gitの効率を著しく低下させる |
| 👥 **チーム開発の衝突** | IDE設定ファイルが競合し、不要なマージコンフリクトを引き起こす         |
| 🧹 **ノイズ削減**       | ビルド成果物やログはレビューの妨げになる                              |

### カテゴリ別の設定ポイント

#### 1. 必須で除外すべきもの（セキュリティ）
```gitignore
# これらは絶対にコミットしない
.env*
*.pem
secrets/
credentials/
```
> ⚠️ **注意**: 一度コミットした機密情報はGit履歴に残ります。誤ってコミットした場合は、履歴の書き換え（`git filter-branch` や `BFG Repo-Cleaner`）が必要になります。

#### 2. 依存関係とビルド成果物
```gitignore
node_modules/
dist/
build/
```
> 💡 これらはCI/CDで再生成可能なため、リポジトリに含める必要はありません。

#### 3. IDE設定（チームで議論して決定）
```gitignore
# 個人設定は除外、チーム共有設定は許可
.vscode/*
!.vscode/settings.json      # プロジェクト固有のフォーマット設定など
!.vscode/extensions.json    # 推奨拡張機能
```
> 💡 チーム開発では、共有すべき設定（linter設定、推奨拡張機能）と個人設定を区別しましょう。

### プロジェクトタイプ別の追加設定

| プロジェクトタイプ | 追加で除外すべきもの                      |
| ------------------ | ----------------------------------------- |
| **Next.js**        | `.next/`, `.vercel`                       |
| **Nuxt.js**        | `.nuxt/`, `.output/`                      |
| **Electron**       | `.electron/`, `*.dmg`, `*.exe`            |
| **Docker使用**     | `.docker/`, `docker-compose.override.yml` |
| **Terraform**      | `.terraform/`, `*.tfstate`                |
| **Python混在**     | `__pycache__/`, `venv/`, `.venv/`         |

### 便利なコマンド

```bash
# グローバルgitignore設定（個人のマシン全体に適用）
git config --global core.excludesfile ~/.gitignore_global

# 既にトラッキング中のファイルを除外したい場合
git rm --cached <file>           # ファイル単体
git rm -r --cached <directory>   # ディレクトリごと

# .gitignoreの動作確認
git check-ignore -v <file>       # 特定ファイルがどのルールで除外されているか確認
```

### 参考リソース
- [gitignore.io](https://www.toptal.com/developers/gitignore): プロジェクトタイプに応じた.gitignoreを自動生成
- [GitHub gitignore templates](https://github.com/github/gitignore): 言語・フレームワーク別のテンプレート集

---

## 3. 実行指示

以上のファイル構造を構築してください。ファイル作成が完了したら、`ls -R` コマンド相当の出力を行い、ディレクトリツリーを表示して結果を報告してください。