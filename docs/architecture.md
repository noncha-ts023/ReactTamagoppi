# Architecture Guide

## 基本思想
* **Clean Architecture / Layered Architecture** を採用する。
* 依存の方向は `Presentation -> Application -> Domain <- Infrastructure` とする。

## レイヤー定義と責務
1.  **Presentation**: UI、APIエンドポイント。ロジックを持たず、Application層へ委譲する。
2.  **Application**: ユースケース。ドメインオブジェクトを協調させて目的を達成する。
3.  **Domain**: ビジネスロジック、エンティティ。フレームワークに依存しない純粋なコード。
4.  **Infrastructure**: DBアクセス、外部API通信。Domain層のInterfaceを実装する。

## 実装判断基準 (Decision Flow)

### Q: ロジックをどこに書くべきか？
* そのロジックは「画面の表示」に関わる？ -> **Presentation**
* そのロジックは「ビジネスのルール」？ -> **Domain**
* そのロジックは「手順の制御」？ -> **Application**

### Q: Entity vs Value Object?
1.  識別子（ID）が必要か？ -> YES: **Entity**
2.  属性が変わっても同一とみなすか？ -> YES: **Entity**
3.  値を交換可能として扱うか？ -> YES: **Value Object**
