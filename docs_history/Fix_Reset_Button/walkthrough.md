# リセットボタン修正 - Walkthrough

## 実施した変更

### 問題
「最初からやり直す」ボタンをクリックしても、ページをリロードすると古いデータが復元されてしまう。

### 原因
`usePersistence.ts` で `scene === 'title'` の時に localStorage への保存をスキップしていたが、**削除はしていなかった**ため、古いデータが残っていた。

### 解決策
[usePersistence.ts](file:///Users/tasuzuki/Desktop/Develop/InDevelopment/ReactTamagoppi/src/hooks/usePersistence.ts) を修正し、`scene === 'title'` の時に `localStorage.removeItem()` を呼び出すようにした。

render_diffs(file:///Users/tasuzuki/Desktop/Develop/InDevelopment/ReactTamagoppi/src/hooks/usePersistence.ts)

## 検証結果

### ビルド
```
✓ built in 429ms
```

### ブラウザテスト

````carousel
![ミカンで遊んでいる状態](/Users/tasuzuki/.gemini/antigravity/brain/9f3f1f41-4b37-4de2-bf57-bf86d8ad1f4e/.system_generated/click_feedback/click_feedback_1769661084420.png)
<!-- slide -->
1. キャラクター（ミカン）でプレイ中の状態
2. 「最初からやり直す」ボタンをクリック
3. タイトル画面に戻った
4. ページをリロード → **タイトル画面のまま**（以前は古いデータが復元されていた）
````

リセット後にページをリロードしても、古いデータが復元されなくなった。

![動作確認の録画](/Users/tasuzuki/.gemini/antigravity/brain/9f3f1f41-4b37-4de2-bf57-bf86d8ad1f4e/verify_reset_1769660958883.webp)
