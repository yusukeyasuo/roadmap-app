import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { mockRoadmaps } from "@/lib/mock-data";
import {
  getPhasePosition,
  getMonthLabels,
  calcRoadmapProgress,
} from "@/lib/timeline-utils";
import type { ItemStatus, ItemType, LifePath } from "@/types";
import { CheckIcon, ClockIcon, PlayIcon, XCircleIcon, ShareIcon } from "lucide-react";

const lifePathLabels: Record<LifePath, string> = {
  employee: "充実した会社員",
  side_job: "本業＋副業",
  entrepreneur: "起業・独立",
  life_shift: "ライフシフト",
};

const lifePathColors: Record<LifePath, string> = {
  employee: "bg-blue-100 text-blue-700",
  side_job: "bg-purple-100 text-purple-700",
  entrepreneur: "bg-orange-100 text-orange-700",
  life_shift: "bg-green-100 text-green-700",
};

const statusColors: Record<ItemStatus, string> = {
  completed: "bg-green-100 text-green-700 border-green-200",
  in_progress: "bg-blue-100 text-blue-700 border-blue-200",
  not_started: "bg-slate-100 text-slate-500 border-slate-200",
  skipped: "bg-slate-100 text-slate-400 border-slate-200",
};

const statusIcons: Record<ItemStatus, React.ReactNode> = {
  completed: <CheckIcon className="size-3" />,
  in_progress: <PlayIcon className="size-3" />,
  not_started: <ClockIcon className="size-3" />,
  skipped: <XCircleIcon className="size-3" />,
};

const typeLabels: Record<ItemType, string> = {
  milestone: "🏁",
  task: "📌",
  goal: "🎯",
};

export default function PublicRoadmapPage({
  params,
}: {
  params: { slug: string };
}) {
  const roadmap = mockRoadmaps.find((r) => r.public_slug === params.slug);

  if (!roadmap || !roadmap.is_public) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 gap-6 px-4">
        <div className="text-center space-y-3">
          <p className="text-5xl">🔒</p>
          <h1 className="text-xl font-bold text-slate-800">
            このロードマップは非公開です
          </h1>
          <p className="text-sm text-slate-500">
            URLが正しいか確認してください
          </p>
        </div>
        <Link
          href="/login"
          className={cn(
            buttonVariants({ variant: "default" }),
            "bg-indigo-600 hover:bg-indigo-700"
          )}
        >
          ログインする
        </Link>
      </div>
    );
  }

  const totalProgress = calcRoadmapProgress(roadmap.phases);
  const monthLabels =
    roadmap.start_date && roadmap.end_date
      ? getMonthLabels(roadmap.start_date, roadmap.end_date)
      : [];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Shared Banner */}
      <div className="bg-indigo-600 text-white px-4 py-3 text-center">
        <p className="flex items-center justify-center gap-2 text-sm font-medium">
          <ShareIcon className="size-4" />
          このロードマップは公開されています
        </p>
      </div>

      {/* Header */}
      <div className="border-b bg-white px-4 py-4 shadow-sm">
        <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-indigo-600 font-bold text-lg hover:text-indigo-700"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-bold">
              R
            </span>
            ロードマップ
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" })
            )}
          >
            ログイン
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        {/* Roadmap Info */}
        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 space-y-4">
          <div className="space-y-2">
            {roadmap.life_path && (
              <span
                className={cn(
                  "inline-flex h-5 items-center rounded-full px-2 text-xs font-medium",
                  lifePathColors[roadmap.life_path]
                )}
              >
                {lifePathLabels[roadmap.life_path]}
              </span>
            )}
            <h1 className="text-2xl font-bold text-slate-900">{roadmap.title}</h1>
            <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
              {roadmap.purpose}
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span>{roadmap.phases.length} フェーズ</span>
            <span>
              {roadmap.phases.reduce((s, p) => s + p.items.length, 0)} アイテム
            </span>
            {roadmap.start_date && roadmap.end_date && (
              <span>
                {roadmap.start_date.slice(0, 7)} 〜 {roadmap.end_date.slice(0, 7)}
              </span>
            )}
            <span className="font-semibold text-indigo-600">
              全体進捗 {totalProgress}%
            </span>
          </div>
        </div>

        {/* Timeline (read-only) */}
        <div className="rounded-2xl bg-white ring-1 ring-slate-200 overflow-hidden">
          <div className="border-b px-6 py-4">
            <h2 className="font-semibold text-slate-800">タイムライン</h2>
          </div>
          <div className="px-6 py-6 overflow-x-auto">
            <div className="min-w-[700px] space-y-6">
              {/* Month Header */}
              {monthLabels.length > 0 && (
                <div className="flex border-b border-slate-100 pb-2">
                  <div className="w-36 shrink-0" />
                  <div
                    className="flex-1 grid"
                    style={{
                      gridTemplateColumns: `repeat(${monthLabels.length}, 1fr)`,
                    }}
                  >
                    {monthLabels.map((label, i) => (
                      <div
                        key={i}
                        className="text-center text-xs font-medium text-slate-400 py-1"
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Phase Rows */}
              {roadmap.phases.map((phase) => {
                const pos =
                  roadmap.start_date && roadmap.end_date
                    ? getPhasePosition(
                        roadmap.start_date,
                        roadmap.end_date,
                        phase.start_date,
                        phase.end_date
                      )
                    : { left: 0, width: 100 };

                return (
                  <div key={phase.id} className="flex items-start">
                    <div className="w-36 shrink-0 pr-3 pt-1">
                      <p className="text-xs font-semibold text-slate-600 leading-snug truncate">
                        {phase.title}
                      </p>
                    </div>

                    <div className="flex-1">
                      {/* Bar */}
                      <div className="relative h-8 mb-2">
                        <div
                          className="absolute h-full rounded-full flex items-center px-3"
                          style={{
                            left: `${pos.left}%`,
                            width: `${pos.width}%`,
                            backgroundColor: phase.color ?? "#6366f1",
                            opacity: 0.85,
                          }}
                        >
                          <span className="text-white text-xs font-medium truncate">
                            {phase.title}
                          </span>
                        </div>
                      </div>

                      {/* Item chips (read-only — no click handler) */}
                      <div
                        className="relative flex flex-wrap gap-1.5 pb-4"
                        style={{
                          paddingLeft: `${pos.left}%`,
                          paddingRight: `${100 - pos.left - pos.width}%`,
                        }}
                      >
                        {phase.items.map((item) => (
                          <div
                            key={item.id}
                            className={cn(
                              "flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                              statusColors[item.status]
                            )}
                          >
                            {statusIcons[item.status]}
                            <span className="max-w-[140px] truncate">
                              {typeLabels[item.type]} {item.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 ring-1 ring-indigo-100 px-6 py-8 text-center space-y-4">
          <div className="space-y-2">
            <p className="text-2xl font-bold text-slate-900">
              あなたもロードマップを作ろう
            </p>
            <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
              目的から逆算した戦略的な人生設計を。
              無料で始められます。
            </p>
          </div>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-indigo-600 hover:bg-indigo-700 px-8"
            )}
          >
            無料で始める
          </Link>
        </div>
      </div>
    </div>
  );
}
