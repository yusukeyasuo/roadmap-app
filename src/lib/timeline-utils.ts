/**
 * タイムライン計算ユーティリティ
 * ロードマップの期間を月単位で扱い、フェーズの位置とサイズを計算する
 */

/**
 * 日付文字列から年月を取得する (YYYY-MM形式)
 */
export function getYearMonth(dateStr: string): { year: number; month: number } {
  const [yearStr, monthStr] = dateStr.split("-");
  return { year: parseInt(yearStr, 10), month: parseInt(monthStr, 10) };
}

/**
 * 2つの日付間の月数を計算する (開始月を0として)
 */
export function monthsBetween(
  startDateStr: string,
  targetDateStr: string
): number {
  const start = getYearMonth(startDateStr);
  const target = getYearMonth(targetDateStr);
  return (target.year - start.year) * 12 + (target.month - start.month);
}

/**
 * ロードマップの総月数を計算する
 */
export function getTotalMonths(
  startDateStr: string,
  endDateStr: string
): number {
  return monthsBetween(startDateStr, endDateStr) + 1;
}

/**
 * フェーズのタイムライン上の位置 (left%) と幅 (width%) を計算する
 */
export function getPhasePosition(
  roadmapStart: string,
  roadmapEnd: string,
  phaseStart: string | null,
  phaseEnd: string | null
): { left: number; width: number } {
  if (!phaseStart || !phaseEnd) {
    return { left: 0, width: 0 };
  }

  const totalMonths = getTotalMonths(roadmapStart, roadmapEnd);
  if (totalMonths <= 0) return { left: 0, width: 0 };

  const startOffset = monthsBetween(roadmapStart, phaseStart);
  const endOffset = monthsBetween(roadmapStart, phaseEnd);
  const duration = endOffset - startOffset + 1;

  const left = (startOffset / totalMonths) * 100;
  const width = (duration / totalMonths) * 100;

  return { left, width };
}

/**
 * ロードマップの月ラベル配列を生成する
 */
export function getMonthLabels(
  startDateStr: string,
  endDateStr: string
): string[] {
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const start = getYearMonth(startDateStr);
  const totalMonths = getTotalMonths(startDateStr, endDateStr);

  return Array.from({ length: totalMonths }, (_, i) => {
    const monthIndex = (start.month - 1 + i) % 12;
    return monthNames[monthIndex];
  });
}

/**
 * フェーズの進捗率を計算する (アイテムの進捗の平均)
 */
export function calcPhaseProgress(items: { progress: number }[]): number {
  if (items.length === 0) return 0;
  const total = items.reduce((sum, item) => sum + item.progress, 0);
  return Math.round(total / items.length);
}

/**
 * ロードマップ全体の進捗率を計算する
 */
export function calcRoadmapProgress(
  phases: { items: { progress: number }[] }[]
): number {
  const allItems = phases.flatMap((p) => p.items);
  if (allItems.length === 0) return 0;
  const total = allItems.reduce((sum, item) => sum + item.progress, 0);
  return Math.round(total / allItems.length);
}
