"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { translateAuthError } from "@/lib/auth-errors";

export type RegisterState = { error?: string; message?: string } | null;

export async function register(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  if (!getSupabaseEnv()) {
    return { error: "尚未配置 Supabase 环境变量，请检查 .env.local" };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "请输入邮箱和密码" };
  }
  if (password.length < 6) {
    return { error: "密码至少需要 6 位" };
  }

  const supabase = await createClient();
  const headerStore = await headers();
  const origin = headerStore.get("origin") ?? "http://localhost:3000";

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/confirm?next=/dashboard`,
    },
  });

  if (error) {
    return { error: translateAuthError(error.message) };
  }

  // 若项目关闭了邮箱确认，注册即登录
  if (data.session) {
    redirect("/dashboard");
  }

  return {
    message: "注册成功！请前往邮箱点击确认链接完成验证，然后登录。",
  };
}
