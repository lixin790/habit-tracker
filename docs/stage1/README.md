# 阶段 1 静态页面快照

本目录是从 Git 提交 `ca726f5 feat(stage1): init Next.js project, PRD blueprint and static pages` 导出的阶段 1 页面归档，仅用于作业交付留档，不参与项目运行与构建。

包含文件（均为阶段 1 原始静态版本）：

- `src/app/page.tsx`：入口页（登录/注册入口）
- `src/app/login/page.tsx`：登录页静态表单（按钮禁用占位）
- `src/app/register/page.tsx`：注册页静态表单（按钮禁用占位）
- `src/app/dashboard/page.tsx`：看板静态骨架（统计卡片、新增习惯表单、示例习惯列表）
- `src/app/layout.tsx`、`src/app/globals.css`：根布局与全局样式

对应 PRD 蓝图见 [`../PRD.md`](../PRD.md)。

> 说明：阶段 2/3 已将 `src/app/` 下同名页面升级为接入 Supabase 的真实功能页；阶段 1 原始代码以本目录快照和提交 `ca726f5` 为准。
