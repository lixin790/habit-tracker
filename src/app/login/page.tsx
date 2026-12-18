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
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-indigo-50 to-emerald-50 p-4 sm:p-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg md:grid-cols-2">
        {/* 左侧品牌与流程提示 */}
        <aside className="relative flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-blue-600 to-emerald-500 p-8 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/10" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-lg font-semibold">习惯打卡系统</span>
            </div>
            <h1 className="mt-6 text-2xl font-bold leading-snug">
              每天坚持一点点，
              <br />
              让好习惯看得见。
            </h1>
            <p className="mt-2 text-sm text-white/80">
              登录后即可管理习惯、记录每日打卡、查看总打卡次数与连续天数。
            </p>
          </div>
          <ul className="relative mt-8 space-y-4">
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
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <p className="mt-1 text-xs text-slate-400">提示：填写注册时使用的完整邮箱地址</p>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                密码
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                autoComplete="current-password"
                placeholder="至少 6 位"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <p className="mt-1 text-xs text-slate-400">提示：密码至少 6 位，区分大小写</p>
            </div>

            {state?.error && (
              <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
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
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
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
            <Link href="/register" className="font-medium text-indigo-600 underline hover:text-indigo-700">
              去注册
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
