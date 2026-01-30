# 画像パス修正 - 実装計画

## 問題の概要
`PlayingScene.tsx`で5体分のキャラクター画像のみがインポートされており、残り11体のキャラクターが孵化した際に画像が表示されない。

## 修正内容

### [MODIFY] [PlayingScene.tsx](file:///Users/tasuzuki/Desktop/Develop/InDevelopment/ReactTamagoppi/src/components/Scenes/PlayingScene.tsx)

#### 追加したインポート（11体分）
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

#### 追加したマッピング
```typescript
const CHAR_IMAGES: Record<string, string> = {
    // 既存の5体
    pippi: pippiImg,
    ruri: ruriImg,
    momo: momoImg,
    lemon: lemonImg,
    onyx: onyxImg,
    // 今回追加した11体
    ichigo: ichigoImg,
    mikan: mikanImg,
    sumire: sumireImg,
    sakura: sakuraImg,
    shiro: shiroImg,
    cocoa: cocoaImg,
    sora: soraImg,
    mint: mintImg,
    goma: gomaImg,
    ramune: ramuneImg,
    kabocha: kabochaImg,
};
```

## 検証結果
- ✅ `npm run build` 成功
- ✅ ブラウザ動作確認 - イチゴ（11体のうちの1つ）の画像が正常に表示
