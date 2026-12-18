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
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-indigo-50 to-emerald-50 p-4 sm:p-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg md:grid-cols-2">
        {/* 左侧说明 */}
        <aside className="relative flex flex-col justify-between bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-600 p-8 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/10" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-lg font-semibold">创建新账号</span>
            </div>
            <h1 className="mt-6 text-2xl font-bold leading-snug">
              开始记录你的
              <br />
              第一个好习惯。
            </h1>
            <p className="mt-2 text-sm text-white/80">
              只需一个邮箱和密码，就能拥有专属的习惯看板。
            </p>
          </div>
          <ul className="relative mt-8 space-y-3">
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
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
              <p className="mt-1 text-xs text-slate-400">提示：一个邮箱只能注册一个账号</p>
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
                autoComplete="new-password"
                placeholder="至少 6 位"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
              <p className="mt-1 text-xs text-slate-400">提示：密码至少 6 位</p>
            </div>

            {state?.error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {state.error}
              </p>
            )}
            {state?.message && (
              <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "注册中..." : "注册"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            已有账号？{" "}
            <Link href="/login" className="font-medium text-emerald-600 underline hover:text-emerald-700">
              去登录
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
