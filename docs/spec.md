# ロードマップ作成・進捗管理アプリ 仕様書

## 1. プロダクト概要

### 目的
個人・チームがロードマップを作成し、目標達成に向けた進捗をビジュアルに管理できるWebアプリケーション。

> **コンセプト基盤**: MB著『ロードマップ』（扶桑社）の思想を体現したプロダクト。  
> 「ロードマップとは、自分の**目的**と**努力の戦略**を明確にする人生の道しるべである」をプロダクト設計の軸とする。  
> ゴールなき努力はマラソンの「ゴールなし走」に等しい。本アプリは *目的ファースト* で設計されている。

### コアバリュー
- **目的を先に定める**: ロードマップ作成の起点は「なぜ作るか（目的）」。目的なき管理ツールにしない
- **作成が簡単**: 直感的なUIで素早くロードマップを構築できる
- **進捗が一目でわかる**: タイムライン・カード・ツリーなど複数の表示形式
- **振り返りができる**: 達成・未達成の記録を残し、次のロードマップに活かせる

---

## 2. ターゲットユーザー

書籍『ロードマップ』が想定する読者層と合致する。

| 優先度 | ユーザー像 | 典型的なゴール |
|--------|-----------|--------------|
| Primary | キャリア・人生の方向性を模索している社会人 | 転職 / 副業開始 / 起業 / ライフシフト |
| Primary | 個人の成長目標・スキルアップを管理したい個人 | 資格取得 / 語学 / 技術習得 |
| Secondary | プロダクト・プロジェクトのロードマップを可視化したいチームリード | OKR整理 / スプリント計画 |
| Secondary | 学習計画を立てたいエンジニア・学生 | 学習カリキュラム管理 |

---

## 3. 機能要件

### 3.1 ロードマップ管理

| 機能 | 説明 |
|------|------|
| ロードマップ作成 | タイトル・**目的（なぜ作るか）**・説明・期間・カバー画像を設定して新規作成 |
| 作成ウィザード | 「目的を書く → ライフパスを選ぶ → フェーズを設計する」の3ステップで迷わず作成できるガイド付きフロー |
| ロードマップ一覧 | 自分のロードマップをカード形式で一覧表示 |
| ロードマップ編集 | タイトル・目的・説明・期間を変更 |
| ロードマップ削除 | 論理削除（ゴミ箱に移動） |
| ロードマップ複製 | 既存のロードマップをテンプレートとして複製 |
| 公開/非公開設定 | URLシェアによる閲覧限定公開（`/r/[slug]` で読み取り専用共有） |
| テンプレートから作成 | 4つのライフパス別プリセットから即座に作成（詳細は 3.7 参照）**← Phase 2** |

### 3.2 フェーズ（Phase）管理

ロードマップを時間軸で区切る単位。

| 機能 | 説明 |
|------|------|
| フェーズ追加 | タイトル・開始日・終了日・色を設定 |
| フェーズ並び替え | ドラッグ&ドロップで順序変更 **← Phase 2** |
| フェーズ削除 | フェーズ内のアイテムごと削除（確認ダイアログあり） |

### 3.3 アイテム（Item）管理

フェーズ内に配置するマイルストーン・タスク・目標。

| 機能 | 説明 |
|------|------|
| アイテム追加 | タイトル・説明・期限・優先度・タイプを設定 |
| アイテムタイプ | `milestone` / `task` / `goal` の3種 |
| ステータス管理 | `not_started` / `in_progress` / `completed` / `skipped` |
| 進捗率入力 | 0〜100% のスライダーで入力 |
| サブアイテム | アイテムの下に子アイテムを追加（1階層のみ）**← Phase 2**（スキーマには `parent_id` を保持するが UI・ロジックは後回し） |
| メモ・振り返り | 完了時にコメントを残せる |

### 3.4 ビュー

| ビュー名 | 説明 |
|----------|------|
| タイムラインビュー | Ganttチャート風の横スクロール表示（デフォルト）。**Phase 1** は起終日に応じた固定バー表示。アイテム詳細は**モーダル**で開く。**Phase 2** でサイドパネル化（4ペイン完成）、ドラッグ対応を追加 |
| ボードビュー | フェーズをカラムとしたカンバン表示 **← Phase 2** |
| リストビュー | シンプルなリスト表示（印刷・エクスポート向け）**← Phase 3** |

> **4ペイン設計の根拠（Lecture 5）**: 人間の認知限界は3〜4区画。大局（全体地図）と局所（詳細）を常時同時表示することで、画面遷移なしに作業コンテキストを維持できる。**Phase 1 はモーダルで代替し、Phase 2 でサイドパネル化して完成させる**。

### 3.7 ライフパス別テンプレート **← Phase 2 実装**

書籍 Chapter 3「どう生きるか？」の4つの道をプリセットテンプレートとして提供。Phase 1 ではウィザードで `life_path` を選ぶだけにとどめ、テンプレート内容（フェーズひな型）は Phase 2 で実装する。

| テンプレート名 | 対象ユーザー | デフォルトフェーズ例 |
|--------------|------------|-------------------|
| 充実した会社員 | 現職を深めたい社会人 | 現状把握 → スキル強化 → 社内実績作り → 次のステージ |
| 本業 ＋ 副業 | 副業・複業を始めたい人 | 副業テーマ選定 → 準備 → 収益化 → スケール |
| 起業・独立 | 起業を検討している人 | アイデア検証 → MVP開発 → 初期顧客獲得 → 事業拡大 |
| ライフシフト | 働き方を根本から変えたい人 | 現状整理 → 移行計画 → 実験期間 → 新生活定着 |

テンプレートはフェーズ・代表的なアイテムのひな型をセットで含む。カスタマイズ自由。

### 3.5 進捗ダッシュボード

- ロードマップ全体の達成率（円グラフ）
- フェーズ別の進捗バー
- 直近の更新アクティビティログ
- 期限超過アイテムのアラート表示

### 3.6 認証・ユーザー管理

| 機能 | 説明 |
|------|------|
| ソーシャルログイン | **Google のみ（MVP）**。GitHub は Phase 2 で追加検討 |
| プロフィール設定 | 表示名・アバター画像 |

---

## 4. 非機能要件

| 項目 | 要件 |
|------|------|
| レスポンシブ | モバイル・タブレット・デスクトップ対応 |
| パフォーマンス | 初回表示 LCP 2.5秒以内 |
| アクセシビリティ | WCAG 2.1 AA 準拠（キーボード操作・スクリーンリーダー対応） |
| 多言語 | 日本語・英語（UI切り替え） |
| SSoT | 情報の正本はDBのみ。UIキャッシュ・ローカルステートで同じデータを二重管理しない（Lecture 6） |
| セキュリティ | APIキー・DB接続情報は `.env` で管理し、コードにハードコードしない（Lecture 7） |
| バイナリーデータ | 画像・ファイル等はGitリポジトリ外（Supabase Storage）に保存。Gitはテキスト管理に限定（Lecture 7） |

---

## 5. 技術スタック

| レイヤー | 採用技術 | 選定理由 |
|----------|----------|----------|
| フロントエンド | Next.js 15 (App Router) | SSR・SSG・ISR を柔軟に使い分け可能 |
| 言語 | TypeScript | 型安全性とIDEサポート |
| スタイリング | Tailwind CSS + shadcn/ui | 高速な開発・一貫したデザイン |
| 状態管理 | Zustand | シンプルなグローバルステート管理 |
| ドラッグ&ドロップ | dnd-kit | アクセシブルなDnDライブラリ |
| チャート | Recharts | React向け軽量チャートライブラリ |
| バックエンド | Supabase | PostgreSQL + Auth + Realtime をマネージド提供 |
| ORM | Supabase JS Client | RLS対応のクライアントSDK |
| ファイルストレージ | Supabase Storage | カバー画像等バイナリーデータをGit外で管理 |
| デプロイ | Vercel | Next.jsとの親和性・プレビューデプロイ・環境変数管理 |

---

## 6. データモデル

```sql
-- ユーザー (Supabase Auth の users テーブルを拡張)
profiles
  id          uuid PK (auth.users.id)
  display_name text
  avatar_url  text
  created_at  timestamptz

-- ロードマップ
roadmaps
  id          uuid PK
  user_id     uuid FK(profiles.id)
  title       text NOT NULL
  purpose     text NOT NULL  -- 「なぜこのロードマップを作るか」目的文（必須・ウィザードStep1で強制入力）
  life_path   text CHECK(life_path IN ('employee','side_job','entrepreneur','life_shift')) NULLABLE
  description text
  start_date  date
  end_date    date
  cover_color text          -- HEXカラー or グラデーション識別子
  is_public   boolean DEFAULT false
  public_slug text UNIQUE   -- 公開URL用スラッグ
  archived_at timestamptz   -- 論理削除
  created_at  timestamptz
  updated_at  timestamptz

-- フェーズ
phases
  id          uuid PK
  roadmap_id  uuid FK(roadmaps.id) ON DELETE CASCADE
  title       text NOT NULL
  start_date  date
  end_date    date
  color       text          -- HEXカラー
  position    integer       -- 並び順
  created_at  timestamptz

-- アイテム
items
  id          uuid PK
  phase_id    uuid FK(phases.id) ON DELETE CASCADE
  parent_id   uuid FK(items.id) NULLABLE  -- サブアイテム用（スキーマのみ保持。UIはPhase 2以降）
  title       text NOT NULL
  description text
  type        text CHECK(type IN ('milestone','task','goal'))
  status      text CHECK(status IN ('not_started','in_progress','completed','skipped'))
  priority    text CHECK(priority IN ('low','medium','high'))
  progress    integer DEFAULT 0 CHECK(progress BETWEEN 0 AND 100)
  due_date    date
  note        text          -- 振り返りメモ
  position    integer
  created_at  timestamptz
  updated_at  timestamptz
```

---

## 7. 画面設計（ページ一覧）

```
/                       ランディングページ（ゲストに機能紹介）
/login                  ログイン
/dashboard              マイロードマップ一覧
/roadmaps/new           新規作成フォーム
/roadmaps/[id]          ロードマップ詳細（タイムラインビュー）
/roadmaps/[id]/board    ボードビュー
/roadmaps/[id]/list     リストビュー
/roadmaps/[id]/settings ロードマップ設定
/r/[slug]               公開ロードマップ（読み取り専用）
/settings               ユーザー設定
```

---

## 8. UIコンポーネント設計

```
components/
  layout/
    Header.tsx
    Sidebar.tsx
    FourPaneLayout.tsx       -- 大局（フェーズ一覧）＋タイムライン＋局所（詳細パネル）の同時表示
  roadmap/
    RoadmapCard.tsx         -- ダッシュボードのカードUI
    RoadmapTimeline.tsx     -- タイムラインビュー本体
    RoadmapBoard.tsx        -- ボードビュー本体
    RoadmapList.tsx         -- リストビュー本体
    ProgressSummary.tsx     -- 達成率サマリー
  phase/
    PhaseColumn.tsx         -- ボードビューのカラム
    PhaseTimelineBar.tsx    -- タイムライン上のフェーズバー
    PhaseForm.tsx           -- 作成・編集フォーム
  item/
    ItemCard.tsx            -- アイテムカード
    ItemForm.tsx            -- 作成・編集フォーム
    StatusBadge.tsx         -- ステータスバッジ
    ProgressSlider.tsx      -- 進捗スライダー
  ui/                       -- shadcn/ui コンポーネント
```

---

## 9. 開発フェーズ計画

### 事前準備（Lecture 6: 10ステップフロー 準拠）
- [x] `/grill-me` で仕様の抜けを洗い出し、本 spec.md に反映 ✅
- [ ] PoC：使い捨てフォルダで主要機能（タイムライン描画・CRUD）の動作確認
- [ ] `CLAUDE.md` 設定：デザインシステム・コーディングルール・AIへの指示を明文化（Lecture 5）
- [ ] 模範解答UIを1画面手作りし Surge で静的公開・確認（Lecture 6）

### Phase 1 — MVP（2〜3週間）

**デモシナリオ**: ウィザードでロードマップ作成 → タイムライン表示 → アイテムのステータス更新 → 公開URLを共有

- [ ] プロジェクトセットアップ（Next.js + Supabase + Tailwind + shadcn/ui）
- [ ] 認証フロー（Google ログインのみ）
- [ ] 作成ウィザード（purpose 必須入力 → life_path 選択 → フェーズ設計）
- [ ] ロードマップ CRUD
- [ ] フェーズ・アイテム CRUD
- [ ] タイムラインビュー（起終日に応じた固定バー表示。アイテム詳細はモーダル）
- [ ] ステータス更新・進捗率入力
- [ ] 公開URLシェア機能（`/r/[slug]` 読み取り専用）

### Phase 2 — コア体験（1〜2週間）
- [ ] タイムライン：サイドパネル化（4ペイン完成）＋ドラッグ&ドロップ
- [ ] ボードビュー
- [ ] ライフパス別テンプレート（3.7 の4種）
- [ ] サブアイテム UI・ロジック
- [ ] 進捗ダッシュボード（達成率グラフ）
- [ ] GitHub ログイン追加（要検討）

### Phase 3 — 仕上げ（1週間）
- [ ] リストビュー + エクスポート（PDF/PNG）
- [ ] モバイル最適化
- [ ] パフォーマンスチューニング
- [ ] サブエージェントによる自動コードレビューの導入（Lecture 6・7）

---

## 10. 未解決事項（要検討）

| # | 項目 | 選択肢・方針 |
|---|------|------------|
| 1 | チームコラボ機能 | MVP後に検討。招待制でロードマップ共同編集 |
| 2 | テンプレートギャラリー | **Phase 2** で4ライフパス別プリセットを実装。コミュニティ共有は Phase 3 以降 |
| 7 | GitHub ログイン | Google のみで MVP は十分と判断。GitHub 追加は Phase 2 で要否を再検討 |
| 3 | 通知機能 | 期限アラートをメール or ブラウザ通知で送る |
| 4 | AIアシスト（目的→ロードマップ自動生成） | 書籍のフレームワークに沿ってAIが設計を支援。「目的文を入力 → ライフパスを選択 → AIがフェーズ・アイテムのたたき台を生成」するウィザード拡張として実装。**AI＝創造的判断（たたき台生成）、プログラム＝確実性が必須の処理（保存・表示）** という境界を守る（Lecture 6）。Phase 3以降で検討 |
| 5 | 1日1時間戦略トラッカー | 書籍が推奨する「毎日の集中時間（1時間）」を記録するハビットトラッカー的機能。アイテムへの日次ログ記録として実装可能か検討 |
| 6 | AIハーネス設計 | Lecture 7 のハーネス5軸（データ整理・探索設計・記憶設計・ルール明文化・外部レビュー強制）を開発プロセスに組み込む。特にフック（自動起動）によるサブエージェントの品質チェックを検討 |
