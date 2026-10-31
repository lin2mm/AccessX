# 93 · 会话总索引（GitHub 分支 · 工作区 · 对话）

> 生成：2026-10-31（R24 之后的问答阶段）。本页是“从哪里找什么”的总入口；细节以各文件为准。
> 相关：[00-INDEX](00-INDEX.md)（文档编号规则）· [90-ROUNDS](90-ROUNDS.md)（每轮总表）· [91-ROADMAP](91-ROADMAP.md) · [92-AUTONOMY](92-AUTONOMY.md)

## 0. 一句话现状

- 代码：R1–R24 全部完成并推送，CI 绿；**PR #1 未合并**（合并到 `main` = Cloudflare 自动上线）。
- 卡点：只剩**人工步骤**（Cloudflare 控制台设置 → D1 权限 → 运行时密钥 → 合并 PR #1 → 一起看第一次构建日志 → 打 `v1.0-pilot` 版本）。
- 已提议、待你回复：R25（安装按钮 + 带截图的帮助页），建议在上线之后做。
- 本次新增：TTLock / Tuya “纯软件（不卖锁）”生意的案例与收费模式研究 → [41](41-MARKET-TTLOCK-APPS.md) · [42](42-MARKET-TUYA-APPS.md) · [43](43-MARKET-NEXT.md)。

## 1. GitHub 索引树

```
lin2mm/AccessX（私有仓库）
├── main ............................ 62593c3（10-03）= b74185b + AccessX/REPO_STRUCTURE.md
│   └── 生产分支：Cloudflare Workers Builds 监听它；合并 = 上线
├── arena/01a0de29-accessx ........... 本会话分支，a720f18 起，领先 main 88 个提交
│   ├── R1–R12（09-27 00:58–16:27）  未加前缀的提交，见 90-ROUNDS 表
│   ├── R13–R24（09-27 16:30–21:40） 提交以 “RNN:” 开头（git log --grep '^R17:'）
│   ├── a50e7ec  92-AUTONOMY：第 11 次重置
│   ├── a720f18  （10-03，不是本会话做的）新增根目录 INDEX_TREE.md（中文仓库树）
│   ├── 7e57ccc  docs: 93 会话索引 + 41/42/43 市场研究（CI 红：见下一行）
│   ├── bc6c68c  fix: 测试里写死的日期 2026-10-20 过期 → 运行时计算；CI 加每周定时运行（本地绿，CI 红一次，原因未明）
│   └── 39cab4c  ci: 失败测试 → 注解（API 可读）；CI 绿（推送 + PR）
├── arena/01a0e546-accessx ........... 另一个 Arena 会话（09-28），领先 main 3 个提交
│   └── growth-playbook/（86 个文件：增长、GTM、Seam/TTLock 合作、案例库、收入模型）
│       只改文档，没有改 App 代码；本仓库不合并它，41–43 引用了其中的结论
├── PR #1  arena/01a0de29-accessx → main   OPEN · MERGEABLE CLEAN · 0 条评论
│   └── 标题“AccessX v1.0-pilot (R1–R24)…”；正文里“85 commits”已过时（现为 88+）
├── Actions：ci.yml（npm ci → 隔离门 → npm test → Worker 打包演练 → doctor）每次推送都绿
├── 检查套件：cloudflare-workers-and-pages / supabase / cursor 一直 queued、0 次运行
│   └── 说明 Cloudflare 还没有真正跑过构建（控制台设置未完成）
└── Tags / Releases：无（合并后再建 v1.0-pilot）
```

> 注意：`main` 在 10-03 多了一个提交（只加一个说明文件，不冲突）。如果当时 Cloudflare 构建已开启，它会尝试部署**旧代码**；
> 从 GitHub 看不到任何构建记录，所以大概率没有开启。合并 PR #1 前请在 Cloudflare 控制台 → Deployments 看一眼。

## 2. 工作区索引树（`/home/user/AccessX`，本分支）

```
AccessX/
├── README.md · CHANGELOG.md（R1–R22, v1.0-pilot）· INDEX_TREE.md（10-03 外部生成，大体准确，列有已删除的 acl.js）
├── package.json · package-lock.json · wrangler.jsonc（accessx-demo；D1 无 id；DO；限流；cron */15；keep_vars）
├── worker.js（Cloudflare 入口）· server.js（Node 入口）
├── *-core.js（两种运行时共用的业务逻辑，53 个根目录 JS 之一）
│   ├── 身份/权限：auth-core · oidc-core · scim-core · rbac-core · signup-core · onboarding-core
│   ├── 判定/下发：policy-core · compiler-core · credentials-core · reconcile-core
│   ├── 审计：audit-core · audit-anchor-core · reports-core · review-core（访问复核）
│   ├── 访客/前台：visitors-core · kiosk-core · calendar-core（日历邀请 → 预登记）
│   ├── 锁：lock-events-core · lock-health-core · vendor-*.js · ttlock.js · nuki.js · drivers/
│   ├── 商业：billing-core（Stripe 计量、阶段通知）
│   └── api-core.js（282 KB，所有路由）
├── public/（PWA 前端）
│   ├── 8 个页面：index · signup · checkout · invite · kiosk · calendar · evidence · visitors-print
│   ├── app.js（93 KB）· i18n.js + i18n-zh.js（中英文）· qr.js · review.js
│   ├── manifest.json（standalone，只有 SVG 图标）· sw.js（axess-v29）· _headers（CSP）
│   └── 缺：安装按钮、帮助页、截图、PNG 图标 → R25 提议
├── migrations/  0001–0025（已发布的不改；SCHEMA_VERSION = 0025_access_review）
├── test/        48 个测试文件（全套 304/304）
├── scripts/     8 个运维命令：cf-deploy.js（Git 部署：解析 D1 → 迁移 → 部署 → 健康检查）· doctor.js · backup.js …
├── support/     14 个本地工具：agent-recover.sh（重置恢复）· smoke-fresh.sh · 隔离门 …
├── store/       7 个存储适配
├── data/        演示数据
├── .github/workflows/ci.yml
└── docs/
    ├── 00-INDEX（编号规则）· 01-ARCHITECTURE
    ├── 10-PILOT · 11-OFFICE-SETUP · 12-GO-LIVE · 13-CLOUDFLARE-GIT-DEPLOY（你上线时照着做）
    ├── 20-PREREGISTRATION · 21-SIGNUP · 22-KIOSK · 23-CALENDAR · 24-ACCESS-REVIEW · 25-NUKI · 26-I18N
    ├── 30-SECURITY-TESTING
    ├── 40-BILLING · 41-MARKET-TTLOCK-APPS（新）· 42-MARKET-TUYA-APPS（新）· 43-MARKET-NEXT（新）
    ├── 90-ROUNDS · 91-ROADMAP · 92-AUTONOMY · 93-SESSION-INDEX（本页）
    └── rounds/ R13 … R24（每轮完整报告）
```

## 3. 对话时间线索引树

```
会话（2026-09-27 起，悉尼时间）
├── 第一阶段：建产品（09-27 00:58–21:40，24 轮）
│   ├── R1   时间表/权限/策略引擎/防篡改审计/XSS+CSP
│   ├── R2   多租户关系库；Node 与 Worker 共用 API 核心
│   ├── R3   Cookie+CSRF · OIDC · SCIM（离职即撤码）· 跨租户隔离门
│   │   （夜间暂停 9 小时 51 分）
│   ├── R4   每租户自己的 TTLock · 审计锚点 · 四眼审批 · Slack/Teams 告警
│   ├── R5   邮件告警 + 重试 ── R6 时区标注 ── R7 快照缓存（1 万人+）
│   ├── R8   访客限时码 ── R9 延迟生效码/短信/每日摘要 ── R10 锁报警/自助签出/试点手册
│   ├── R11  访客预登记 · 电池预警 · 回调沉默检测 · 45 分钟办公室安装包
│   ├── R12  规则编辑器 · 修复越权 · security.txt · Stripe
│   ├── R13  站点范围门 · 计费运维       ← 你要求：每轮文档 + 路线图 + 编号命名
│   ├── R14  上线自检 doctor · 修匿名只读默认值
│   ├── R15  自助开通 ── R16 前台平板 ── R17 日历邀请 ── R18 访问复核
│   ├── R19  第二家锁厂 Nuki ── R20 规模与成本（$5 可撑 70–120 租户）
│   ├── R21  中英文界面                   ← 你要求：92-AUTONOMY 错误与规范 + 自评
│   ├── R22  试点冻结 · 修点击劫持        ← 你更正：GitHub 已连 Cloudflare
│   ├── R23  GitHub → Cloudflare 自动部署准备 · 开 PR #1
│   └── R24  部署脚本对照 wrangler 4.141 源码核实
├── 第二阶段：等上线（09-27 21:49 起）
│   ├── “全部按你建议继续” → 不加功能；你做控制台；我等第一次构建日志
│   ├── “去跑个步，回来一起操作 Cloudflare” → 准备清单与步骤顺序（待开始）
│   ├── 问答：令牌/额度、Arena 是什么、怎么联系（无代码改动）
│   ├── 问答：有没有带截图的帮助手册、一键安装按钮？→ 都没有；提议 R25（待回复）
│   └── 本次（10-31）：会话总结 + 索引树；TTLock/Tuya 纯软件生意研究；更多建议
└── 期间外部变化（不是本会话做的）
    ├── 09-28 另一会话分支 arena/01a0e546-accessx：growth-playbook 86 个文件
    └── 10-03 本分支 INDEX_TREE.md；main 加 AccessX/REPO_STRUCTURE.md
```

## 4. 待办（按顺序）

| # | 事项 | 谁 | 依据 |
|---|---|---|---|
| 1 | Cloudflare 控制台：构建设置（main / `npm ci` / `npm run deploy`）| 你（我陪同） | 13 §2 |
| 2 | 给 “Workers Builds” 令牌加 **Account · D1 · Edit** | 你 | 13 §2 |
| 3 | `D1_LOCATION`、运行时密钥（ADMIN_TOKEN、SECRETS_KEY 离线备份、PLATFORM_TOKEN、PUBLIC_URL、SECURITY_CONTACT）| 你 | 13 §2 |
| 4 | 合并 PR #1（merge commit），把构建日志发我；找 `[deploy] healthy:` | 你 → 我 | 13 §3 |
| 5 | `gh release create v1.0-pilot --target main` | 我 | 合并后 |
| 6 | R25 安装按钮 + 帮助页（截图自动生成）| 我 | 待你说“做 R25” |
| 7 | 市场方向决定（见 43 §4 的三个选项）| 你 | 本次新增 |

## 5. 关键数字

套件 304/304（10-31 修好过期日期后重新验证）· cf-deploy 11/11 · 隔离门 3,502 请求 / 128 路由 / 0 泄漏 · 冒烟 36/36 · 迁移 25 · Worker 包 685 KiB ·
成本 $5/月固定到约 70–120 租户，之后约 $0.07/租户/月 · 沙盒重置 13 次，未丢代码。
