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
