import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./env";

export function createClient() {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error("Supabase 环境变量未配置，请在 .env.local 中填写");
  }
  return createBrowserClient(env.url, env.anonKey);
}
