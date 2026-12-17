"use client";

import { useEffect, useState } from "react";
import { deleteHabit, toggleCheckIn } from "@/app/dashboard/actions";
import { calcCurrentStreak, getTodayString } from "@/lib/streak";
import type { Habit } from "@/lib/types";

export interface CheckInRow {
  habit_id: string;
  check_date: string;
}

const frequencyLabel: Record<string, string> = {
  daily: "每天",
  weekly: "每周",
};

export default function DashboardBoard({
  habits,
  checkIns,
}: {
  habits: Habit[];
  checkIns: CheckInRow[];
}) {
  // 在客户端渲染后再取“今天”，保证使用用户本地日期，避免服务端时区偏差
  const [today, setToday] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setToday(getTodayString());
  }, []);

  const datesByHabit = new Map<string, string[]>();
  for (const row of checkIns) {
    const list = datesByHabit.get(row.habit_id);
    if (list) {
      list.push(row.check_date);
    } else {
      datesByHabit.set(row.habit_id, [row.check_date]);
    }
  }

  const streaks = habits.map((habit) =>
    calcCurrentStreak(datesByHabit.get(habit.id) ?? [], today ?? "")
  );
  const overallStreak = streaks.length > 0 ? Math.max(...streaks) : 0;

  async function handleToggle(habitId: string, currentlyDone: boolean) {
    if (!today) {
      return;
    }
    setError(null);
    setPendingId(habitId);
    const result = await toggleCheckIn(habitId, today, !currentlyDone);
    if (result?.error) {
      setError(result.error);
    }
    setPendingId(null);
  }

  return (
    <>
      <section className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">总打卡次数</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">
            {checkIns.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">当前连续打卡天数</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">
            {overallStreak}
          </p>
        </div>
      </section>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {habits.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          还没有习惯，先在上方添加一个吧。
        </p>
      ) : (
        <section className="mt-6 space-y-3">
          {habits.map((habit, index) => {
            const done =
              today !== null &&
              (datesByHabit.get(habit.id)?.includes(today) ?? false);
            const pending = pendingId === habit.id;
            return (
              <div
                key={habit.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="font-medium text-slate-900">{habit.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {frequencyLabel[habit.target_frequency] ??
                      habit.target_frequency}
                    {" · "}连续 {streaks[index]} 天
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggle(habit.id, done)}
                    disabled={today === null || pending}
                    className={`rounded-lg px-3 py-1.5 text-sm disabled:opacity-60 ${
                      done
                        ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {pending ? "处理中..." : done ? "取消打卡" : "打卡"}
                  </button>
                  <form action={deleteHabit}>
                    <input type="hidden" name="habitId" value={habit.id} />
                    <button
                      type="submit"
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      删除
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </>
  );
}
