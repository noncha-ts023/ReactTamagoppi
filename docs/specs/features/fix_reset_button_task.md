# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    「最初からやり直す」ボタンを修正し、ゲームが正しくリセットされるようにする。
  </Summary>

  <Context>
    現在、PlayingScene.tsx の「最初からやり直す」ボタンをクリックすると `dispatch({ type: 'RESET' })` が実行されますが、ゲーム状態が正しくリセットされません。

    **問題の原因:**
    1. `gameReducer.ts` の `RESET` case は state を `INITIAL_GAME_STATE` にリセットする
    2. しかし、`usePersistence.ts` が localStorage にデータを保存し続けるため、リセット後も古いデータが localStorage に残る
    3. ページをリロードすると、usePersistence が localStorage から古いデータを読み込んで復元してしまう
    4. さらに、RESETでstateが変わっても、保存条件 `state.scene !== 'title'` が false になるため、リセット後の初期状態が保存されない

    **現状の流れ:**
    ```
    1. ユーザーが「最初からやり直す」をクリック
    2. dispatch({ type: 'RESET' }) 実行
    3. state が INITIAL_GAME_STATE (scene: 'title') にリセット
    4. usePersistence.ts: scene === 'title' なので localStorage に保存されない
    5. localStorage には古いデータ（playing状態）が残ったまま
    6. ページリロード時に古いデータが復元される → リセットが無効になる
    ```
  </Context>

  <Requirements>
    1. RESET 時に localStorage のデータを削除する
    2. 方法は以下のいずれか:
       - Option A: gameReducer で localStorage.removeItem を直接呼ぶ（副作用が発生するため非推奨）
       - Option B: 新しいアクション 'CLEAR_STORAGE' を追加し、usePersistence で処理する
       - Option C: usePersistence で scene === 'title' の時に localStorage を削除する（最もシンプル）
  </Requirements>

  <References>
    - Master Spec: docs/specs/master_spec.md
    - Domain: docs/domain/
    - Architecture: docs/architecture.md
    - 関連ファイル:
      - `src/components/Scenes/PlayingScene.tsx` - リセットボタンの呼び出し元
      - `src/context/gameReducer.ts` - RESET アクションの処理
      - `src/hooks/usePersistence.ts` - localStorage 永続化処理
  </References>

  <AcceptanceCriteria>
    - [ ] 正常系: 「最初からやり直す」ボタンをクリック後、タイトル画面に戻る
    - [ ] 正常系: ページをリロードしてもタイトル画面のまま（古いデータが復元されない）
    - [ ] 正常系: コインが初期値（100）にリセットされる
    - [ ] 異常系: リセット中にエラーが発生しない
    - [ ] commit-rules.md に従い静的解析をパスすること
    - [ ] master_spec.md に機能仕様がマージされていること（必要に応じて）
  </AcceptanceCriteria>
</TaskDefinition>

## 調査結果

### 現在のコードの問題点

#### 1. gameReducer.ts (RESET case)
```typescript
case 'RESET':
    return {
        ...INITIAL_GAME_STATE,
        coins: 100 // Reset coins to default
    };
```
→ state は初期化されるが、localStorage は操作されない

#### 2. usePersistence.ts (保存ロジック)
```typescript
useEffect(() => {
    if (isLoaded && state.scene !== 'title') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
}, [state, isLoaded]);
```
→ `scene === 'title'` の時は保存しないが、**削除もしない**

### 推奨解決策: Option C

`usePersistence.ts` の保存ロジックを修正して、`scene === 'title'` の時に localStorage を削除する。

```typescript
useEffect(() => {
    if (isLoaded) {
        if (state.scene === 'title') {
            // リセット時にlocalStorageをクリア
            localStorage.removeItem(STORAGE_KEY);
        } else {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        }
    }
}, [state, isLoaded]);
```

## 次のステップ
1. ユーザーのレビュー・承認を得る
2. `usePersistence.ts` を修正する
3. 動作確認を行う
