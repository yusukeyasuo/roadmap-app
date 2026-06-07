"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LifePath } from "@/types";
import { ArrowLeftIcon, ArrowRightIcon, PlusIcon, Trash2Icon } from "lucide-react";

type Step = 1 | 2 | 3;

const lifePathOptions: {
  value: LifePath;
  label: string;
  emoji: string;
  description: string;
}[] = [
  {
    value: "employee",
    label: "充実した会社員",
    emoji: "🏢",
    description: "今の仕事を深め、職場での充実を追求する",
  },
  {
    value: "side_job",
    label: "本業＋副業",
    emoji: "⚡",
    description: "会社員を続けながら副収入を作る",
  },
  {
    value: "entrepreneur",
    label: "起業・独立",
    emoji: "🚀",
    description: "自分のビジネスを立ち上げ、独立する",
  },
  {
    value: "life_shift",
    label: "ライフシフト",
    emoji: "🌿",
    description: "働き方や生き方そのものを変革する",
  },
];

interface PhaseInput {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
}

const stepLabels = ["目的", "ライフパス", "フェーズ設計"];

export default function NewRoadmapPage() {
  const [step, setStep] = useState<Step>(1);
  const [purpose, setPurpose] = useState("");
  const [selectedPath, setSelectedPath] = useState<LifePath | null>(null);
  const [phases, setPhases] = useState<PhaseInput[]>([
    { id: "new-1", title: "", startDate: "", endDate: "" },
  ]);
  const [newPhase, setNewPhase] = useState<PhaseInput>({
    id: "",
    title: "",
    startDate: "",
    endDate: "",
  });

  const canGoToStep2 = purpose.trim().length > 0;
  const canGoToStep3 = selectedPath !== null;
  const canCreate = phases.some((p) => p.title.trim().length > 0);

  const addPhase = () => {
    if (!newPhase.title.trim()) return;
    setPhases((prev) => [
      ...prev,
      { ...newPhase, id: `new-${Date.now()}` },
    ]);
    setNewPhase({ id: "", title: "", startDate: "", endDate: "" });
  };

  const removePhase = (id: string) => {
    setPhases((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCreate = () => {
    window.location.href = "/roadmaps/rm-1";
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      {/* Step Indicator */}
      <div className="mb-10">
        <div className="flex items-center justify-center gap-0">
          {stepLabels.map((label, i) => {
            const num = (i + 1) as Step;
            const isActive = step === num;
            const isDone = step > num;
            return (
              <div key={num} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full text-sm font-bold transition-colors",
                      isActive
                        ? "bg-indigo-600 text-white"
                        : isDone
                        ? "bg-indigo-100 text-indigo-600"
                        : "bg-slate-100 text-slate-400"
                    )}
                  >
                    {isDone ? "✓" : num}
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium whitespace-nowrap",
                      isActive ? "text-indigo-600" : "text-slate-400"
                    )}
                  >
                    {label}
                  </span>
                </div>
                {i < stepLabels.length - 1 && (
                  <div
                    className={cn(
                      "mb-5 h-0.5 w-16 sm:w-24 transition-colors",
                      isDone ? "bg-indigo-300" : "bg-slate-200"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 1: 目的を書く */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900">
              このロードマップを作る目的は何ですか？
            </h1>
            <p className="text-sm text-slate-500">
              目的が明確なほど、ロードマップは機能します
            </p>
          </div>
          <div className="space-y-3">
            <textarea
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="例：会社に依存しない収入源を作り、家族との時間を増やしたい"
              className="w-full min-h-[160px] resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
            <p className="text-xs text-slate-400">
              あなた自身の言葉で書いてください。正解はありません。
            </p>
          </div>
          <div className="flex justify-end">
            <Button
              onClick={() => setStep(2)}
              disabled={!canGoToStep2}
              className="bg-indigo-600 hover:bg-indigo-700 gap-1.5 disabled:opacity-40"
            >
              次へ
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: ライフパスを選ぶ */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900">
              あなたのライフパスを選んでください
            </h1>
            <p className="text-sm text-slate-500">
              現在目指している方向性を選択してください
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {lifePathOptions.map((option) => {
              const isSelected = selectedPath === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setSelectedPath(option.value)}
                  className={cn(
                    "flex flex-col items-start gap-2 rounded-xl border-2 p-4 text-left transition-all",
                    isSelected
                      ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                  )}
                >
                  <span className="text-2xl">{option.emoji}</span>
                  <div>
                    <p
                      className={cn(
                        "font-semibold text-sm",
                        isSelected ? "text-indigo-700" : "text-slate-800"
                      )}
                    >
                      {option.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => setStep(1)}
              className="gap-1.5 text-slate-600"
            >
              <ArrowLeftIcon className="size-4" />
              戻る
            </Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!canGoToStep3}
              className="bg-indigo-600 hover:bg-indigo-700 gap-1.5 disabled:opacity-40"
            >
              次へ
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: フェーズを設計する */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900">
              フェーズを設計しましょう
            </h1>
            <p className="text-sm text-slate-500">
              ロードマップを段階的なフェーズに分けてください
            </p>
          </div>

          {/* Phase List */}
          <div className="space-y-3">
            {phases.map((phase, idx) => (
              <div
                key={phase.id}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 mt-0.5">
                  {idx + 1}
                </div>
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={phase.title}
                    onChange={(e) =>
                      setPhases((prev) =>
                        prev.map((p) =>
                          p.id === phase.id
                            ? { ...p, title: e.target.value }
                            : p
                        )
                      )
                    }
                    placeholder={`フェーズ ${idx + 1} のタイトル`}
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  />
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={phase.startDate}
                      onChange={(e) =>
                        setPhases((prev) =>
                          prev.map((p) =>
                            p.id === phase.id
                              ? { ...p, startDate: e.target.value }
                              : p
                          )
                        )
                      }
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    />
                    <span className="self-center text-slate-400 text-sm">〜</span>
                    <input
                      type="date"
                      value={phase.endDate}
                      onChange={(e) =>
                        setPhases((prev) =>
                          prev.map((p) =>
                            p.id === phase.id
                              ? { ...p, endDate: e.target.value }
                              : p
                          )
                        )
                      }
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>
                {phases.length > 1 && (
                  <button
                    onClick={() => removePhase(phase.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-500 transition-colors"
                  >
                    <Trash2Icon className="size-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add Phase Form */}
          <div className="rounded-xl border-2 border-dashed border-slate-200 p-4 space-y-3">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              新しいフェーズを追加
            </p>
            <div className="space-y-2">
              <input
                type="text"
                value={newPhase.title}
                onChange={(e) =>
                  setNewPhase((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="フェーズのタイトル（例: 現状把握・スキル棚卸し）"
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <div className="flex gap-2">
                <input
                  type="date"
                  value={newPhase.startDate}
                  onChange={(e) =>
                    setNewPhase((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
                <span className="self-center text-slate-400 text-sm">〜</span>
                <input
                  type="date"
                  value={newPhase.endDate}
                  onChange={(e) =>
                    setNewPhase((prev) => ({ ...prev, endDate: e.target.value }))
                  }
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={addPhase}
              disabled={!newPhase.title.trim()}
              className="gap-1.5 disabled:opacity-40"
            >
              <PlusIcon className="size-4" />
              フェーズを追加
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => setStep(2)}
              className="gap-1.5 text-slate-600"
            >
              <ArrowLeftIcon className="size-4" />
              戻る
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!canCreate}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40"
            >
              ロードマップを作成する
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
