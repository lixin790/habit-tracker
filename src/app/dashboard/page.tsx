import { redirect } from "next/navigation";
import AddHabitForm from "@/components/add-habit-form";
import DashboardBoard, { type CheckInRow } from "@/components/dashboard-board";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import type { Habit } from "@/lib/types";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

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

  const { data: checkInsData } = await supabase
    .from("check_ins")
    .select("habit_id, check_date")
    .order("check_date", { ascending: false });

  const habits = (habitsData ?? []) as Habit[];
  const checkIns = (checkInsData ?? []) as CheckInRow[];
  const avatarText = (user.email ?? "U").slice(0, 1).toUpperCase();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-emerald-50">
      <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
        <header className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-emerald-500 text-base font-semibold text-white">
              {avatarText}
            </span>
            <div>
              <h1 className="text-xl font-semibold text-slate-900">我的习惯</h1>
              <p className="mt-0.5 text-xs text-slate-500">
                当前账号：{user.email}
              </p>
            </div>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
            >
              退出登录
            </button>
          </form>
        </header>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-start gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600">
              1
            </span>
            <div>
              <h2 className="text-sm font-semibold text-slate-800">新增习惯</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                输入习惯名称并选择目标频率（每天 / 每周），点击「添加」即可保存
              </p>
            </div>
          </div>
          <AddHabitForm />
        </section>

        <DashboardBoard habits={habits} checkIns={checkIns} />

        <p className="mt-6 text-center text-xs text-slate-400">
          提示：数据仅当前登录账号可见，其他账号无法查看或修改你的习惯与打卡记录
        </p>
      </div>
    </main>
  );
}
