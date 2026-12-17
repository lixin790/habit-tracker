"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";

export type HabitFormState = { error?: string; success?: boolean } | null;

export async function addHabit(
  _prevState: HabitFormState,
  formData: FormData
): Promise<HabitFormState> {
  if (!getSupabaseEnv()) {
    return { error: "尚未配置 Supabase 环境变量，请检查 .env.local" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const frequency = String(formData.get("target_frequency") ?? "daily");

  if (!name) {
    return { error: "请输入习惯名称" };
  }
  if (name.length > 50) {
    return { error: "习惯名称不能超过 50 个字符" };
  }
  if (frequency !== "daily" && frequency !== "weekly") {
    return { error: "目标频率不合法" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase.from("habits").insert({
    user_id: user.id,
    name,
    target_frequency: frequency,
  });

  if (error) {
    return { error: `新增失败：${error.message}` };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteHabit(formData: FormData): Promise<void> {
  if (!getSupabaseEnv()) {
    redirect("/login");
  }

  const habitId = String(formData.get("habitId") ?? "");
  if (!habitId) {
    return;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  await supabase
    .from("habits")
    .delete()
    .eq("id", habitId)
    .eq("user_id", user.id);

  revalidatePath("/dashboard");
}

export async function logout(): Promise<void> {
  if (getSupabaseEnv()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}
