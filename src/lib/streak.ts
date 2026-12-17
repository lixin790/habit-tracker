// 以本地日期字符串 YYYY-MM-DD 计算连续打卡天数

export function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function shiftDate(dateStr: string, days: number): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/**
 * 当前连续打卡天数：从今天向前连续计数；
 * 若今天尚未打卡但昨天已打卡，则从昨天开始计数（连续记录尚未中断）。
 */
export function calcCurrentStreak(dates: string[], today: string): number {
  if (!today) {
    return 0;
  }
  const dateSet = new Set(dates);
  let cursor = dateSet.has(today) ? today : shiftDate(today, -1);
  if (!dateSet.has(cursor)) {
    return 0;
  }

  let streak = 0;
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }
  return streak;
}
