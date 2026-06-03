# ER図：コスメ購入おすすめアプリ

後から変更あり。以下は仮
## 1. このドキュメントの目的

コスメ購入おすすめアプリで使うデータ同士の関係を整理する。

最初は本格的なデータベースは使わず、LocalStorageに保存する。
そのため、このER図はデータベース設計というより、データの関係を理解するための図として使う。

---

## 2. 現時点で扱うデータ

- 持っているコスメ
- 欲しいコスメ
- お金設定
- 支出

---

## 3. 後から追加したいデータ

- 入金予定

---

## 4. ER図

```mermaid
erDiagram
    OWNED_COSMETIC {
        string id
        string name
        int price
        string color
        string brand
        date date
        int likeLv
        string group
    }

    WANTED_COSMETIC {
        string id
        string name
        string group
        string brand
        int price
        int wantLv
        int needLv
        string memo
    }

    MONEY_SETTING {
        int balance
        int maxUseRate
    }

    EXPENSE {
        string id
        string name
        int amount
        date date
        string memo
    }

    FUTURE_INCOME {
        string id
        int amount
        date scheduledDate
        string memo
        boolean isAdded
    }

    MONEY_SETTING ||--o{ EXPENSE : "支出を管理する"
    MONEY_SETTING ||--o{ FUTURE_INCOME : "入金予定を管理する"
    WANTED_COSMETIC }o--|| OWNED_COSMETIC : "購入後に移動する予定"
```