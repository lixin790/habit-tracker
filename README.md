# 习惯打卡系统（Habit Tracker）

一个轻量的个人习惯打卡 Web 应用，课程作业 MVP。支持邮箱注册/登录、习惯新增/删除、每日打卡/取消打卡、看板统计（总打卡次数、当前连续打卡天数），并通过 Supabase RLS 保证用户数据隔离。

## 技术栈

- **前端**：Next.js 15（App Router）+ TypeScript + Tailwind CSS v4
- **后端/数据库**：Supabase（Auth + Postgres + RLS），`@supabase/ssr` 管理 Cookie 会话
- **版本管理**：Git

## 功能范围（MVP）

1. 邮箱注册、登录、登出（Supabase Auth）
2. 新增习惯（名称、目标频率：每天/每周）、删除习惯
3. 每日打卡、取消打卡（同一习惯同一天唯一）
4. 看板：个人习惯列表、总打卡次数、当前连续打卡天数（取所有习惯中的最大值）
5. 权限隔离：`habits`、`check_ins` 两张表启用 RLS，仅本人可读写自己的数据

明确不做：短信/第三方登录、移动端 App、复杂动画、数据导出、管理员后台、社交/分享/排行榜/付费/通知。

## 目录结构

```
├── docs/
│   ├── PRD.md                 # PRD 蓝图
│   ├── 交付清单.md             # 阶段 1~5 成果物清单与验收路径
│   ├── AI踩坑排错总结.md       # 阶段 5 踩坑总结
│   └── stage1/                # 阶段 1 静态页面快照（归档，不参与构建）
├── supabase/
│   └── schema.sql             # 建表 + 索引 + RLS 策略（可重复执行）
├── src/
│   ├── app/
│   │   ├── page.tsx           # 入口页
│   │   ├── login/             # 登录页 + Server Action
│   │   ├── register/          # 注册页 + Server Action
│   │   ├── auth/confirm/      # 邮箱确认链接回调（code / token_hash）
│   │   └── dashboard/         # 看板页 + 打卡/习惯增删 Server Actions
│   ├── components/            # 新增习惯表单、看板交互组件
│   ├── lib/
│   │   ├── supabase/          # 客户端/服务端/middleware 客户端封装
│   │   ├── streak.ts          # 日期与连续打卡天数计算
│   │   ├── auth-errors.ts     # 认证错误中文提示
│   │   └── types.ts
│   └── middleware.ts          # 路由保护与会话刷新
└── .env.example               # 环境变量示例
```

## 本地运行

### 1. 环境要求

- Node.js 18.18+（开发使用 Node 26）
- npm
- 一个 Supabase 项目

### 2. 初始化数据库

登录 Supabase 控制台 → **SQL Editor** → 新建查询 → 粘贴 [`supabase/schema.sql`](supabase/schema.sql) 全部内容 → Run。

执行后可在 **Table Editor** 看到 `habits`、`check_ins`，在 **Authentication → Policies** 看到两张表各自的 4 条策略（共 8 条）。

### 3. 配置环境变量

复制 `.env.example` 为 `.env.local`，填入 Supabase 项目配置（Project Settings → API）：

```env
NEXT_PUBLIC_SUPABASE_URL=https://<你的项目>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<你的 anon / publishable key>
```

> 只需要 anon/publishable key，**不要**在前端使用 service_role key。

### 4. 启动

```bash
npm install
npm run dev
```

打开 http://localhost:3000 。

## 数据库与 RLS 说明

- `public.habits`：`id`、`user_id`（FK → auth.users，级联删除）、`name`（1~50 字符）、`target_frequency`（`daily` / `weekly`）、`created_at`
- `public.check_ins`：`id`、`habit_id`（FK → habits，级联删除）、`user_id`（FK → auth.users，级联删除）、`check_date`（date）、`created_at`，唯一约束 `(habit_id, check_date)`
- 两张表均启用 RLS，策略统一为 `auth.uid() = user_id`；
  - `check_ins` 的 INSERT 额外校验 `habit_id` 必须属于当前用户；
  - INSERT 使用 `with check`，防止伪造 `user_id` 写入他人数据。

## 部署（路线 A：GitHub + Vercel）

- GitHub 仓库：<https://github.com/lixin790/habit-tracker>
- Vercel 生产地址：<https://habit-tracker-blond-mu.vercel.app>
  （Vercel 控制台显示 Deployed to Production，构建耗时约 45 秒）

### 部署步骤（已执行）

1. Vercel 使用 GitHub 账号连接 GitHub App（仅授权 `lixin790/habit-tracker` 一个仓库）
2. 导入仓库，Project Name 为 `habit-tracker`，Framework Preset 自动识别为 Next.js
3. 在 **Environment Variables** 中配置（Production 与 Preview）：
   - `NEXT_PUBLIC_SUPABASE_URL=https://rqcdocxfuukyimmkiifd.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable key>`
4. 点击 **Create Project → Deploy**，构建成功
5. （可选）在 Supabase 控制台 → **Authentication → URL Configuration**：
   - Site URL 填 `https://habit-tracker-blond-mu.vercel.app`
   - Redirect URLs 添加 `https://habit-tracker-blond-mu.vercel.app/auth/confirm`
   （邮箱确认开启时用于确认链接回跳；当前项目关闭了 Confirm email，不影响登录）

### 访问说明

本机网络下 `*.vercel.app` 域名存在 DNS 污染（解析到非 Vercel 地址`154.83.15.20`），直接访问会超时。
- 本地演示请使用 `npm run dev` 打开 `http://localhost:3000`（功能完全一致）
- 需要访问线上地址时，请使用可访问 Vercel 的网络/代理，或在 Vercel 项目设置中绑定自定义域名

## 演示说明（本地 / 录屏用）

1. 启动 `npm run dev`，打开 `http://localhost:3000`
2. 点「注册新账号」→ 输入邮箱与密码（至少 6 位）→ 注册成功后自动进入看板
3. 在「新增习惯」输入名称（如「每天阅读 20 分钟」），选择频率「每天」，点击「添加」→ 列表出现该习惯
4. 点击该习惯的「打卡」→ 按钮变为「取消打卡」，总打卡次数 +1、连续打卡天数 +1（下一秒即更新）
5. 点击「取消打卡」→ 数据回退
6. 点击「删除」→ 该习惯及其打卡记录一并删除
7. 点击「退出登录」→ 回到登录页；此时直接访问 `/dashboard` 会被重定向到 `/login`
8. 权限隔离演示：用第二个邮箱注册账号 B，登录后看不到账号 A 的任何习惯与打卡数据

## Git 提交记录说明

| 提交 | 阶段 | 内容 |
|---|---|---|
| `ca726f5` | 阶段 1 | 初始化项目、PRD 蓝图、静态页面 |
| `7f3c956` | 阶段 2 | Supabase 建表与 RLS、邮箱认证、习惯新增/删除 |
| `da39bbf` | 阶段 3 | 打卡/取消打卡、连续天数计算、RLS 权限测试 |
| `dd46891` | 阶段 4 | README（本地运行、RLS、部署与演示说明） |
| `85ad9b0` | 阶段 4 | 记录 GitHub / Vercel 部署地址与访问说明 |
| `242a5d9` | 阶段 4 补充 | 导出阶段 1 静态页面快照到 `docs/stage1/` |
| `b9bad43` | 阶段 5 | 代码整理（移除未使用的浏览器端 Supabase 客户端）、[《AI 踩坑排错总结》](docs/AI踩坑排错总结.md) |
