# 指示: 以下の構造化データに基づいてタスクを実行してください。

<TaskDefinition>
  <Summary>
    PlayingScene.tsx のキャラクター画像パスを修正し、全16体のキャラクターが正しく表示されるようにする。
  </Summary>

  <Context>
    現在、`PlayingScene.tsx` では5体のキャラクター（pippi, ruri, momo, lemon, onyx）の画像のみがインポートされています。
    しかし、`CharacterData.ts` には16体のキャラクターが定義されており、`src/assets/sprites/` フォルダにも16体分の画像ファイルが存在します。
    その結果、孵化時に選ばれたキャラクターの画像が表示されない問題が発生しています。

    **現状の問題点:**
    1. `PlayingScene.tsx` の `CHAR_IMAGES` マッピングに11体分のキャラクター画像が不足している
    2. 不足しているキャラクター: ichigo, mikan, sumire, sakura, shiro, cocoa, sora, mint, goma, ramune, kabocha
  </Context>

  <Requirements>
    1. 不足している11体のキャラクター画像のimport文を追加する
    2. `CHAR_IMAGES` マッピングオブジェクトに11体分のエントリーを追加する
    3. 画像ファイルが実際に存在することを確認する
  </Requirements>

  <References>
    - Master Spec: docs/specs/master_spec.md
    - Domain: docs/domain/
    - Architecture: docs/architecture.md
    - 関連ファイル:
      - `src/components/Scenes/PlayingScene.tsx` - 修正対象
      - `src/data/CharacterData.ts` - キャラクター定義（16体）
      - `src/assets/sprites/` - 画像ファイル配置場所
  </References>

  <AcceptanceCriteria>
    - [x] 正常系: 全16体のキャラクターの画像が正しく表示される
    - [x] 正常系: 画像パスがすべて正しくインポートされている
    - [ ] 異常系: 存在しない画像を参照した場合のフォールバック処理（将来対応可）
    - [ ] commit-rules.md に従い静的解析をパスすること
    - [ ] master_spec.md に機能仕様がマージされていること
  </AcceptanceCriteria>
</TaskDefinition>

## 調査結果

### 現在のインポート状況（PlayingScene.tsx）
```typescript
import pippiImg from '../../assets/sprites/pippi.png';
import ruriImg from '../../assets/sprites/ruri.png';
import momoImg from '../../assets/sprites/momo.png';
import lemonImg from '../../assets/sprites/lemon.png';
import onyxImg from '../../assets/sprites/onyx.png';
```

### 不足しているインポート（11体分）
```typescript
import ichigoImg from '../../assets/sprites/ichigo.png';
import mikanImg from '../../assets/sprites/mikan.png';
import sumireImg from '../../assets/sprites/sumire.png';
import sakuraImg from '../../assets/sprites/sakura.png';
import shiroImg from '../../assets/sprites/shiro.png';
import cocoaImg from '../../assets/sprites/cocoa.png';
import soraImg from '../../assets/sprites/sora.png';
import mintImg from '../../assets/sprites/mint.png';
import gomaImg from '../../assets/sprites/goma.png';
import ramuneImg from '../../assets/sprites/ramune.png';
import kabochaImg from '../../assets/sprites/kabocha.png';
```

### 存在する画像ファイル（src/assets/sprites/）
- cocoa.png ✅
- goma.png ✅
- ichigo.png ✅
- kabocha.png ✅
- lemon.png ✅
- mikan.png ✅
- mint.png ✅
- momo.png ✅
- onyx.png ✅
- pippi.png ✅
- ramune.png ✅
- ruri.png ✅
- sakura.png ✅
- shiro.png ✅
- sora.png ✅
- sumire.png ✅

## 次のステップ
1. ユーザーのレビュー・承認を得る
2. `PlayingScene.tsx` を修正してすべての画像のimportを追加する
3. 動作確認を行う
