import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { mockRoadmaps } from "@/lib/mock-data";
import { calcRoadmapProgress } from "@/lib/timeline-utils";
import type { LifePath } from "@/types";
import { PlusIcon } from "lucide-react";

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

export default function DashboardPage() {
  const roadmaps = mockRoadmaps;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">マイロードマップ</h1>
          <p className="mt-1 text-sm text-slate-500">
            あなたの目標と戦略を管理する
          </p>
        </div>
        <Link
          href="/roadmaps/new"
          className={cn(buttonVariants({ variant: "default", size: "default" }), "bg-indigo-600 hover:bg-indigo-700 gap-1.5")}
        >
          <PlusIcon className="size-4" />
          新しいロードマップを作成
        </Link>
      </div>

      {/* Grid */}
      {roadmaps.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
          <p className="text-slate-400 text-sm">
            まだロードマップがありません。
          </p>
          <Link
            href="/roadmaps/new"
            className={cn(buttonVariants({ variant: "default" }), "mt-4 bg-indigo-600 hover:bg-indigo-700")}
          >
            最初のロードマップを作る
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {roadmaps.map((roadmap) => {
            const progress = calcRoadmapProgress(roadmap.phases);
            const itemCount = roadmap.phases.reduce(
              (sum, p) => sum + p.items.length,
              0
            );

            return (
              <Link key={roadmap.id} href={`/roadmaps/${roadmap.id}`}>
                <Card className="h-full cursor-pointer transition-shadow hover:shadow-md hover:ring-indigo-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      {roadmap.life_path ? (
                        <span
                          className={cn(
                            "inline-flex h-5 items-center rounded-full px-2 text-xs font-medium",
                            lifePathColors[roadmap.life_path]
                          )}
                        >
                          {lifePathLabels[roadmap.life_path]}
                        </span>
                      ) : (
                        <span />
                      )}
                      {roadmap.is_public && (
                        <Badge variant="outline" className="text-xs">
                          公開中
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="mt-2 text-lg font-bold text-slate-900 leading-snug">
                      {roadmap.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-1 text-slate-500">
                      {roadmap.purpose}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Summary */}
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>{roadmap.phases.length} フェーズ</span>
                      <span>{itemCount} アイテム</span>
                      {roadmap.start_date && roadmap.end_date && (
                        <span>
                          {roadmap.start_date.slice(0, 7)} 〜{" "}
                          {roadmap.end_date.slice(0, 7)}
                        </span>
                      )}
                    </div>

                    {/* Progress */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">全体進捗</span>
                        <span className="font-medium text-slate-700">
                          {progress}%
                        </span>
                      </div>
                      <Progress value={progress} className="gap-0">
                        <ProgressTrack>
                          <ProgressIndicator className="bg-indigo-500" />
                        </ProgressTrack>
                      </Progress>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
