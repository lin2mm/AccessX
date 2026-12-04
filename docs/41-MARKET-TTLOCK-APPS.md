# 41 · TTLock 生态的“纯软件”生意：案例、收费模式、结论

> 2026-10-31 · 桌面研究（公开网页），**不是**报价或合作确认。价格均为公开页面/第三方转述，签约前要找对方书面确认。
> 范围：不卖锁、只靠软件（App / SaaS / API / 集成）赚钱，且支持 TTLock 锁的公司。
> 相关：[42 Tuya](42-MARKET-TUYA-APPS.md) · [43 对比与建议](43-MARKET-NEXT.md) · 另一会话分支 `arena/01a0e546-accessx` 的
> `growth-playbook/02-research/ecosystem-access-feasibility.md`、`03-design/ttlock-partnership-proposal.md`、`04-case-studies/seam-360-analysis.md`。

## 0. 索引树

```
41 TTLock 纯软件生意
├── 1 TTLock 自己怎么赚钱、给第三方什么
├── 2 案例（9 类）
│   ├── A 通用门禁 SaaS（按锁/月）……………… RemoteLock
│   ├── B 智能锁 API 中间层（按设备/月）……… Seam
│   ├── C 短租 PMS 内置锁管理 ……………………… Guesty · Hostaway · SuiteOp
│   ├── D 酒店 PMS 插件（按物业/房间授权）…… Mecx-Tech（Cloudbeds）· Keylessoft · TTHotel
│   ├── E 入住/客人体验软件 ……………………………… LOXE · Charge Automation · Operto · Duve
│   ├── F 独立消费级客户端（订阅）…………………… “Smart Lock for ttlock”
│   ├── G 运营方自建（不卖软件，省成本）……… MyRentalHost
│   ├── H 开源/爱好者（免费，价格地板）……… Gladys · Home Assistant · Homey 流程
│   └── I 中国公寓 SaaS（硬件对接费 + 平台年费 + 支付费率）… 寓小二 · 水滴管家 · 云丁
├── 3 收费模式总表（9 种）
├── 4 规律与风险
└── 5 对 AccessX 的含义
```

## 1. TTLock 自己

- TTLock（深圳科技侠 / Sciener）是**给锁厂用的平台**：很多品牌的锁共用 TTLock App 和云。App 免费、没有付费档（smartlockmfg.com，2026-01）。
  酒店场景有自己的 **TTHotel**。
- 第三方接入：**TTLock 开放平台**（euopen.ttlock.com / cnopen.ttlock.com），创建开发者应用免费，需审核（几天），OAuth2 账号授权；
  有调用上限但**不公布**（错误码 30006）；控制/读状态需要网关（G2/G3/G4）或 Wi‑Fi 锁，纯蓝牙锁只能读电量和记录
  （[Gladys TTLock 集成](https://gladysassistant.com/docs/integrations/external/ttlock/) · [GitHub guim31/gladys-ttlock](https://github.com/guim31/gladys-ttlock)）。
- 结论：**“开门”本身是免费的**（TTLock App 就能做），第三方只能在“开门之外”收费：自动化、多站点、集成、合规、省人工。

## 2. 案例

### A. RemoteLock：通用门禁 SaaS（最接近 AccessX 的收费方式）
- 多户住宅、短租、商业楼的跨品牌门禁平台，75+ 国家；2023-05 起接 TTLock（Wi‑Fi PIN、MIFARE 卡、离线 ReadyPIN）；
  接 Airbnb、Guesty、Streamline、Beds24、Hostfully，有开发者 API。
- **收费：TTLock 用户“$6/锁/月起”**（[go.remotelock.com/ttlock](https://go.remotelock.com/ttlock)）。第三方评测转述有 $12/门 的企业档（未核实）。
- 限制：欧洲伙伴 Simpled 称 TTLock 接入为 beta、美国不卖，没有时间表、App/API 开门没有事件。→ TTLock 的能力边界决定了上层软件能卖什么。

### B. Seam：卖给开发者的锁 API
- “一个 API 接所有锁”，TTLock 2023-05 上线，也列有 Tuya；Connect Webview 授权；沙盒虚拟设备。
- **收费：Unit Access $5/设备/月（每设备每天 5 次操作）、High Traffic $50/设备/月、500+ 设备企业议价**
  （引自另一会话 `seam-360-analysis.md`，来源为 Seam 官方定价页）。
- 客户是软件公司（Guesty、Hostaway、Hospitable、Enso、Mews 生态应用都通过它控锁——Seam 员工在 Reddit 自述）。
- 含义：**Seam 是潜在供应商，也是潜在竞争对手**；它把“接锁”做成了按设备收费的基础设施。

### C. 短租 PMS 内置锁管理
- **Guesty Locks Manager**：40+ 品牌含 TTLock、Nuki、Schlage，算在 PMS 订阅里（[guesty.com](https://www.guesty.com/features/guesty-locks-manager/)）。
  Reddit 2023 有用户说某品牌按码收 $0.75/码（未核实）。
- **SuiteOp SuiteConnect**：叠在 PMS 上的运营层，50+ 锁品牌 × 150+ PMS（[suiteop.com](https://suiteop.com/blog/vacation-rental-software-smart-lock-integration)）。
- 含义：锁管理是**功能**，不是单独的产品；钱在 PMS 订阅（按房源）里。

### D. 酒店 PMS 插件
- **“TTLock by Mecx-Tech”（Cloudbeds 应用市场）**：按物业授权，价格按房间数由销售报价；用 TTLock/TTHotel 账号，房间 ↔ 锁 ID 映射；
  **一个 TTLock 账号只能接一个 PMS**。
- **Keylessoft**（基于 TTLock）与 MiniHotel 原生对接；Mews 通过 RemoteLock 或 TTHotel（hotel-software.io，2026-03）。
- 含义：小型集成商靠“**一个 PMS × 一个锁平台**”的窄插件也能活，收费按物业/房间。

### E. 入住与客人体验软件
- LOXE（Cloudbeds 生态）支持 TTLock；Charge Automation 支持 RemoteLock 与 TTLock；Operto、Duve 类似。
- 收费在整体订阅（按房源/按预订），锁码自动发放是卖点之一。

### F. 独立消费级客户端（订阅）
- **“Smart Lock for ttlock”**（App Store，2025-12）：第三方客户端，用官方 Sciener API；**开锁、电子钥匙、密码、指纹、多套房都要订阅**，
  只有浏览免费；注明“与 TTLock 无关”。
- 风险：官方 App 免费，用户会觉得“被收费”；依赖 API 审核；品牌名侵权风险。**不建议 AccessX 走这条路。**

### G. 运营方自建：MyRentalHost（西班牙短租托管）
- 用 **TTLock + Tuya Wi‑Fi 模块**，开放 API 直接接自己的 PMS：订房自动生成码、取消即失效、审计每次进门。
  安装均价 **€110**、回本 **3–5 个月**、进门问题 **−70%**、Airbnb 评分 **+0.2**（自报数据，[myrentalhost.com](https://myrentalhost.com/en/guias/cerraduras-inteligentes-alquiler-turistico)）。
- 含义：有技术能力的运营方会**自己做**；我们的客户应是没有开发能力、但有多站点/合规需求的组织。

### H. 开源与爱好者
- Gladys（免费开源 TTLock 集成）、Home Assistant 社区集成、Homey 用 HTTP 流程卡自己接。
- 含义：个人/家庭场景的价格地板是 **$0**。

### I. 中国公寓 SaaS（通通锁在国内公寓很常见；以下系统是否都接通通锁**未逐一核实**）
- **寓小二**：支付通道 3‰；平台年费 300 间以下免费、300–2000 间 ¥2,000–17,000/年；**智能硬件对接费 ¥800/类设备**；
  短信/实名/电子签按次；定制 App 2 万+（知乎 2020，数据较旧）。
- **水滴管家**：¥8,900/年不限房源；**云丁**（锁厂）：只收支付费率 6‰，软件免费送。
- 含义：国内软件单价低，靠**支付分账、增值按次费、对接费**赚钱；锁厂会把软件免费送。

## 3. 收费模式总表

| # | 模式 | 代表 | 价格锚点 | 适合 AccessX？ |
|---|---|---|---|---|
| 1 | 按锁/门 每月 | RemoteLock | $6/锁/月起 | ✅ 主模式（办公室按门计费最好理解） |
| 2 | 按设备 API | Seam | $5–50/设备/月 | ⚠️ 只在做平台/开发者版时 |
| 3 | 含在 PMS 订阅里 | Guesty | 按房源 | ❌ 我们不是 PMS |
| 4 | 按物业/房间授权 | Mecx-Tech | 销售报价 | ⚠️ 酒店场景才用 |
| 5 | 按预订/按码 | 部分 PMS | ~$0.75/码（未核实） | ❌ 办公室没有“预订” |
| 6 | 消费者订阅 | Smart Lock for ttlock | 订阅解锁基础功能 | ❌ 口碑与平台风险 |
| 7 | 一次性对接费 | 寓小二 | ¥800/类设备 | ✅ 可作“安装/迁移服务费” |
| 8 | 支付/增值按次 | 寓小二、水滴 | 3–6‰、短信按条 | ⚠️ 短信已按月计量（R10） |
| 9 | 实施服务 | 集成商 | 项目价 | ✅ 45 分钟安装包可以收费 |

## 4. 规律与风险

1. **基础开门免费**（TTLock App 免费）。能收费的是：自动发码/收码、多站点、审计与合规、和 HR/日历/PMS 打通、省人工。
2. **主流价格锚点 $5–12/门/月**（RemoteLock $6 起；Latch $7–12、SmartRent $13–34——见另一会话案例库）。
3. **平台风险高**：开放平台要审核、限额不公布、一账号一 PMS、部分功能 beta；TTLock 可以随时改条款。合同和产品都要留退路（多厂商：已有 Nuki）。
4. **短租/酒店是红海**（RemoteLock、Guesty、SuiteOp、Operto…），**企业办公室**的“身份治理式门禁”（SCIM 离职撤码、四眼审批、访问复核、防篡改审计）几乎没人做在 TTLock 上。
5. 有开发能力的大客户会自建（MyRentalHost）；小客户要“装上就能用”。

## 5. 对 AccessX 的含义

- AccessX 已经具备 RemoteLock 级别的能力（每租户接自己的 TTLock、按时间表发码、访客、报警），**另外**有 SCIM/OIDC、四眼、访问复核、审计锚点——
  这些是办公室/合规客户愿意多付钱的部分。
- 建议定价起点（待试点验证）：**$4–6/门/月**，≤3 门免费；安装服务一次性收费；**欠费不锁门**（已是设计原则）。
- 具体建议见 [43](43-MARKET-NEXT.md)。
