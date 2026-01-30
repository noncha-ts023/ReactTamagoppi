# Implementation Plan: .gitignore の整理

## 目的
プロジェクトの現状（アセット生成、Pythonスクリプトの導入）に合わせて `.gitignore` を更新し、不要なファイルがリポジトリに含まれないようにする。

## 現状分析
現在の `.gitignore` は Node.js, Next.js, Python, OS設定などを網羅しており、基本的には良好な状態である。
しかし、先ほどの作業で作成したバックアップフォルダなどが考慮されていない。

## 変更内容

### 追加する除外設定
以下を「その他」または適切なセクションに追加する。

```gitignore
# =====================================================
# アセット生成・一時ファイル (Asset Generation & Temp)
# =====================================================
# 画像生成時のバックアップ
src/assets/sprites/backup/
**/backup/

# その他一時ファイル
*.tmp
*.temp
```

## User Review Required
*   `src/assets/sprites/backup/` を除外しても良いか（バックアップをコミットしない方針で進める）。

## Verification Plan
*   `git status` を実行し、`src/assets/sprites/backup/` 下のファイルが表示されないことを確認する。
