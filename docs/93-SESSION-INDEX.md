# 93 · 会话总索引：对话 · 工作区 · GitHub 分支（完整版）

> 第 2 版（第 1 版 10-31）。三部分各有“总结 + 索引树”。细节以链接的文件为准。
> **跨会话 / 跨模型索引在 Notion**：[00 · AI 跨会话索引（入口）](https://app.notion.com/p/00-AI-START-HERE-42c5e938868581eab30cefdadc3a3e87) → 「AI 会话登记」表 → [本会话那一行](https://app.notion.com/p/AccessX-Arena-01a0de29-SaaS-42c5e938868581b0b176c149385c9d16)。新会话先读 Notion 入口，再读本页；两边冲突时以本仓库为准。
> 相关：[00-INDEX](00-INDEX.md)（编号规则）· [90-ROUNDS](90-ROUNDS.md)（每轮总表）· [91-ROADMAP](91-ROADMAP.md) · [92-AUTONOMY](92-AUTONOMY.md)

## 目录

```
93
├── 0 一页现状（先看这里）
├── A 对话：总结 + 索引树
│   ├── A1 总结
│   ├── A2 时间线树（R1–R24 → 等上线 → 问答 → 研究）
│   ├── A3 你定下的规则
│   └── A4 我给的建议与你的决定
├── B 工作区：总结 + 索引树
│   ├── B1 总结（规模、架构）
│   ├── B2 目录树（每个文件一行）
│   └── B3 常用命令
├── C GitHub 分支：总结 + 索引树
│   ├── C1 总结
│   ├── C2 仓库与分支树
│   ├── C3 本分支提交树（按轮）
│   ├── C4 PR / CI / 部署检查
│   └── C5 另一会话分支 growth-playbook 树
└── D 待办与风险
```

---

## 0. 一页现状

| 项 | 状态 |
|---|---|
| 产品代码 | R1–R24 全部完成；套件 307/307；冒烟 36/36；隔离门 0 泄漏 |
| 本分支 | `arena/01a0de29-accessx`，截至 `2b17932` 共 95 个提交（`git rev-list --count b74185b..HEAD`），CI 绿 |
| PR #1 | OPEN，可干净合并，**未合并**（合并 = Cloudflare 自动上线） |
| Cloudflare | 构建从未运行过（检查套件一直 queued）→ 控制台设置未做 |
| 版本 / 标签 | 无（合并后建 `v1.0-pilot`） |
| ⚠️ 仓库可见性 | **现在是公开（public）**，之前是私有。见 D 节 |
| 等你回复 | ① 一起配 Cloudflare（说“开始”）② R25 安装按钮 + 帮助页 ③ 市场方向 A/B/C |

---

## A. 对话

### A1. 总结

这是一个从零做到“可试点”的门禁 SaaS 项目：**AccessX**——不换锁（TTLock / Nuki 改装锁），给办公室和多站点组织提供
企业级门禁管理（按时间表发码、离职即撤码、四眼审批、访问复核、防篡改审计、访客与前台、中英文界面），
跑在 Cloudflare Workers + D1 上（也能用 Node 自托管）。

- **第一阶段（09-27，24 轮，约 21 小时含 10 小时夜间暂停）**：你每轮只说“继续 / 都按你建议”，我负责规划、实现、测试、推送、写报告。
  R13 起你要求每轮文档 + 路线图 + 编号命名；R21 起要求单独记录错误和自评（92-AUTONOMY）；R22 后你更正“GitHub 已连 Cloudflare”，
  于是 R23–R24 做了 Git 自动部署并开 PR #1。
- **第二阶段（R24 之后）**：不再加功能，等你做 Cloudflare 控制台设置。期间是问答：令牌/额度、Arena 是什么和怎么联系、
  有没有带截图的帮助手册和一键安装按钮（都没有 → 提议 R25）。
- **10-31**：会话总结 + TTLock / Tuya 纯软件生意研究（41/42/43）；顺带发现并修好一个过期日期导致的 CI 红。
- **本次**：三部分完整总结 + 索引树（本页第 2 版）；发现仓库已变为公开。

### A2. 时间线树

```
对话
├── 第一阶段：做产品（09-27，悉尼时间）
│   ├── R1  00:58  时间表/角色权限/站点范围；策略引擎；防篡改哈希链审计；修存储型 XSS + 严格 CSP
│   ├── R2  01:20  关系型多租户库；Node 与 Worker 共用一个 API 核心；数据库里的操作员；GDPR 友好审计
│   ├── R3  01:42  HttpOnly Cookie + CSRF；OIDC 单点登录；SCIM 2.0（HR 停用 → 当场撤码）；跨租户隔离门（CI）
│   │   ── 夜间暂停 9 小时 51 分 ──
│   ├── R4  11:58  每租户自己的 TTLock；审计锚点；域名验证 SSO；四眼审批；Slack/Teams 告警；修刷新令牌竞态
│   ├── R5  12:35  邮件告警（Resend/Postmark）+ 重试队列；TTLock 重连告警
│   ├── R6  13:18  控制台所有时间标注门所在时区
│   ├── R7  13:35  快照缓存（版本检查、触发器日志）→ 1 万人以上也快
│   ├── R8  13:54  访客：随来访结束失效的限时码；前台界面
│   ├── R9  14:10  延后生效码（TTLock 24 小时规则）；首次开门 = 到达通知；短信（Twilio）；每日摘要
│   ├── R10 15:10  锁报警（撬/强开/键盘锁定）；自助签出；短信按月计量 + 上限；试点手册
│   ├── R11 15:33  访客预登记；电池趋势；回调沉默检测；45 分钟办公室安装包；修 SSRF
│   ├── R12 16:13  规则编辑器；修越权（单站点角色可加别站点的门）；security.txt；Stripe
│   ├── R13 16:30  站点范围门（1,551 请求 + 变异验证）；计费运维      ← 你：每轮文档 + 路线图 + 编号
│   ├── R14 16:50  上线自检 npm run doctor；修“默认允许匿名只读”
│   ├── R15 17:15  自助开通（注册 → 邮件确认 → 新租户）
│   ├── R16 17:35  前台平板（配对、访客自助签到、二维码、到访须知）
│   ├── R17 18:02  日历邀请 → 访客预登记（cal-…@ 地址）
│   ├── R18 18:31  访问复核（经理按站点确认、一键移除）；锁上密码对账；批量邀请
│   ├── R19 19:11  第二家锁厂 Nuki
│   ├── R20 19:33  规模与成本：200 门 / 5,000 人 / 100 租户压测；$5/月撑约 70–120 租户
│   ├── R21 20:39  中英文界面（8 页面）                                 ← 你：92-AUTONOMY 错误记录 + 自评
│   ├── R22 21:03  按渗透测试范围自查；修点击劫持；试点冻结           ← 你更正：GitHub 已连 Cloudflare
│   ├── R23 21:18  GitHub → Cloudflare 自动部署（cf-deploy.js）；修仓库里的匿名只读设置；开 PR #1
│   └── R24 21:34  部署脚本对照 wrangler 4.141 源码核实，修 3 处弱点
├── 第二阶段：等上线
│   ├── “全部按你建议继续” → 不加新功能；你做控制台 + 密钥 + 合并；我看第一次构建日志
│   ├── 21:49 状态检查（第 11 次重置）
│   ├── “去跑个步，回来一起操作 Cloudflare” → 准备清单和步骤顺序（尚未开始）
│   ├── 问答：令牌/额度；Arena 是什么、怎么联系（help.arena.ai、Discord、X）
│   ├── 问答：有带截图的帮助手册吗？一键安装按钮？→ 都没有 → 提议 R25（尚未回复）
│   ├── 10-31：会话总结 + TTLock/Tuya 纯软件生意 + 更多建议 → 41/42/43/93
│   │   └── 顺带：修过期日期测试；CI 失败注解工具；每周定时 CI
│   └── 本次：对话 / 工作区 / GitHub 完整总结 + 索引树（93 第 2 版）
│       └── 顺带：发现仓库已公开（报告）；演示数据过期导致安全门变红（已修）
└── 期间外部变化（不是本会话做的）
    ├── 09-28 另一会话分支 arena/01a0e546-accessx（growth-playbook 86 个文件）
    ├── 10-03 本分支加 INDEX_TREE.md；main 加 AccessX/REPO_STRUCTURE.md
    └── 10-31 之后某时：仓库从私有变为公开
```

### A3. 你定下的规则（一直有效）

1. 中文回答（你中英文都用，近期是中文）。
2. 只在本分支工作，不推 `main`；合并 PR 是你的步骤。
3. 每一步都按我的建议推进，并且**每次都给更多建议**。
4. 每轮有文档、带时间的路线图、好找的编号命名（`docs/NN-TOPIC.md`、`docs/rounds/RNN-…`、提交 `RNN:`）。
5. 单独文件记录我遇到的错误、自建规范、诚实自评（`92-AUTONOMY.md`），持续更新。
6. GitHub 已连 Cloudflare：不要说“没有部署途径”；推到生产分支就会部署。

### A4. 我给的建议与你的决定

| 建议 | 你的决定 |
|---|---|
| R22 后冻结功能，先上线再试点 | 同意（“所有都按你建议继续”） |
| `main` 即生产，暂不建 staging，等第一个付费客户 | 同意 |
| 你做控制台/令牌/密钥并合并 PR #1；我读第一次构建日志 | 同意，待开始 |
| R25 安装按钮 + 帮助页，建议在上线之后 | 待回复 |
| 市场方向 A 办公室（推荐）/ B 加短租 / C 开发者接口 | 待选 |
| TTLock 主线；Tuya 有客户再经 Seam 接 | 建议中 |

---

## B. 工作区（`/home/user/AccessX`）

### B1. 总结

- **228 个受版本控制的文件**：代码约 2.8 万行（JS/HTML/SQL），文档约 5,400 行（Markdown）。
- **架构**：一个共享 API 核心 `api-core.js`，两个入口——`worker.js`（Cloudflare Workers + D1 + Durable Object）和 `server.js`（Node + 内置 SQLite）。
  业务逻辑在 `*-core.js`（纯函数，两边共用）；锁厂通过 `vendor-*` 接口接入（TTLock、Nuki、演示锁）。
- **数据**：25 个迁移（`0001`–`0025`），已发布的永不修改；多租户，每张表按租户隔离，CI 有隔离门。
- **测试**：49 个测试文件，307 个用例；`support/` 里有假 TTLock / 假 Nuki / 假 Stripe / 模拟 IdP，用来不接真设备也能完整测试。
- **前端**：`public/` 是一个 PWA（8 个页面，中英文），没有框架。缺：安装按钮、帮助页、截图、PNG 图标（R25）。

### B2. 目录树

```
AccessX/                                         228 个文件
├── 入口与配置
│   ├── worker.js ............ Cloudflare Worker 入口（D1、Durable Object 写入串行化、cron、限流）
│   ├── server.js ............ Node 自托管入口（node:sqlite）
│   ├── wrangler.jsonc ....... Worker 配置：accessx-demo；D1 无 id（部署时解析）；cron */15；keep_vars
│   ├── package.json / package-lock.json · .gitignore
│   ├── README.md · CHANGELOG.md（R1–R22，v1.0-pilot）
│   └── INDEX_TREE.md ........ 10-03 外部生成的中文仓库树（大体准确；本页为准）
├── API 核心
│   └── api-core.js（276K）... 所有路由、鉴权、租户隔离、发码、访客、复核、计费……
├── 身份与权限
│   ├── auth-core.js · cookies.js ........ 会话、HttpOnly Cookie、CSRF
│   ├── oidc-core.js ..................... OIDC 单点登录（域名验证）
│   ├── scim-core.js（32K）............... SCIM 2.0：HR 停用即撤码
│   ├── rbac-core.js ..................... 角色、自定义角色、站点范围
│   ├── signup-core.js · onboarding-core.js  自助开通、入门清单、办公室安装包
│   └── rate-limit-core.js ............... 限流
├── 判定与下发
│   ├── policy-core.js ................... 时间表、时区、节假日、谁能开哪扇门
│   ├── compiler-core.js ................. 规则编译成每把锁的码
│   ├── credentials-core.js .............. 凭证登记与复查（主人停用/删除）
│   ├── reconcile-core.js ................ 锁上实际密码与应有状态对账、DST 提醒
│   └── validate-core.js ................. 输入校验
├── 审计与合规
│   ├── audit-core.js · audit-ops.js ..... 防篡改哈希链审计、导出
│   ├── audit-anchor-core.js ............. 审计锚点
│   ├── reports-core.js .................. 撤销时长等报表
│   ├── review-core.js ................... 访问复核
│   └── backup-export-core.js ............ 备份导出
├── 访客与前台
│   ├── visitors-core.js ................. 访客、预登记、签到签出
│   ├── kiosk-core.js .................... 前台平板
│   └── calendar-core.js ................. 日历邀请 → 预登记
├── 锁
│   ├── vendor-accounts.js ............... 每租户的锁厂账号（加密保存）
│   ├── vendor-ttlock.js · vendor-ttlock-core.js · ttlock.js · md5.js   TTLock
│   ├── vendor-nuki-core.js · nuki.js .... Nuki
│   ├── vendor-demo.js ................... 演示锁
│   ├── lock-events-core.js · lock-health-core.js   开门事件、电池/离线/报警
│   └── drivers/ base · demo.driver · ttlock.driver · index（早期驱动层）
├── 通知与运维
│   ├── alerts-core.js ................... Slack/Teams/邮件告警、重试队列、每日摘要
│   ├── sms-core.js ...................... 短信与月度上限
│   ├── billing-core.js .................. Stripe 计量、阶段通知（欠费不锁门）
│   ├── doctor-core.js ................... 生产配置自检
│   ├── secrets-core.js · secrets-rotation.js   密钥加密与轮换
│   ├── dns-core.js ...................... 域名验证
│   ├── security-txt.js .................. /.well-known/security.txt
│   ├── tenant-queue.js .................. 按租户排队写
│   └── mirror.js ........................ 早期镜像
├── store/（存储层）
│   ├── repo.js（24K）· sql.js · bootstrap.js
│   ├── snapshot-cache.js · shared-wait.js   快照缓存
│   └── sqlite-node.js ................... Node 适配 + 迁移执行
├── migrations/ 0001_app_state … 0025_access_review（25 个）
│   └── 主题：多租户 0003 · 身份 0004 · 锁厂账号 0005 · 审批 0008 · 告警 0010 · 访客 0012–0018
│       · 锁健康 0019 · 计费 0020–0021 · 开通 0022 · 前台 0023 · 日历 0024 · 复核 0025
├── public/（PWA 前端，24 个文件）
│   ├── 页面：index（控制台）· signup · checkout（签出）· invite · kiosk · calendar · evidence · visitors-print
│   ├── app.js（93K）+ 各页面 *.js · qr.js · review.js
│   ├── i18n.js（翻译引擎）· i18n-zh.js（中文词典）
│   └── manifest.json · sw.js · icon.svg · _headers（CSP）
├── scripts/（npm run …，8 个）
│   ├── cf-deploy.js ..... Git 部署：解析 D1 → 远程迁移 → 部署 → 健康检查
│   ├── doctor.js ........ 生产配置检查
│   ├── backup.js · verify-audit-export.js · audit-keygen.js
│   ├── new-operator.js .. 首个操作员
│   └── ttlock-check.js · nuki-check.js   真机检查清单
├── support/（测试与本地工具，15 个）
│   ├── agent-recover.sh .. 沙盒重置后一条命令恢复
│   ├── boot.js · dev-vars.js · worker-smoke.js（Worker 冒烟 36 项）
│   ├── fake-ttlock.js · fake-nuki.js · fake-stripe.js · mock-idp.js
│   ├── load-test.js · scim-load.js · snapshot-bench.js
│   ├── i18n-coverage.js · i18n-keep.js
│   └── ci-annotate.js .... CI 失败测试 → 注解（10-31 新增）
├── test/（49 个文件，307 用例）
│   ├── 安全：isolation.fuzz · scope.fuzz · security.api · ssrf · session.api · rbac(.api/-coverage)
│   ├── 身份：oidc · sso.api · scim.api · scim.conformance · tenancy.api
│   ├── 发码/时间：passcode.api · timezone.api · dst.sydney · doorgroup-edit
│   ├── 审计：audit.api · audit-anchors.api · reports · backup-export
│   ├── 访客：visits · invites · kiosk · calendar · access-review
│   ├── 锁：ttlock · nuki · nuki-check · lock-alarms · lock-health(.api) · vendor-accounts.api
│   ├── 运维：alerts.api · sla.api · approvals.api · billing · go-live · cf-deploy · secrets-rotation.api
│   └── 其他：signup · onboarding · i18n · rate-limit · shared-wait · snapshot-cache · tenant-queue · dns-core · security-txt · seed-dates（新）
├── data/ acl.json · mirror.json（演示数据；到期日用 validToDays 相对写法）
├── .github/workflows/ci.yml   npm ci → 隔离门 → 测试 → Worker 打包演练 → doctor；每周定时
└── docs/（34 个文件）
    ├── 00 索引与编号规则 · 01 架构
    ├── 10 试点 · 11 办公室安装 · 12 上线清单 · 13 Cloudflare Git 部署（你上线照着做）
    ├── 20 预登记 · 21 自助开通 · 22 前台平板 · 23 日历 · 24 访问复核 · 25 Nuki · 26 中英文
    ├── 30 安全测试
    ├── 40 计费 · 41 TTLock 纯软件生意 · 42 Tuya 纯软件生意 · 43 对比与建议
    ├── 90 每轮总表 · 91 路线图 · 92 自主运行记录与自评 · 93 本页
    └── rounds/ R13 … R24（12 份每轮报告）
```

### B3. 常用命令

| 用途 | 命令 |
|---|---|
| 全部测试 | `TZ=UTC ACCESSX_SNAPSHOT_GUARD=1 npm test` |
| Worker 冒烟 | `bash support/smoke-fresh.sh` |
| 生产配置检查 | `npm run doctor`（`-- --url https://…` 查线上） |
| 部署演练 | `npm run deploy -- --dry-run` |
| 重置后恢复 | `bash support/agent-recover.sh` |

---

## C. GitHub（`lin2mm/AccessX`）

### C1. 总结

- 3 个分支：`main`（生产，4 个提交）、本会话分支（起点 `b74185b` 之后 95 个提交，截至 `2b17932`）、另一会话分支（领先 3 个，只有研究文档）。
- 1 个 PR（#1，本分支 → `main`，可干净合并，未合并）。0 个 issue，0 个 release/tag。
- CI（GitHub Actions）在本分支每次推送都跑；最近 3 次全绿。Cloudflare / Supabase / Cursor 的检查套件已挂上但从未运行。
- **可见性：public**（之前查的是私有）。

### C2. 仓库与分支树

```
lin2mm/AccessX（public · JavaScript + HTML）
├── main ......................... 62593c3
│   ├── c8b6b28  09-26  导入 AccessX 原型（Copilot）
│   ├── f9be7b2  09-26  修改操作需要管理员认证（Copilot）
│   ├── b74185b  09-26  Cloudflare Workers 演示部署（Copilot）← 本会话分支的起点
│   └── 62593c3  10-03  加 AccessX/REPO_STRUCTURE.md（不是本会话）
├── arena/01a0de29-accessx ....... 2b17932+ ← 本会话，截至 2b17932 共 95 个提交（见 C3）
├── arena/01a0e546-accessx ....... 9e80ec4  ← 另一会话，3 个提交（见 C5）
├── Pull requests
│   └── #1 OPEN  arena/01a0de29-accessx → main
│       “AccessX v1.0-pilot (R1–R24): merging deploys to Cloudflare” · MERGEABLE CLEAN · 0 评论
├── Actions：CI（push + pull_request + 每周定时〔合并后生效〕+ 手动）
├── 检查套件：github-actions ✅ · cloudflare-workers-and-pages ⏳ · supabase ⏳ · cursor ⏳
└── Issues 0 · Releases 0 · Tags 0
```

### C3. 本分支提交树（截至 2b17932 共 95 个 = 42 + 44 + 9）

```
b74185b（起点，= main 的第 3 个提交；前面是 Copilot 做的原型）
├── R1–R12 ............ 42 个提交（09-27 00:58–16:27，未加 RNN 前缀；对照 90-ROUNDS 表）
├── R13–R24 ........... 44 个提交（git log --grep '^R17:' 查某一轮）
│   ├── R13 ×2 · R14 ×2 · R15 ×3 · R16 ×3 · R17 ×6 · R18 ×5
│   ├── R19 ×6 · R20 ×5 · R21 ×2 · R22 ×2
│   ├── R23 ×4（5a1227a 部署脚本 … 开 PR #1）
│   └── R24 ×4（0e558cd … cf68a4d）
└── R24 之后 ........... 9 个（截至 2b17932）+ 本次
    ├── a50e7ec  09-27  92-AUTONOMY：第 11 次重置
    ├── a720f18  10-03  INDEX_TREE.md（不是本会话）
    ├── 7e57ccc  10-31  docs：93 会话索引 + 41/42/43 市场研究
    ├── bc6c68c  10-31  fix：过期日期测试 → 运行时计算；每周定时 CI
    ├── 39cab4c  10-31  ci：失败测试 → 注解
    ├── fbabbd7  10-31  docs：92/93 记录
    ├── c97d320  12 月  docs：93 第 2 版 + 92 第 14 次重置 / 仓库公开（CI 红：演示数据过期）
    ├── ed43a3c  12 月  fix：演示承包商到期日改为“建租户后 90 天”；新测试 seed-dates；隔离门失败注解
    ├── 2b17932  12-04  docs：93 同步
    └── （本次）        docs：Notion 跨会话索引链接；修正 93 里过时的提交数
```

### C4. PR / CI / 部署检查

| 检查 | 结果 |
|---|---|
| PR #1 | OPEN · CLEAN；正文已更新到 89 个提交（10-31），之后又加了几个文档/CI 提交 |
| CI 最近 | 2b17932 push ✅ · pull_request ✅ |
| CI 曾经红 | 7e57ccc（测试里写死的日期，已修）；bc6c68c（只在云端红一次，原因未查明）；c97d320（演示承包商 11-18 到期 → 安全门红，已修） |
| Cloudflare | 从未构建 → 控制台还没设置；合并前请看 Deployments 有没有 10-03 那次的部署 |

### C5. 另一会话分支 `arena/01a0e546-accessx`（只读参考，不合并）

```
growth-playbook/（86 个文件，09-28，只有研究文档，没有改 App 代码）
├── README.md · deliverables-index.md · file-register.csv
├── 01-foundations/ 4 ... 市场研究、IoT/App GTM 方法论、GitHub 免费层
├── 02-research/ 16 ..... 生态接入可行性（TTLock/Tuya/Nuki）、差评聚类、Seam 证据、ICP、SEO/ASO 关键词、TTLock 诊断 API
├── 03-design/ 8 ........ 免费/收费梯队、TTLock 合作提案 + 改装附录、软件伙伴硬件计划
├── 04-case-studies/ 13 . 变现案例库（20+）、Seam 360、竞品 360、物业运营平台基准
├── 05-system/ 40 ....... 主决策板、免费软件增长计划、潜客登记表、收入/渠道/预付出口模型（.py + .csv）
└── 90-archive/ 2 ....... 26 份停用资料的压缩包与说明
```
主线是“免费软件独立使用 + TTLock 合作谈判”；与本仓库 43 号的方向 A 不冲突（免费层 = 获客入口）。
⚠️ `05-system/free-software-prospect-register.csv` 等含 10 个真实联系人邮箱（公开网页收集，标注“未取得同意”）——仓库公开后人人可见。

---

## D. 待办与风险

| # | 事项 | 谁 | 优先级 |
|---|---|---|---|
| 1 | **确认仓库公开是否有意**。不是 → Settings → Danger Zone → Change visibility → Private | 你 | 🔴 立即 |
| 2 | 若保持公开：另一分支的联系人邮箱建议删除或改为私有仓库（隐私/反垃圾邮件法风险）；本分支已查：没有提交密钥（`.dev.vars` 未入库，未发现 Stripe/GitHub/AWS 令牌格式） | 你 | 🔴 |
| 3 | Cloudflare 控制台：构建设置 → D1 Edit 权限 → `D1_LOCATION` → 运行时密钥 | 你（我陪同） | 🟠 |
| 4 | 合并 PR #1（merge commit），发构建日志给我，找 `[deploy] healthy:` | 你 → 我 | 🟠 |
| 5 | 打 `v1.0-pilot` 版本 | 我 | 合并后 |
| 6 | R25 安装按钮 + 帮助页 | 我 | 你说“做 R25” |
| 7 | 市场方向 A/B/C；给 TTLock 发商务询问；访谈 5 个办公室管理员 | 你 | 🟡 |

**公开仓库的影响（供你判断）**：代码被看到本身不危险（安全不靠保密，密钥都在 Cloudflare 运行时密钥里），
但竞争对手能看到全部实现和路线图；`docs/30-SECURITY-TESTING.md` 里的自查结果也公开了。开源可以是策略，但应该是有意的决定，
并配上许可证（现在没有 LICENSE 文件 = 默认保留所有权利）。
