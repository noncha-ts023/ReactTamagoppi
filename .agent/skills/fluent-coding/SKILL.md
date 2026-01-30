---
name: fluent-coding
description: 読みやすく保守しやすい「文学的なコード」を書くためのコーディングスタイルガイド。命名規則、Fluent Interface、ガード節などを実践する。
---

# Fluent Coding スキル

## 説明
このスキルは、コードを「機械への命令」から「人間への物語」へと昇華させるためのガイドラインです。
可読性の高いコードは、バグの発見率を向上させ、保守コストを削減し、チームの心理的安全性を高めます。

## 使用タイミング
- 新しいコードを書く時
- コードレビューを行う時
- 既存コードをリファクタリングする時

---

## 核心原則

> 「どんな馬鹿でもコンピュータが理解できるコードは書ける。優れたプログラマーは、人間が理解できるコードを書く」— マーティン・ファウラー

---

## 1. 命名規則（Naming Conventions）

### 1.1 品詞の使い分け

| 要素                | 品詞     | 良い例                                | 悪い例                    |
| :------------------ | :------- | :------------------------------------ | :------------------------ |
| **クラス / 型**     | 名詞     | `Customer`, `OrderProcessor`          | `ProcessData`, `Utility`  |
| **メソッド / 関数** | 動詞     | `calculateTotal()`, `sendMessage()`   | `data()`, `calculation()` |
| **ブール値**        | 問いかけ | `isValid`, `hasPermission`, `canEdit` | `flag`, `check`, `status` |

### 1.2 ブール値のプレフィックス

| プレフィックス | 意味         | 使用例                             |
| :------------- | :----------- | :--------------------------------- |
| `is`           | 状態、性質   | `isVisible`, `isAdmin`, `isEmpty`  |
| `has`          | 所有、含有   | `hasPermission`, `hasErrors`       |
| `can`          | 能力、可能性 | `canEdit`, `canRetry`              |
| `should`       | 推奨、期待   | `shouldRefresh`, `shouldShowAlert` |

### 1.3 暗号を避ける

| ❌ 暗号的   | ✅ 説明的           | さらに良い例            |
| :--------- | :----------------- | :---------------------- |
| `var d;`   | `var days;`        | `daysSinceModification` |
| `p.getN()` | `person.getName()` | `person.getFullName()`  |
| `handle()` | `process()`        | `processOrderPayment()` |

---

## 2. Fluent Interface（流暢なインターフェース）

メソッドチェーンで自然言語のようにコードを読ませる設計パターン。

### Before（吃音的な記述）
```java
Order order = new Order();
order.setCustomer(customer);
order.addItem(item1);
order.setShippingAddress(address);
order.place();
```

### After（流麗な記述）
```java
Order.create()
   .forCustomer(customer)
   .withItem(item1)
   .shipTo(address)
   .place();
```

### 実装の鍵: `return this`
```python
class Builder:
    def with_option(self, value):
        self.option = value
        return self  # 自身を返してチェーンを継続
```

---

## 3. ガード節（Guard Clauses）

例外ケースを早期にリターンし、ネストを浅く保つ。

### Before（深いネスト）
```typescript
function process(user) {
  if (user != null) {
    if (user.isActive) {
      if (user.hasPermission) {
        // メインロジック
      }
    }
  }
}
```

### After（フラットな構造）
```typescript
function process(user) {
  if (user == null) return;
  if (!user.isActive) return;
  if (!user.hasPermission) return;

  // メインロジック（ハッピーパス）
}
```

---

## 4. 脱コメントの技術

コード自体に意図を語らせ、コメントへの依存を減らす。

### Before（コメント依存）
```java
// ユーザーが管理者権限を持っていてアクティブな場合
if (user.getRole() == 1 && user.getStatus() == 2) {
```

### After（自己文書化）
```java
if (user.canAccessAdminPanel()) {
```

---

## 5. チェックリスト

コードを書き終えたら、以下を確認する。

- [ ] **変数名**: 1文字変数（`i`, `j`以外）は使っていないか？
- [ ] **メソッド名**: 動詞で始まっているか？
- [ ] **ブール値**: `is`, `has`, `can` などで始まっているか？
- [ ] **ネスト**: 3段以上のネストはガード節で解消できないか？
- [ ] **コメント**: 「何をしているか」のコメントは、コード自体で表現できないか？
- [ ] **マジックナンバー**: 定数やEnumに置き換えられるか？

---

## 参考資料
- 詳細なガイドは `templates/codestyle.md` を参照
- Robert C. Martin, "Clean Code"
- Martin Fowler, "Refactoring"
