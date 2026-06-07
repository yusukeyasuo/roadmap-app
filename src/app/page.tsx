import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="space-y-4">
        <p className="text-sm font-semibold tracking-widest text-indigo-500 uppercase">
          Purpose First
        </p>
        <h1 className="text-5xl font-bold tracking-tight">ロードマップ</h1>
        <p className="max-w-md text-slate-500">
          「なぜ作るか」を先に決める。
          <br />
          目的と努力の戦略を可視化する、自分だけの人生の道しるべ。
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }))}>
          はじめる
        </Link>
        <Link
          href="/login"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          ログイン
        </Link>
      </div>
    </main>
  );
}
