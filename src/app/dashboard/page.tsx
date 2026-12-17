const sampleHabits = [
  { id: 1, name: "每天阅读 20 分钟", frequency: "每天", done: true, streak: 5 },
  { id: 2, name: "每周跑步 3 次", frequency: "每周 3 次", done: false, streak: 2 },
];

export default function DashboardPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">我的习惯</h1>
          <p className="mt-1 text-sm text-slate-500">坚持每日打卡</p>
        </div>
        <button
          type="button"
          disabled
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-500 disabled:opacity-70"
        >
          登出（阶段 2 接入）
        </button>
      </header>

      <section className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">总打卡次数</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">12</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">最长连续打卡天数</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">5</p>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-medium text-slate-700">新增习惯</h2>
        <form className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            name="name"
            placeholder="习惯名称，如：每天喝 8 杯水"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
          <select
            name="frequency"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          >
            <option value="daily">每天</option>
            <option value="weekly">每周</option>
          </select>
          <button
            type="button"
            disabled
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            添加
          </button>
        </form>
      </section>

      <section className="mt-6 space-y-3">
        {sampleHabits.map((habit) => (
          <div
            key={habit.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <p className="font-medium text-slate-900">{habit.name}</p>
              <p className="mt-1 text-xs text-slate-500">
                {habit.frequency} · 连续 {habit.streak} 天
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  habit.done
                    ? "bg-emerald-100 text-emerald-700"
                    : "border border-slate-300 text-slate-600"
                } disabled:opacity-70`}
              >
                {habit.done ? "已打卡" : "打卡"}
              </button>
              <button
                type="button"
                disabled
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-400 disabled:opacity-70"
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </section>
      <p className="mt-6 text-center text-xs text-slate-400">
        当前为静态示例页面，阶段 2/3 接入 Supabase 后替换为真实数据。
      </p>
    </main>
  );
}
