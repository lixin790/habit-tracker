import { redirect } from "next/navigation";
import AddHabitForm from "@/components/add-habit-form";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import type { Habit } from "@/lib/types";
import { deleteHabit, logout } from "./actions";

export const dynamic = "force-dynamic";

const frequencyLabel: Record<Habit["target_frequency"], string> = {
  daily: "每天",
  weekly: "每周",
};

export default async function DashboardPage() {
  if (!getSupabaseEnv()) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-md rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800">
          <h1 className="text-base font-semibold">尚未配置 Supabase 环境变量</h1>
          <p className="mt-2">
            请在项目根目录的 <code className="rounded bg-amber-100 px-1">.env.local</code>{" "}
            中填写 <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code> 和{" "}
            <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>，
            然后重启 <code className="rounded bg-amber-100 px-1">npm run dev</code>。
          </p>
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: habitsData } = await supabase
    .from("habits")
    .select("*")
    .order("created_at", { ascending: false });

  const habits = (habitsData ?? []) as Habit[];

  const { count: totalCheckIns } = await supabase
    .from("check_ins")
    .select("id", { count: "exact", head: true });

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">我的习惯</h1>
          <p className="mt-1 text-sm text-slate-500">{user.email}</p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            退出登录
          </button>
        </form>
      </header>

      <section className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">总打卡次数</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">
            {totalCheckIns ?? 0}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">当前连续打卡天数</p>
          <p className="mt-1 text-3xl font-semibold text-slate-400">—</p>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-medium text-slate-700">新增习惯</h2>
        <AddHabitForm />
      </section>

      {habits.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          还没有习惯，先在上方添加一个吧。
        </p>
      ) : (
        <section className="mt-6 space-y-3">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <p className="font-medium text-slate-900">{habit.name}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {frequencyLabel[habit.target_frequency] ?? habit.target_frequency}
                </p>
              </div>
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
          ))}
        </section>
      )}
    </main>
  );
}
