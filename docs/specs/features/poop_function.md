# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    キャラクターの排泄機能（うんち）と掃除機能を実装する。
  </Summary>

  <Context>
    現在は「せいけつ」パラメータが数値として減少するだけですが、視覚的に汚れ（うんち）を表示し、プレイヤーに掃除を促すことでお世話の実感を高めます。
  </Context>

  <Requirements>
    1. **うんちの発生**:
       - 一定時間経過、または食事後に確率で発生。
       - 画面上のランダムな位置（キャラクターの周囲など）に表示。
       - 最大数制限（例: 5個まで）。
    2. **ペナルティ**:
       - うんちが画面にある間、`cleanliness`（せいけつ）の自動減少速度が加速する。
       - `cleanliness` が0になると `happiness`（きげん）や `hp`（げんき）が減少（既存仕様だが、うんちによる加速を加味）。
    3. **掃除アクション**:
       - 「掃除する」コマンド実行で、画面上のうんちを全て除去。
       - `cleanliness` が最大まで回復。
    4. **UI**:
       - うんちのドット絵アイコンを表示。
  </Requirements>

  <References>
    - [Master Spec](docs/specs/master_spec.md)
    - [Game Logic](src/utils/gameLogic.ts)
  </References>

  <AcceptanceCriteria>
    - [ ] GameStateにうんちの数（または座標）を管理するフィールド追加
    - [ ] 時間経過(Tick)でうんちが増えるロジック実装
    - [ ] UI上にうんち画像が表示される
    - [ ] 「掃除する」ボタンでうんちが消える
    - [ ] うんちがある時のステータス減少ペナルティ実装
  </AcceptanceCriteria>
</TaskDefinition>

## 実装案 (Proposed Design)

### 1. データ構造
`GameState` に `poops` 配列を追加して、個々のうんちの発生時刻や位置を管理します（位置はレンダリング時にランダムでも良いが、固定したいなら座標を持つ）。

```typescript
interface Poop {
    id: string; // UUID or timestamp
    x: number;  // 0-100% position X
    y: number;  // 0-100% position Y
    createdAt: number;
}

interface GameState {
    // ...
    poops: Poop[];
}
```

### 2. ロジック変更 (`gameLogic.ts`)

#### 発生ロジック (`calculateTick`)
- 既存の `cleanliness` 減少に加え、一定確率で `poops` に新しい要素を追加。
- または、`hunger` が回復した（エサを食べた）直後に高確率で発生などのトリガー。
- 今回はシンプルに **「Tick毎に低確率（例: 1/10）で発生」** とする。

#### ペナルティロジック
- `poops` の数に応じて `cleanliness` の減少量を増やす。
  - `cleanlinessDecay = baseDecay * (1 + poops.length * 0.5)`

### 3. アクション変更 (`calculateAction`)
- `clean` アクション:
  - `poops` 配列を空にする。
  - `cleanliness` を 100 に回復。

### 4. アセット
- うんちのドット絵 (`poop.png`) が必要。
  - 画像生成AIで作成する。
