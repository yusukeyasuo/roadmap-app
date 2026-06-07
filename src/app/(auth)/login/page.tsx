import Link from "next/link";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo & Copy */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white text-xl font-bold">
              R
            </span>
            <span className="text-2xl font-bold text-indigo-600">ロードマップ</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            目的ファーストの人生設計ツール。<br />
            あなたの目標を、戦略的なロードマップに変える。
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 space-y-6">
          <div className="space-y-1">
            <h1 className="text-lg font-semibold text-slate-900">
              アカウントにログイン
            </h1>
            <p className="text-sm text-slate-500">
              Google アカウントでサインインしてください
            </p>
          </div>

          {/* Google Login Button */}
          <Link
            href="/dashboard"
            className={cn(
              "w-full flex items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition-colors"
            )}
          >
            {/* Google Logo SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="size-5 shrink-0"
            >
              <path
                fill="#FFC107"
                d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
              />
              <path
                fill="#FF3D00"
                d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
              />
            </svg>
            Google でログイン
          </Link>

          {/* Terms */}
          <p className="text-xs text-center text-slate-400 leading-relaxed">
            ログインすると
            <span className="text-slate-600 underline underline-offset-2 cursor-pointer hover:text-slate-800">
              利用規約
            </span>
            および
            <span className="text-slate-600 underline underline-offset-2 cursor-pointer hover:text-slate-800">
              プライバシーポリシー
            </span>
            に同意したものとみなします
          </p>
        </div>
      </div>
    </main>
  );
}
