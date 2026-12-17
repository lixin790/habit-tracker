"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { translateAuthError } from "@/lib/auth-errors";

export type AuthState = { error?: string } | null;

export async function login(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  if (!getSupabaseEnv()) {
    return { error: "尚未配置 Supabase 环境变量，请检查 .env.local" };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "请输入邮箱和密码" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: translateAuthError(error.message) };
  }

  redirect("/dashboard");
}
