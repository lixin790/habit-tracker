"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, type AuthState } from "./actions";

const initialState: AuthState = null;

const steps = [
  { num: "1", title: "登录账号", desc: "使用你的邮箱和密码进入看板" },
  { num: "2", title: "添加习惯", desc: "写下想坚持的习惯，选择每天或每周" },
  { num: "3", title: "每日打卡", desc: "完成后点一下打卡，连续天数自动计算" },
];

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <main className="bg-grid relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-indigo-50 to-emerald-50 p-4 sm:p-6">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl" />

      <div className="animate-fade-up relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-2xl shadow-indigo-100/60 backdrop-blur md:grid-cols-2">
        {/* 左侧品牌与流程提示 */}
        <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-emerald-500 p-8 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative">
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 shadow-inner">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-wide">习惯打卡系统</span>
            </div>
            <h1 className="mt-6 text-2xl font-bold leading-snug">
              每天坚持一点点，
              <br />
              让好习惯看得见。
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              登录后即可管理习惯、记录每日打卡、查看总打卡次数与连续天数。
            </p>
          </div>

          {/* 示意卡片：装饰用，展示打卡后的样子 */}
          <div className="relative mt-7 rounded-2xl border border-white/25 bg-white/15 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-xs text-white/80">
              <span>今日打卡示意</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5">连续 7 天</span>
            </div>
            <ul className="mt-3 space-y-2 text-xs">
              <li className="flex items-center justify-between rounded-lg bg-white/15 px-3 py-2">
                <span>每天喝 8 杯水</span>
                <span className="flex items-center gap-1 text-emerald-100">
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  已打卡
                </span>
              </li>
              <li className="flex items-center justify-between rounded-lg bg-white/15 px-3 py-2">
                <span>阅读 20 分钟</span>
                <span className="flex items-center gap-1 text-emerald-100">
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  已打卡
                </span>
              </li>
              <li className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-white/75">
                <span>运动 30 分钟</span>
                <span>待打卡</span>
              </li>
            </ul>
          </div>

          <ul className="relative mt-7 space-y-3">
            {steps.map((step) => (
              <li key={step.num} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">
                  {step.num}
                </span>
                <div>
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-xs text-white/75">{step.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* 右侧登录表单 */}
        <section className="flex flex-col justify-center p-8 sm:p-10">
          <h2 className="text-xl font-semibold text-slate-900">欢迎回来</h2>
          <p className="mt-1 text-sm text-slate-500">
            输入注册时使用的邮箱和密码登录
          </p>

          <form action={formAction} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                邮箱
              </label>
              <div className="relative mt-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m3 7 9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
              <p className="mt-1 text-xs text-slate-400">提示：填写注册时使用的完整邮箱地址</p>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                密码
              </label>
              <div className="relative mt-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="current-password"
                  placeholder="至少 6 位"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
              <p className="mt-1 text-xs text-slate-400">提示：密码至少 6 位，区分大小写</p>
            </div>

            {state?.error && (
              <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
                <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span>{state.error}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  登录中...
                </>
              ) : (
                "登录"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            还没有账号？{" "}
            <Link href="/register" className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700">
              去注册
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
