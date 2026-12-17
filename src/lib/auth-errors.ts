export function translateAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "邮箱或密码错误";
  }
  if (lower.includes("email not confirmed")) {
    return "邮箱尚未验证，请先点击邮件中的确认链接";
  }
  if (lower.includes("user already registered")) {
    return "该邮箱已注册，请直接登录";
  }
  if (lower.includes("password should be at least")) {
    return "密码长度不符合要求（至少 6 位）";
  }
  if (lower.includes("unable to validate email address")) {
    return "邮箱格式不正确";
  }
  if (lower.includes("rate limit") || lower.includes("security purposes")) {
    return "操作过于频繁，请稍后再试";
  }
  return message;
}
