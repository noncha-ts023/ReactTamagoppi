# Implementation Plan: キャラクターバリエーションの追加

## 目的
ユーザー体験を向上させるため、育成可能なキャラクターを既存の5種類から15種類（+10種類）に増やす。
色や種類のバリエーションを増やし、それぞれに異なる性格と育成難易度（Traits）を設定する。

## 実装内容

### 1. 仕様書 (`docs/specs/master_spec.md`) の更新
「2.2 キャラクターシステム」セクションに新キャラクター10種を追加する。

#### 新キャラクター案
| ID        | 名前               | 色/種類           | 性格         | 特徴 (Traits)                                        |
| :-------- | :----------------- | :---------------- | :----------- | :--------------------------------------------------- |
| `ichigo`  | イチゴ (Ichigo)    | 赤 (Red)          | 情熱的       | お腹が減りやすい (Hunger x1.5)                       |
| `mikan`   | ミカン (Mikan)     | オレンジ (Orange) | 陽気         | ごきげんが減りにくい (Happy x0.8)                    |
| `ichigo`  | イチゴ (Ichigo)    | 赤 (Red)          | 情熱的       | お腹が減りやすい (Hunger x1.5)                       |
| `mikan`   | ミカン (Mikan)     | オレンジ (Orange) | 陽気         | ごきげんが減りにくい (Happy x0.8)                    |
| `sumire`  | スミレ (Sumire)    | 紫 (Violet)       | ミステリアス | 全体の減りが少し遅い (All x0.9)                      |
| `sakura`  | サクラ (Sakura)    | 薄桜 (Pale Pink)  | 甘えん坊     | ごきげんの減りが早い (Happy x1.3)                    |
| `shiro`   | シロ (Shiro)       | 白文鳥 (White)    | 繊細         | すぐ汚れる (Clean x1.5)                              |
| `cocoa`   | ココア (Cocoa)     | 茶 (Brown)        | おっとり     | お腹が減りにくい (Hunger x0.8)                       |
| `sora`    | ソラ (Sora)        | 水色 (Sky Blue)   | 自由人       | ムラがある (Hunger x1.2, Happy x0.8)                 |
| `mint`    | ミント (Mint)      | ミント緑 (Mint)   | 爽やか       | 平均的で育てやすい (All x1.0)                        |
| `goma`    | ゴマ (Goma)        | 桜文鳥 (Grey)     | 頑固         | 頑丈だが懐きにくい (HP decay slow, Happy decay fast) |
| `ramune`  | ラムネ (Ramune)    | ソーダ青 (Cyan)   | わんぱく     | 遊びたがり (Happy x1.4)                              |
| `kabocha` | カボチャ (Kabocha) | 深い橙 (Pumpkin)  | 食いしん坊   | お腹が減りやすい (Hunger x1.4)                       |

### 2. データ定義 (`src/data/CharacterData.ts`) の更新
`CHARACTER_DATA` オブジェクトに上記10種のエントリを追加する。
`spawnRate` (出現率) を再調整し、合計が100%になるようにする。

#### 出現率の再配分 (案)
*   **Common (50%)**: Pippi, Lemon, Ichigo, Mikan, Sora, Mint (各5-8%)
*   **Uncommon (35%)**: Ruri, Momo, Cocoa, Ramune, Sakura, Shiro, Kabocha (各4-6%)
*   **Rare (15%)**: Onyx, Sumire, Goma (各5%)

### 3. アセット生成 (Assets)

#### 手順
1.  **画像生成**: 各キャラクターのドット絵を生成する。
    *   **Prompt Template**: `pixel art of a cute simple round bird character, {color}, {appearance}, white background, game sprite style, minimal `
2.  **背景透過**: 既存スキル `remove-checkerboard-background` を使用する。
    *   `python .agent/skills/remove-checkerboard-background/scripts/remove_background.py <image_path>`
    *   ※ 必要に応じて `pip install opencv-python numpy Pillow` を実行。
3.  **保存**: `src/assets/sprites/` に `{id}.png` として保存。


## User Review Required
*   キャラクターのネーミングと設定（色、性格）に問題がないか。
*   出現率のバランス。

## Verification Plan
*   `src/data/CharacterData.ts` のコンパイルエラーがないことを確認。
*   (Optional) ゲームを起動し、新キャラクターが誕生することを確認（`Debug`機能などで強制Spawnさせる等）。
