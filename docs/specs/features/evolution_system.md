# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    キャラクターの進化システムを実装する。
  </Summary>

  <Context>
    現在は「卵 → ランダムなキャラクター」という単純な流れですが、ゲーム性を高めるために「卵 → 幼年期 → 成熟期」のような成長プロセスを導入します。
    育成状況（お世話の頻度やパラメータ）に応じて進化先が分岐するようにします。
  </Context>

  <Requirements>
    1. **成長段階の定義**:
       - 卵 (Egg)
       - 幼年期 (Baby): 全員共通または数種類
       - 成熟期 (Adult): 既存の16キャラクターを含む
    2. **進化ロジック**:
       - 一定時間（例: 3分）経過で進化
       - 進化時のパラメータ（きげん、おなか、体重など）によって進化先が分岐
    3. **UI/UX**:
       - 進化時の演出（ファンファーレ、光るなど）
       - 進化によるステータス変化（最大HP上昇など）
  </Requirements>

  <References>
    - [Master Spec](docs/specs/master_spec.md)
    - [Character Data](src/data/CharacterData.ts)
  </References>

  <AcceptanceCriteria>
    - [ ] データ構造: Character型に `evolutionStage` や `evolvesTo` などのフィールドが追加されている
    - [ ] ロジック: 時間経過で進化イベントがトリガーされる
    - [ ] ロジック: パラメータ条件に基づいて正しいキャラクターに進化する
    - [ ] UI: 進化演出が表示される
    - [ ] マスタ: master_spec.md に仕様が反映されている
  </AcceptanceCriteria>
</TaskDefinition>

## 実装案 (Proposed Design)

### 1. データ構造の変更

`Character` インターフェースを拡張し、進化ツリーを表現できるようにします。

```typescript
type EvolutionStage = 'baby' | 'child' | 'adult';

interface EvolutionCondition {
  targetId: string;
  minHappiness?: number;
  minHunger?: number; // 満腹度が高い方がいい、など
  minCleanliness?: number;
  // 将来的には「世話ミス回数」なども
}

interface Character {
  // ...既存フィールド
  stage: EvolutionStage;
  nextEvolutionLevel?: number; // 進化に必要な「年齢」（分単位など）
  evolutions?: EvolutionCondition[]; // 進化先の候補リスト
}
```

### 2. 進化の流れ（例）

*   **Step 1: 孵化**
    *   常に「Baby (例: ひよこ)」が誕生。
*   **Step 2: Baby期**
    *   3分間育成。
    *   3分経過時、進化判定ロジック実行。
    *   きげん >= 80 なら「Good Child」、それ以外なら「Normal Child」へ進化。
*   **Step 3: Child期**
    *   10分間育成。
    *   条件に応じて最終的な Adult キャラクター（既存の16種）へ分岐進化。

### 3. 具体的なキャラクター割り当て案

便宜上、既存の16体を Adult とし、その前段階として Baby, Child を数体新規作成（アセットは既存の色違いや縮小版、あるいはシンプルなドット絵で仮置きし、後で画像を差し替える想定）します。
※まずはロジック確認のため、既存画像を再利用して実装します。

今の16体をいくつかのグループに分けます。
- **森グループ**: Ichigo, Mikan, Ruri... (自然系)
- **街グループ**: Pippi, Momo... (ポップ系)
- **夜グループ**: Onyx, Goma... (ダーク系)

### 4. 実装ステップ
1.  `types.ts` と `CharacterData.ts` の更新（進化情報の追加）
2.  `gameLogic.ts` に `checkEvolution(state)` 関数を追加
3.  `gameReducer.ts` に `EVOLVE` アクションを追加
4.  `PlayingScene.tsx` に進化演出コンポーネントを追加
5.  進化ロジックの統合（Tickごとにチェック）

---
**確認事項:**
既存の16体はすべて「Adult（最終形態）」として扱ってよいでしょうか？
また、Baby/Child用の画像がない場合、一時的に既存画像の縮小表示などで代用してもよいでしょうか？
