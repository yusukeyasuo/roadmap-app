# CLAUDE.md — ロードマップアプリ 開発ガイド

AI に渡す前提情報・ルール・デザインシステムを一元管理する SSoT ファイル。
変更は必ずここに反映し、コードに直接コメントで残さない。

---

## プロダクト概要

MB 著『ロードマップ』（扶桑社）の思想を体現した個人向けライフロードマップ管理アプリ。

**コアコンセプト**: 「目的ファースト」  
ロードマップは `purpose`（なぜ作るか）を必須入力にし、目的なき管理ツールにしない。

**現フェーズ**: Phase 1 MVP  
デモシナリオ: ウィザード作成 → タイムライン表示 → ステータス更新 → 公開URL共有

---

## 技術スタック

| レイヤー | 採用技術 |
|----------|----------|
| フレームワーク | Next.js 15 (App Router) |
| 言語 | TypeScript（strict モード） |
| スタイリング | Tailwind CSS v4 + shadcn/ui |
| 状態管理 | Zustand |
| バックエンド | Supabase（PostgreSQL + Auth + Storage） |
| デプロイ | Vercel |

---

## デザインシステム

### カラー（Tailwind CSS v4 カスタムトークン）

```css
/* app/globals.css に定義 */
--color-brand:       #6366f1;   /* indigo-500: メインアクセント */
--color-brand-light: #e0e7ff;   /* indigo-100: ホバー・背景 */
--color-surface:     #ffffff;   /* カード・パネル背景 */
--color-base:        #f8fafc;   /* ページ背景 */
--color-border:      #e2e8f0;   /* 区切り線 */
--color-text:        #0f172a;   /* 本文 */
--color-muted:       #64748b;   /* サブテキスト */
--color-danger:      #ef4444;   /* エラー・削除 */
--color-success:     #22c55e;   /* 完了ステータス */
--color-warning:     #f59e0b;   /* 期限超過・注意 */
```

### タイポグラフィ

| 用途 | クラス |
|------|--------|
| ページタイトル | `text-2xl font-bold tracking-tight` |
| セクション見出し | `text-lg font-semibold` |
| 本文 | `text-sm text-slate-700` |
| キャプション・補足 | `text-xs text-muted-foreground` |
| フォームラベル | `text-sm font-medium` |

フォント: システムフォント（`font-sans`）。日本語環境では `Noto Sans JP` を自動フォールバック。

### スペーシング原則

- コンポーネント内部パディング: `p-4`（16px）または `p-6`（24px）
- カード間マージン: `gap-4`（16px）
- セクション間: `space-y-8`（32px）

### shadcn/ui 使用ルール

- 新規 UI は必ず shadcn/ui のコンポーネントを起点にする。ゼロから CSS を書かない
- バリアントは既存の `default / secondary / destructive / ghost / outline` を優先。新バリアントは追加しない
- フォームは `react-hook-form` + `zod` + shadcn/ui `Form` コンポーネントの組み合わせで統一

### ステータスカラー

| ステータス | バッジ色 |
|-----------|---------|
| `not_started` | `bg-slate-100 text-slate-600` |
| `in_progress` | `bg-blue-100 text-blue-700` |
| `completed` | `bg-green-100 text-green-700` |
| `skipped` | `bg-zinc-100 text-zinc-500 line-through` |

---

## コーディング規約

### ファイル・ディレクトリ

```
app/                    # Next.js App Router ページ
  (auth)/               # 認証不要ルート
  (app)/                # 認証必須ルート（layout で保護）
  r/[slug]/             # 公開ロードマップ（読み取り専用）
components/
  layout/               # Header, Sidebar など
  roadmap/              # ロードマップ固有コンポーネント
  phase/                # フェーズ固有コンポーネント
  item/                 # アイテム固有コンポーネント
  ui/                   # shadcn/ui（自動生成。手編集しない）
lib/
  supabase/             # クライアント・サーバー用 Supabase クライアント
  validations/          # zod スキーマ
  utils.ts              # 汎用ユーティリティ
hooks/                  # カスタムフック
stores/                 # Zustand ストア
types/                  # 共通型定義
```

### 命名

| 対象 | 規則 | 例 |
|------|------|----|
| コンポーネントファイル | PascalCase | `RoadmapCard.tsx` |
| フック | camelCase + `use` prefix | `useRoadmap.ts` |
| ストア | camelCase + `Store` suffix | `roadmapStore.ts` |
| Server Action | camelCase + 動詞 | `createRoadmap.ts` |
| 型 | PascalCase | `Roadmap`, `RoadmapItem` |

### TypeScript

- `strict: true` を維持。`any` は禁止。型が不明な場合は `unknown` を使う
- DB から取得した型は `supabase/types.ts`（`supabase gen types` で自動生成）から import する
- Props 型はコンポーネントファイル内でインラインで定義（1ファイル1コンポーネント原則）

### Server / Client の境界

- データ取得はデフォルトで **Server Component**（`async/await` で直接 Supabase を呼ぶ）
- インタラクション（フォーム・モーダル・ホバー）が必要な場合のみ `"use client"` を付ける
- Server Actions は `app/actions/` に置き、`"use server"` を宣言する

### Supabase 操作ルール

- **RLS を必ず有効にする**。クライアント側から全件取得できる状態にしない
- `supabase.auth.getUser()` で認証確認。`getSession()` は使わない（Lecture 7 セキュリティ原則）
- 画像・ファイルは Supabase Storage に保存。Git リポジトリには入れない
- 環境変数は `.env.local` で管理。`NEXT_PUBLIC_` prefix がないものはサーバー専用

---

## AI への指示（Harness ルール）

### やること

- コンポーネントを作る前に `components/ui/` に同等の shadcn/ui コンポーネントがないか確認する
- データ取得ロジックは Server Component または Server Action に置く
- 型は `types/` または `supabase/types.ts` から参照する
- フォームバリデーションは `zod` スキーマを定義してから実装する

### やらないこと

- `any` 型を使わない
- `console.log` をコードに残さない（デバッグ後は必ず削除）
- `inline style` を使わない（Tailwind クラスで代替）
- shadcn/ui のコンポーネントファイル（`components/ui/`）を直接編集しない
- `.env.local` の値をコードにハードコードしない
- `getSession()` を使わない（`getUser()` を使う）
- MVP スコープ外の機能（サブアイテム UI・テンプレート・ボードビューなど）を先取り実装しない

### AI / プログラムの境界（Lecture 6 原則）

| 処理 | 担当 |
|------|------|
| ロードマップたたき台の生成、要約、提案 | AI |
| データの保存・取得・表示・繰り返し処理 | プログラム（確実性が必要） |

---

## Phase 1 MVP スコープ（これだけ作る）

1. Google ログイン認証
2. 作成ウィザード（purpose 必須 → life_path 選択 → フェーズ設計）
3. ロードマップ CRUD
4. フェーズ・アイテム CRUD
5. タイムラインビュー（固定バー + アイテム詳細モーダル）
6. ステータス更新・進捗率入力
7. 公開 URL シェア（`/r/[slug]` 読み取り専用）

**Phase 2 以降は実装しない**: サブアイテム UI、テンプレート、ボードビュー、D&D、サイドパネル

---

## 未解決事項（実装前に確認が必要）

- GitHub ログイン: Phase 2 で要否を再検討
- AI アシスト（purpose → フェーズ自動生成）: Phase 3 以降
- 1日1時間戦略トラッカー: Phase 3 以降
