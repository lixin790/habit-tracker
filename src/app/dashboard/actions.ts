"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { isValidDateString } from "@/lib/streak";

export type HabitFormState = { error?: string; success?: boolean } | null;
export type CheckInResult = { error?: string };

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

export async function toggleCheckIn(
  habitId: string,
  checkDate: string,
  check: boolean
): Promise<CheckInResult> {
  if (!getSupabaseEnv()) {
    return { error: "尚未配置 Supabase 环境变量，请检查 .env.local" };
  }
  if (!habitId) {
    return { error: "习惯不存在" };
  }
  if (!isValidDateString(checkDate)) {
    return { error: "日期格式不正确" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "登录已过期，请重新登录" };
  }

  if (check) {
    const { error } = await supabase.from("check_ins").insert({
      habit_id: habitId,
      user_id: user.id,
      check_date: checkDate,
    });
    // 23505 = 唯一约束冲突，说明当天已打过卡，视为成功
    if (error && error.code !== "23505") {
      return { error: `打卡失败：${error.message}` };
    }
  } else {
    const { error } = await supabase
      .from("check_ins")
      .delete()
      .eq("habit_id", habitId)
      .eq("user_id", user.id)
      .eq("check_date", checkDate);

    if (error) {
      return { error: `取消打卡失败：${error.message}` };
    }
  }

  revalidatePath("/dashboard");
  return {};
}

export async function logout(): Promise<void> {
  if (getSupabaseEnv()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}
