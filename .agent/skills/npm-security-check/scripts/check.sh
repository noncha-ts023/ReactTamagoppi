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
