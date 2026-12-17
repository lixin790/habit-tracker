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

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-medium text-slate-700">新增习惯</h2>
        <AddHabitForm />
      </section>

      <DashboardBoard habits={habits} checkIns={checkIns} />
    </main>
  );
}
