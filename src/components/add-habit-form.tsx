"use client";

import { useActionState, useEffect, useRef } from "react";
import { addHabit, type HabitFormState } from "@/app/dashboard/actions";

const initialState: HabitFormState = null;

export default function AddHabitForm() {
  const [state, formAction, pending] = useActionState(addHabit, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div>
      <form ref={formRef} action={formAction} className="flex flex-col gap-3 sm:flex-row">
        <input
          name="name"
          required
          maxLength={50}
          placeholder="习惯名称，如：每天喝 8 杯水"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        />
        <select
          name="target_frequency"
          defaultValue="daily"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        >
          <option value="daily">每天</option>
          <option value="weekly">每周</option>
        </select>
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60"
        >
          {pending ? "添加中..." : "添加"}
        </button>
      </form>
      {state?.error && (
        <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          已添加
        </p>
      )}
    </div>
  );
}
