# AI 踩坑排错总结

本文记录习惯打卡系统开发全过程中遇到的主要报错、原因分析与解决方法，按阶段整理，便于复现与复盘。

## 总览

| # | 阶段 | 现象/报错 | 原因 | 解决方式 |
|---|---|---|---|---|
| 1 | 1 | `create-next-app` 报 `EPERM: operation not permitted, mkdir '...\AppData\Roaming\create-next-app-nodejs\Config'` | 脚手架工具尝试写入用户 AppData 配置目录，被命令沙箱拦截 | 改为手动创建 `package.json`/`tsconfig.json`/`next.config.ts`/`postcss.config.mjs`/页面文件，再执行 `npm install` |
| 2 | 2 | Supabase REST 返回 404 `PGRST205: Could not find the table 'public.habits' in the schema cache` | 项目已连通，但 `supabase/schema.sql` 尚未执行，数据库无表 | 在 Supabase 控制台 SQL Editor 执行 `supabase/schema.sql`，两张表创建后接口返回 `200 []` |
| 3 | 2 | 浏览器访问 `http://localhost:3000` 连接失败 | 之前的 `npm run dev` 冒烟验证后已停止，进程未常驻 | 重新后台启动 `npm run dev`；本地演示时保持终端窗口不关闭 |
| 4 | 3 | 构建前需重启 dev：`next build` 与 `next dev` 会争用 `.next` 目录/端口 | 开发服务器仍在运行 | 先停止 dev 服务，执行 `npm run build` 验证后再重启 `npm run dev` |
| 5 | 3 | PowerShell 5 运行含中文的 `.ps1` 报 `Unexpected token '}'` / 解析错误 | PowerShell 5 默认按 ANSI 读取无 BOM 的 UTF-8 脚本，中文字符吞掉引号 | 测试脚本改为纯 ASCII 字符串（或给脚本加 UTF-8 BOM）后正常执行 |
| 6 | 4 | `git push` 超时并提示 `info: please complete authentication in your browser...`，卡在 `git-credential-manager get` | 本机未登录 GitHub，Git Credential Manager 需要 OAuth 授权 | 在 GCM 窗口点击 `Sign in with your browser`，在 Edge 完成 GitHub 授权；沙箱内回调 `127.0.0.1:49686` 出现 `ERR_CONNECTION_REFUSED`，改为沙箱外执行 `git push` 后成功 |
| 7 | 4 | Edge 打开 `https://github.com/login/oauth/authorize` 显示 404 | 手动打开的是不带 `client_id/state/code_challenge` 参数的裸地址，缺少 OAuth 参数 | 终止卡住的 push 进程后重新执行 `git push`，由 GCM 生成带完整参数的授权 URL；在 `Confirm access` 页面输入 GitHub 密码完成 sudo 验证，回调成功后推送到 `da39bbf` |
| 8 | 4 | Vercel 用邮箱注册的账号无法直接导入 GitHub 仓库，页面提示 `Install the GitHub application for the accounts you wish to import from to continue` | Vercel 邮箱账号未绑定 GitHub 授权 | 在 Vercel New Project 页点击 Install 安装 Vercel GitHub App，选择 `Only select repositories` 仅授权 `lixin790/habit-tracker`，随后仓库出现在导入列表 |
| 9 | 4 | PowerShell `Invoke-WebRequest` 访问 Vercel 报 `Could not establish trust relationship for the SSL/TLS secure channel`；`curl.exe` 返回退出码 60 | Windows PowerShell 5 默认 TLS 协议/证书校验与 `curl.exe` 证书链问题 | 改用浏览器实测；但进一步发现真实原因见第 10 条 |
| 10 | 4 | 生产域名 `habit-tracker-blond-mu.vercel.app` 浏览器/命令行均超时；`Resolve-DnsName` 解析到 `154.83.15.20`（非 Vercel 地址） | 本地网络对 `*.vercel.app` 存在 DNS 污染，域名被解析到错误 IP；Vercel 控制台本身正常（`vercel.com` 返回 200），部署状态为 Deployed to Production | 判定为网络环境限制而非部署失败：本地演示使用 `http://localhost:3000`，线上访问需使用可访问 Vercel 的网络或绑定自定义域名；已在 README 记录 |
| 11 | 4 | 命令行自动化操作 Edge/Vercel 时出现 `STALE_OBSERVATION`、`INVALID_TARGET`、`ACTION_FAILED`（`input_restore_failed`） | 页面重渲染导致元素 ID 失效、目标按钮在视口外、窗口切换导致身份校验失败 | 每次操作前重新观察当前窗口状态，必要时先滚动页面再按当前元素 ID 点击；不重复投递状态未知的输入 |
| 12 | 4 | `git archive ca726f5 src/app \| tar -x` 报 `Damaged tar archive (bad header checksum)` | PowerShell 管道会对二进制流做文本编码转换，破坏 tar 数据 | 先 `git archive -o snapshot.tar ca726f5 src/app` 写文件，再 `tar -xf` 解压 |
| 13 | 4 | 导出阶段 1 快照后担心快照 `.tsx` 被项目类型检查扫描 | `tsconfig.json` 的 `include` 为 `**/*.ts(x)`，会包含 `docs/stage1` | `tsconfig.json` 的 `exclude` 增加 `docs/stage1`，`npx tsc --noEmit` 通过 |
| 14 | 全程 | 构建时出现 webpack 警告 `Serializing big strings (116kiB) impacts deserialization performance` | Next.js webpack 持久化缓存的性能提示，非错误 | 无需处理，不影响构建与运行 |

## 关键排错过程复盘

### 1. create-next-app 被沙箱拦截（阶段 1）

- **报错原文**：`Error: EPERM: operation not permitted, mkdir 'C:\Users\Administrator\AppData\Roaming\create-next-app-nodejs\Config'`
- **定位思路**：报错栈指向 `create-next-app` 内部的 `conf` 配置库初始化，属于环境写入权限问题，与网络、npm 源无关。
- **处理**：不依赖脚手架，手动写入最小可运行的 Next.js 15 + TypeScript + Tailwind v4 配置与页面，`npm install` 成功，随后 `npm run build` 验证通过。

### 2. Supabase 表不存在（阶段 2）

- **报错原文**：`{"code":"PGRST205","message":"Could not find the table 'public.habits' in the schema cache"}`
- **定位思路**：URL 和 anon key 已通过鉴权（能收到 PostgREST 的结构化错误），说明不是密钥问题，而是 DDL 未执行。
- **处理**：在 SQL Editor 执行 `supabase/schema.sql`；再查 `habits`、`check_ins` 均返回 `200 []`，匿名访问无数据，确认 RLS 生效。

### 3. GitHub 推送授权链路（阶段 4）

- **问题链条**：`git push` → Git Credential Manager 弹窗 `Connect to GitHub` → 浏览器 OAuth 页 `Confirm access`（sudo mode 需输入密码）→ 回调 `http://127.0.0.1:49686/?code=...` → 凭据写入 Windows 凭据管理器 → 推送成功。
- **踩坑点**：
  - 在沙箱内执行 `git push` 时，本机回环回调与出网受限，授权页出现 `ERR_CONNECTION_TIMED_OUT`、回调出现 `ERR_CONNECTION_REFUSED`；
  - 手动访问裸 `/login/oauth/authorize` 地址得到 404，必须使用 GCM 生成的带完整参数 URL；
  - 停止旧进程后重新 `git push` 触发新的授权流程，最终成功推送（远程 `master` 指向 `da39bbf`）。

### 4. Vercel 部署与线上访问（阶段 4）

- **连接 GitHub**：Vercel 账号为邮箱注册，需先安装并授权 Vercel GitHub App。按最小权限只授权 `lixin790/habit-tracker` 一个仓库。
- **配置环境变量**：在导入页 Environment Variables 中添加 `NEXT_PUBLIC_SUPABASE_URL` 与 `NEXT_PUBLIC_SUPABASE_ANON_KEY`（Production + Preview）。
- **部署结果**：`Deployed to Production in 45 seconds`，生产域名 `https://habit-tracker-blond-mu.vercel.app`。
- **线上无法直连**：`Resolve-DnsName` 返回 `154.83.15.20` 与非常规 IPv6（`face:b00c` 段），属 DNS 污染；Vercel 控制台 `vercel.com` 正常可达。结论：部署本身成功，本地网络无法直连 `*.vercel.app`，演示以本地运行或配置代理/自定义域名为准。

## 经验总结

1. **先看错误边界**：区分“代码错误 / 权限错误 / 网络错误 / 配置未执行”，例如 `PGRST205` 是表未建而不是 key 错误。
2. **沙箱环境注意**：写 AppData、回环回调、二进制管道都可能被拦截或破坏，必要时改用可控的手动步骤或写临时文件。
3. **Windows PowerShell 5 的坑**：UTF-8 中文脚本需 BOM 或纯 ASCII；`Invoke-WebRequest` 的 TLS 行为与 `curl.exe` 不同；管道传二进制会损坏数据。
4. **浏览器自动化要有状态校验**：元素 ID 随页面重渲染变化，先观察再点击，失败不盲目重放；遇到需要用户密码/隐私凭证的步骤交还用户完成。
5. **验证要分层**：静态构建（`npm run build`）→ 接口/数据库（REST + RLS）→ 浏览器端到端（登录、增删、打卡）→ 线上部署，每层留下可复查的证据。
