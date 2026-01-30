# Walkthrough: Gitignore Organization & Setup Guide

`.gitignore` の整理と、新規参画者向けのセットアップ手順書 (`SETUP.md`) の作成を行いました。

## 変更内容

### 1. `.gitignore` の更新
以下のエントリを追加し、アセット生成時のバックアップファイル等がリポジトリに含まれないようにしました。

```gitignore
src/assets/sprites/backup/
**/backup/
*.tmp
*.temp
```

### 2. `SETUP.md` の作成
ルートディレクトリに配置しました。以下の内容を網羅しています。

*   前提条件 (Node.js, npm, Git)
*   セットアップ手順:
    1.  `git clone`
    2.  `npm install`
    3.  `npm run dev`
*   主要コマンド (`test`, `lint`, `build`)
*   プロジェクト構成の概要

これにより、開発者はこのドキュメントを読むだけで環境構築から実行まで迷わずに行えるようになりました。
