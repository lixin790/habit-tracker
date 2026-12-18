import Link from "next/link";

const features = [
  {
    title: "习惯管理",
    desc: "添加想坚持的习惯，设置每天或每周目标，随时可以删除。",
    icon: (
      <path
        d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "每日打卡",
    desc: "完成后一键打卡，也可以取消打卡，历史记录自动保存。",
    icon: (
      <path
        d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "看板统计",
    desc: "实时查看总打卡次数与当前连续打卡天数，进步看得见。",
    icon: (
      <path
        d="M4 19V9m6 10V5m6 14v-7m4 7H2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-indigo-50 to-emerald-50 p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            习惯打卡 · 课程作业 MVP
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            习惯打卡系统
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
            每天坚持一点点，记录你的好习惯。登录后添加习惯、每日打卡，自动统计总打卡次数与连续天数。
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
            >
              登录
            </Link>
            <Link
              href="/register"
              className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              注册新账号
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-400">首次使用请先注册，已有账号直接登录</p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  {f.icon}
                </svg>
              </span>
              <h2 className="mt-3 text-sm font-semibold text-slate-900">{f.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
