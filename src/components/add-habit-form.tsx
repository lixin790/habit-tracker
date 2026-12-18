"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { addHabit, type HabitFormState } from "@/app/dashboard/actions";

const initialState: HabitFormState = null;

const suggestions = ["每天喝 8 杯水", "阅读 20 分钟", "运动 30 分钟", "早睡早起"];

export default function AddHabitForm() {
  const [state, formAction, pending] = useActionState(addHabit, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      setName("");
    }
  }, [state]);

  return (
    <div>
      <form ref={formRef} action={formAction} className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="habit-name" className="sr-only">
              习惯名称
            </label>
            <input
              id="habit-name"
              name="name"
              required
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="习惯名称，如：每天喝 8 杯水"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div>
            <label htmlFor="habit-frequency" className="sr-only">
              目标频率
            </label>
            <select
              id="habit-frequency"
              name="target_frequency"
              defaultValue="daily"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-28"
            >
              <option value="daily">每天</option>
              <option value="weekly">每周</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "添加中..." : "+ 添加"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">常用示例：</span>
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setName(item)}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
            >
              {item}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400">
          提示：名称最多 50 个字符；目标频率表示计划坚持的节奏（每天 / 每周）
        </p>
      </form>

      {state?.error && (
        <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p role="status" className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          已添加，可在下方列表看到并打卡
        </p>
      )}
    </div>
  );
}
