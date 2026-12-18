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
  const doneCount =
    today === null
      ? 0
      : habits.filter((h) => datesByHabit.get(h.id)?.includes(today)).length;
  const donePercent = habits.length > 0 ? Math.round((doneCount / habits.length) * 100) : 0;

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
      <section className="animate-fade-up mt-5 grid grid-cols-2 gap-3">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-indigo-50" />
          <div className="relative flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-sm font-medium text-slate-600">总打卡次数</p>
          </div>
          <p className="relative mt-2 text-4xl font-bold tracking-tight text-slate-900">
            {checkIns.length}
          </p>
          <p className="relative mt-1 text-xs text-slate-400">所有习惯累计打卡次数</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-orange-50" />
          <div className="relative flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.5.7-2.6 1.6-3.5.2 1 .8 1.8 1.6 2.2C11.4 7.8 11 5.5 12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-sm font-medium text-slate-600">当前连续打卡天数</p>
          </div>
          <p className="relative mt-2 text-4xl font-bold tracking-tight text-slate-900">
            {overallStreak}
            <span className="ml-1 text-sm font-normal text-slate-400">天</span>
          </p>
          <p className="relative mt-1 text-xs text-slate-400">所有习惯中的最长连续天数</p>
        </div>
      </section>

      <section className="animate-fade-up mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-600">
            2
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-800">今日打卡</h2>
              {today && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-500">
                  今天 {today}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              {habits.length === 0
                ? "先在上方添加一个习惯，这里会出现打卡按钮"
                : `今日已完成 ${doneCount} / ${habits.length} 个习惯，点击「打卡」记录今天，点「取消打卡」可撤销`}
            </p>
            {habits.length > 0 && (
              <div className="mt-2.5 flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${donePercent}%` }}
                  />
                </div>
                <span className="w-9 text-right text-xs font-medium text-slate-500">
                  {donePercent}%
                </span>
              </div>
            )}
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {habits.length === 0 ? (
          <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 px-4 py-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-indigo-500 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <p className="mt-3 text-sm font-medium text-slate-600">还没有习惯</p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-400">
              在上方「新增习惯」输入名称并点击添加，例如「每天喝 8 杯水」，添加后即可在此处打卡。
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">① 添加习惯</span>
              <span className="text-slate-300">→</span>
              <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">② 点击打卡</span>
              <span className="text-slate-300">→</span>
              <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">③ 连续天数 +1</span>
            </div>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {habits.map((habit, index) => {
              const done =
                today !== null &&
                (datesByHabit.get(habit.id)?.includes(today) ?? false);
              const pending = pendingId === habit.id;
              return (
                <li
                  key={habit.id}
                  className={`relative overflow-hidden rounded-xl border p-4 pl-5 transition ${
                    done
                      ? "border-emerald-200 bg-gradient-to-r from-emerald-50 to-white"
                      : "border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm"
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1 ${
                      done ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white ${
                          done ? "bg-emerald-500" : "border-2 border-slate-200 bg-white text-transparent"
                        }`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-medium text-slate-900">{habit.name}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs ${
                              done
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {done ? "今日已打卡" : today ? "今日待打卡" : "加载中"}
                          </span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-indigo-600">
                            {frequencyLabel[habit.target_frequency] ??
                              habit.target_frequency}
                          </span>
                          <span className="flex items-center gap-1">
                            <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 text-orange-400" aria-hidden="true">
                              <path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.5.7-2.6 1.6-3.5.2 1 .8 1.8 1.6 2.2C11.4 7.8 11 5.5 12 3Z" fill="currentColor" />
                            </svg>
                            连续 {streaks[index]} 天
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggle(habit.id, done)}
                        disabled={today === null || pending}
                        className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${
                          done
                            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                            : "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm shadow-indigo-200 hover:from-indigo-700 hover:to-blue-700"
                        }`}
                      >
                        {done ? (
                          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        {pending ? "处理中..." : done ? "取消打卡" : "打卡"}
                      </button>
                      <form action={deleteHabit}>
                        <input type="hidden" name="habitId" value={habit.id} />
                        <button
                          type="submit"
                          title="删除该习惯及其打卡记录"
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          删除
                        </button>
                      </form>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
