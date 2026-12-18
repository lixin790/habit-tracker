"use client";

import Link from "next/link";
import { useActionState } from "react";
import { register, type RegisterState } from "./actions";

const initialState: RegisterState = null;

const tips = [
  "使用常用的邮箱地址，方便后续找回账号",
  "密码至少 6 位，建议字母与数字组合",
  "注册完成后即可添加习惯并开始每日打卡",
];

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(register, initialState);

  return (
    <main className="bg-grid relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-indigo-50 to-emerald-50 p-4 sm:p-6">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl" />

      <div className="animate-fade-up relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-2xl shadow-emerald-100/60 backdrop-blur md:grid-cols-2">
        {/* 左侧说明 */}
        <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-600 p-8 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative">
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 shadow-inner">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-wide">创建新账号</span>
            </div>
            <h1 className="mt-6 text-2xl font-bold leading-snug">
              开始记录你的
              <br />
              第一个好习惯。
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              只需一个邮箱和密码，就能拥有专属的习惯看板。
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-white/85">
              <div className="rounded-xl border border-white/20 bg-white/10 px-2 py-3">
                <p className="text-base font-semibold text-white">1</p>
                <p className="mt-0.5">注册账号</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-2 py-3">
                <p className="text-base font-semibold text-white">2</p>
                <p className="mt-0.5">添加习惯</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-2 py-3">
                <p className="text-base font-semibold text-white">3</p>
                <p className="mt-0.5">每日打卡</p>
              </div>
            </div>
          </div>

          <ul className="relative mt-7 space-y-3">
            {tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm text-white/90">
                <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* 右侧注册表单 */}
        <section className="flex flex-col justify-center p-8 sm:p-10">
          <h2 className="text-xl font-semibold text-slate-900">注册</h2>
          <p className="mt-1 text-sm text-slate-500">填写邮箱和密码创建一个新账号</p>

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
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />
              </div>
              <p className="mt-1 text-xs text-slate-400">提示：一个邮箱只能注册一个账号</p>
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
                  autoComplete="new-password"
                  placeholder="至少 6 位"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />
              </div>
              <p className="mt-1 text-xs text-slate-400">提示：密码至少 6 位</p>
            </div>

            {state?.error && (
              <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
                {state.error}
              </p>
            )}
            {state?.message && (
              <p role="status" className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-200 transition hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "注册中..." : "注册"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            已有账号？{" "}
            <Link href="/login" className="font-medium text-emerald-600 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-700">
              去登录
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
