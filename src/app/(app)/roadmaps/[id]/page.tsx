"use client";

import { useState } from "react";
import { use } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { mockRoadmaps } from "@/lib/mock-data";
import {
  getPhasePosition,
  getMonthLabels,
  calcPhaseProgress,
  calcRoadmapProgress,
} from "@/lib/timeline-utils";
import type { Item, ItemType, ItemStatus, Priority, LifePath } from "@/types";
import {
  CopyIcon,
  PencilIcon,
  CheckIcon,
  ClockIcon,
  PlayIcon,
  XCircleIcon,
} from "lucide-react";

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

const statusIcons: Record<ItemStatus, React.ReactNode> = {
  completed: <CheckIcon className="size-3" />,
  in_progress: <PlayIcon className="size-3" />,
  not_started: <ClockIcon className="size-3" />,
  skipped: <XCircleIcon className="size-3" />,
};

const statusColors: Record<ItemStatus, string> = {
  completed: "bg-green-100 text-green-700 border-green-200",
  in_progress: "bg-blue-100 text-blue-700 border-blue-200",
  not_started: "bg-slate-100 text-slate-500 border-slate-200",
  skipped: "bg-slate-100 text-slate-400 border-slate-200",
};

const statusLabels: Record<ItemStatus, string> = {
  completed: "完了",
  in_progress: "進行中",
  not_started: "未着手",
  skipped: "スキップ",
};

const typeLabels: Record<ItemType, string> = {
  milestone: "マイルストーン",
  task: "タスク",
  goal: "ゴール",
};

const typeColors: Record<ItemType, string> = {
  milestone: "bg-yellow-100 text-yellow-700",
  task: "bg-slate-100 text-slate-600",
  goal: "bg-indigo-100 text-indigo-700",
};

const priorityLabels: Record<Priority, string> = {
  high: "高",
  medium: "中",
  low: "低",
};

const priorityColors: Record<Priority, string> = {
  high: "bg-red-100 text-red-600",
  medium: "bg-yellow-100 text-yellow-600",
  low: "bg-slate-100 text-slate-500",
};

interface ItemModalState {
  open: boolean;
  item: Item | null;
  progress: number;
  note: string;
}

export default function RoadmapDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const roadmap = mockRoadmaps.find((r) => r.id === id) ?? mockRoadmaps[0];

  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState<ItemModalState>({
    open: false,
    item: null,
    progress: 0,
    note: "",
  });

  const totalProgress = calcRoadmapProgress(roadmap.phases);
  const monthLabels = roadmap.start_date && roadmap.end_date
    ? getMonthLabels(roadmap.start_date, roadmap.end_date)
    : [];

  const handleCopyUrl = async () => {
    if (roadmap.public_slug) {
      const url = `${window.location.origin}/r/${roadmap.public_slug}`;
      await navigator.clipboard.writeText(url);
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openItemModal = (item: Item) => {
    setModal({ open: true, item, progress: item.progress, note: item.note ?? "" });
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="flex h-[calc(100vh-56px)] overflow-hidden">
      {/* Sidebar */}
      <aside className="flex w-60 shrink-0 flex-col gap-4 overflow-y-auto border-r bg-white px-4 py-6">
        {/* Title & Purpose */}
        <div className="space-y-2">
          <h2 className="text-base font-bold leading-snug text-slate-900">
            {roadmap.title}
          </h2>
          <p className="line-clamp-2 text-xs text-slate-500 leading-relaxed">
            {roadmap.purpose}
          </p>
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
        </div>

        <hr className="border-slate-100" />

        {/* Phase List */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            フェーズ一覧
          </p>
          {roadmap.phases.map((phase) => {
            const phaseProgress = calcPhaseProgress(phase.items);
            return (
              <div key={phase.id} className="space-y-1">
                <button
                  className="w-full text-left text-xs font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                  onClick={() => {
                    document
                      .getElementById(`phase-${phase.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                >
                  {phase.title}
                </button>
                <Progress value={phaseProgress} className="gap-0">
                  <ProgressTrack className="h-1">
                    <ProgressIndicator
                      style={{ backgroundColor: phase.color ?? "#6366f1" }}
                    />
                  </ProgressTrack>
                </Progress>
              </div>
            );
          })}
        </div>

        <hr className="border-slate-100" />

        {/* Overall Progress */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            全体進捗
          </p>
          <p className="text-3xl font-bold text-indigo-600">{totalProgress}%</p>
          <Progress value={totalProgress} className="gap-0">
            <ProgressTrack>
              <ProgressIndicator className="bg-indigo-500" />
            </ProgressTrack>
          </Progress>
        </div>

        {/* Copy URL */}
        <button
          onClick={handleCopyUrl}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 transition-colors"
        >
          {copied ? (
            <CheckIcon className="size-3.5 text-green-500" />
          ) : (
            <CopyIcon className="size-3.5" />
          )}
          {copied ? "コピーしました！" : "公開URLをコピー"}
        </button>
      </aside>

      {/* Main Timeline */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-[900px]">
          {/* Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b bg-white px-6 py-4">
            <div>
              <h1 className="text-lg font-bold text-slate-900">{roadmap.title}</h1>
              {roadmap.start_date && roadmap.end_date && (
                <p className="text-xs text-slate-500 mt-0.5">
                  {roadmap.start_date} 〜 {roadmap.end_date}
                </p>
              )}
            </div>
            <Link
              href={`/roadmaps/${roadmap.id}/edit`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-1.5"
              )}
            >
              <PencilIcon className="size-3.5" />
              編集
            </Link>
          </div>

          {/* Timeline Content */}
          <div className="px-6 py-6 space-y-6">
            {/* Month Header */}
            {monthLabels.length > 0 && (
              <div className="flex border-b border-slate-100 pb-2">
                <div className="w-36 shrink-0" />
                <div className="flex-1 grid" style={{ gridTemplateColumns: `repeat(${monthLabels.length}, 1fr)` }}>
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
                <div
                  key={phase.id}
                  id={`phase-${phase.id}`}
                  className="flex items-start gap-0"
                >
                  {/* Phase label */}
                  <div className="w-36 shrink-0 pr-3 pt-1">
                    <p className="text-xs font-semibold text-slate-600 leading-snug truncate">
                      {phase.title}
                    </p>
                  </div>

                  {/* Timeline bar area */}
                  <div className="flex-1">
                    {/* Bar + items stacked */}
                    <div className="relative">
                      {/* Phase bar */}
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

                      {/* Item chips */}
                      <div
                        className="relative flex flex-wrap gap-1.5 pb-4"
                        style={{
                          paddingLeft: `${pos.left}%`,
                          paddingRight: `${100 - pos.left - pos.width}%`,
                        }}
                      >
                        {phase.items.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => openItemModal(item)}
                            className={cn(
                              "flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-all hover:shadow-sm hover:scale-105 active:scale-100",
                              statusColors[item.status]
                            )}
                          >
                            {statusIcons[item.status]}
                            <span className="max-w-[140px] truncate">{item.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Item Detail Modal */}
      <Dialog open={modal.open} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="sm:max-w-md">
          {modal.item && (
            <>
              <DialogHeader>
                <DialogTitle className="text-base font-bold pr-6">
                  {modal.item.title}
                </DialogTitle>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span
                    className={cn(
                      "inline-flex h-5 items-center rounded-full px-2 text-xs font-medium",
                      typeColors[modal.item.type]
                    )}
                  >
                    {typeLabels[modal.item.type]}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-5 items-center gap-1 rounded-full px-2 text-xs font-medium border",
                      statusColors[modal.item.status]
                    )}
                  >
                    {statusIcons[modal.item.status]}
                    {statusLabels[modal.item.status]}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-5 items-center rounded-full px-2 text-xs font-medium",
                      priorityColors[modal.item.priority]
                    )}
                  >
                    優先度: {priorityLabels[modal.item.priority]}
                  </span>
                </div>
              </DialogHeader>

              <div className="space-y-4 py-2">
                {/* Description */}
                {modal.item.description && (
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs text-slate-500 mb-1 font-medium">説明</p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {modal.item.description}
                    </p>
                  </div>
                )}

                {/* Progress slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-600">
                      進捗率
                    </label>
                    <span className="text-sm font-bold text-indigo-600">
                      {modal.progress}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={modal.progress}
                    onChange={(e) =>
                      setModal((prev) => ({
                        ...prev,
                        progress: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-indigo-500"
                  />
                </div>

                {/* Due date */}
                {modal.item.due_date && (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ClockIcon className="size-3.5" />
                    <span>期限: {modal.item.due_date}</span>
                  </div>
                )}

                {/* Note */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">
                    振り返りメモ
                  </label>
                  <textarea
                    value={modal.note}
                    onChange={(e) =>
                      setModal((prev) => ({ ...prev, note: e.target.value }))
                    }
                    placeholder="気づきや振り返りを記録しましょう..."
                    className="w-full min-h-[80px] resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  閉じる
                </Button>
                <Button
                  onClick={closeModal}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  更新する
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
