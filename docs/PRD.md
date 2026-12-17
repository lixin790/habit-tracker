# 习惯打卡系统 PRD（MVP 蓝图）

## 1. 项目背景与目标
一个面向个人的轻量习惯打卡 Web 应用。用户注册登录后，可创建想坚持的习惯，每日打卡/取消打卡，并在看板查看个人习惯列表、总打卡次数与当前连续打卡天数。

**唯一目标**：跑通「认证 → 习惯管理 → 每日打卡 → 数据看板」的最小闭环，并保证用户间数据隔离。

## 2. 范围（MVP）

### 2.1 用户模块
- 邮箱 + 密码注册（Supabase Auth）
- 邮箱 + 密码登录
- 登出
- 未登录访问看板自动跳转登录页；已登录访问登录/注册页自动跳转看板

### 2.2 习惯管理
- 新增习惯：必填「名称」（1~50 字符）、「目标频率」（如：每天 / 每周 N 次，简化为文本或枚举）
- 删除习惯（同时删除其打卡记录）
- 展示个人习惯列表

### 2.3 打卡功能
- 每个习惯每天最多打卡一次（同一习惯同一天唯一）
- 可取消当日打卡
- 打卡日期以用户本地日期 `YYYY-MM-DD` 记录

### 2.4 看板统计
- 个人习惯列表（含每个习惯「今日是否已打卡」、当前连续打卡天数）
- 总打卡次数（当前用户所有习惯的打卡记录总数）
- 当前连续打卡天数：取所有习惯中「连续打卡天数」的最大值（以今天或昨天为终点向前连续计数；今日未打卡但昨天有打卡时，连续天数仍保留）

## 3. 不在范围内（明确不做）
短信登录、第三方登录、移动端独立 App、复杂动画、数据导出、管理员后台、社交、分享、排行榜、付费、通知/提醒。

## 4. 页面与路由

| 路由 | 说明 | 访问权限 |
|---|---|---|
| `/` | 入口页：登录/注册入口 | 公开 |
| `/login` | 邮箱密码登录 | 未登录可访问；已登录跳转 `/dashboard` |
| `/register` | 邮箱密码注册 | 同上 |
| `/dashboard` | 看板：统计、新增习惯、习惯列表、打卡/取消、删除 | 仅登录用户 |

## 5. 数据模型

### `habits`
| 字段 | 类型 | 约束 |
|---|---|---|
| `id` | uuid | PK, default gen_random_uuid() |
| `user_id` | uuid | NOT NULL, FK → auth.users(id) ON DELETE CASCADE |
| `name` | text | NOT NULL, 长度 1~50 |
| `target_frequency` | text | NOT NULL, default 'daily'（如 daily / weekly） |
| `created_at` | timestamptz | NOT NULL, default now() |

### `check_ins`
| 字段 | 类型 | 约束 |
|---|---|---|
| `id` | uuid | PK, default gen_random_uuid() |
| `habit_id` | uuid | NOT NULL, FK → habits(id) ON DELETE CASCADE |
| `user_id` | uuid | NOT NULL, FK → auth.users(id) ON DELETE CASCADE |
| `check_date` | date | NOT NULL, default current_date |
| `created_at` | timestamptz | NOT NULL, default now() |
| 唯一约束 | `(habit_id, check_date)` | 防止重复打卡 |

索引：`habits(user_id)`、`check_ins(user_id)`、`check_ins(habit_id, check_date)`。

## 6. RLS 权限策略
两张表均启用 RLS，默认拒绝所有访问，仅允许：
- `habits`：select / insert / update / delete 仅限 `auth.uid() = user_id`
- `check_ins`：select / insert / update / delete 仅限 `auth.uid() = user_id`
- insert 时 `with check` 强制 `user_id = auth.uid()`，防止伪造他人数据

验证方式：创建用户 A、B，使用 A 的会话尝试查询/写入 B 的数据，应返回空/被拒绝。

## 7. 技术方案
- 前端：Next.js 15 App Router + TypeScript + Tailwind CSS
- 后端：Supabase（Auth + Postgres + RLS），`@supabase/ssr` 管理 Cookie 会话
- 写操作使用 Server Actions；路由保护使用 `middleware.ts`
- 环境变量：`NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`（`.env.local` 不入库，提供 `.env.example`）

## 8. 验收清单
1. 可注册、登录、登出；刷新后会话保持
2. 可新增并入库习惯、可删除习惯
3. 可每日打卡、取消打卡；重复打卡不产生重复记录
4. 看板显示习惯列表、总打卡次数、当前连续打卡天数
5. 用户 A 无法读取或修改用户 B 的数据（RLS 生效）
6. 无任何范围外功能

## 9. 里程碑（对齐作业 5 阶段）
1. 阶段 1：PRD 蓝图、Git 初始化、静态前端页面
2. 阶段 2：Supabase 建表、RLS、环境变量、注册登录、新增习惯入库
3. 阶段 3：打卡、取消打卡、连续天数计算、RLS 权限测试
4. 阶段 4：发布（优先 GitHub + Vercel，受阻则本地运行 + 演示说明）
5. 阶段 5：代码整理 +《AI 踩坑排错总结》
