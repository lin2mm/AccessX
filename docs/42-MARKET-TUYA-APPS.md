# 42 · Tuya（涂鸦）生态的“纯软件”生意：案例、收费模式、结论

> 2026-10-31 · 桌面研究（公开网页），**不是**报价。Tuya 各页面的额度/价格有版本差异，签约前以书面报价为准。
> 范围：不卖设备、只靠软件赚钱，且支持 Tuya / Smart Life 设备的公司与产品。
> 相关：[41 TTLock](41-MARKET-TTLOCK-APPS.md) · [43 对比与建议](43-MARKET-NEXT.md)

## 0. 索引树

```
42 Tuya 纯软件生意
├── 1 Tuya 自己怎么赚钱（2025 财报）
├── 2 第三方接入要花多少钱
├── 3 案例（8 类）
│   ├── A 第三方消费级客户端（订阅）……… “Smart Life Home App”（Tuya Premium SDK）
│   ├── B 智能家居中枢 ……………………………… Homey（被 Tuya 收回 API 的教训）
│   ├── C 开源中枢 + 云订阅 ………………… Home Assistant（官方 Tuya 集成）
│   ├── D 自动化平台 ……………………………… IFTTT（2020 收费风波）· eWeLink 转嫁
│   ├── E HomeKit 桥接 ………………………… AddToHomeKit · Homebridge/HOOBS
│   ├── F 短租软件 …………………………………… Hospitable/Hostaway（用户在求接入）· Seam · MyRentalHost
│   ├── G 锁厂方案中的软件 ……………… Tuya 门锁方案（云端一次性费）
│   └── H 本地开源（价格地板）…………… localtuya · tuya-local
├── 4 收费模式总表
├── 5 规律与风险
└── 6 对 AccessX 的含义
```

## 1. Tuya 自己（这是最大的“纯软件”公司之一）

2025 财年（[Tuya IR，2026-03-02](https://ir.tuya.com/news-releases/news-release-details/tuya-reports-fourth-quarter-and-fiscal-2025-unaudited-financial)）：

| 业务 | 收入 | 同比 | 毛利率 |
|---|---|---|---|
| PaaS（云 + 模组，卖给品牌厂商）| $231.2M | +6.5% | 48.3% |
| **SaaS 及其他**（云软件、增值服务）| **$44.9M** | **+13.4%** | **72.5%** |
| 智能解决方案 | $45.7M | +8.9% | — |
| 合计 | $321.8M | +7.8% | 48.2% |

- 开发者 180 万+；约 290 个大客户贡献约 88% 的 PaaS 收入；循环服务收入 +37%（[Yahoo 财报会摘要](https://finance.yahoo.com/news/tuya-inc-tuya-q4-2025-070027399.html)）。
- 对终端用户：Tuya / Smart Life App **免费**，付费只在视频云存储、短信、能耗报告等增值项（Reddit r/smartlife）。
- 含义：**软件毛利（72.5%）远高于平台+模组（48%）**——这正是 Tuya 自己往 SaaS 走的原因；也意味着 Tuya 会和上层软件公司**抢同一块钱**。

## 2. 第三方接入成本（比 TTLock 贵得多）

| 路线 | 公开信息 | 来源 |
|---|---|---|
| IoT Core 试用 | 每月约 2.6 万次 API / 6.8 万条消息，**不可商用**，超额暂停 | developer.tuya.com membership-service |
| IoT Core Flagship | 每月约 2.24 亿次调用；论坛用户被报价 **约 $25,000/年** | [HA 社区 2023](https://community.home-assistant.io/t/cost-of-tuya-cloud/571623) |
| 超额（中国以外）| $3.15/百万次调用、$1.24/百万条消息 | Tuya 文档 |
| Smart Life App SDK 商用 | **首年 $5,000，续费 $2,000/年**；开发版 100 用户/每月 100 万请求（另一页写 20 用户）| Tuya App SDK 页（另一会话已核对） |
| TUYA CUBE（私有化/商业 API）| 需要付费授权，Homey 因“成本太高”放弃 | [Homey 公告](https://homey.app/en-us/news/official-support-for-tuya/) |

另外：Tuya Smart 与 Smart Life **账号互不相通**；各数据中心分开；门锁功能取决于具体方案的 DP，不同锁接口不同。

## 3. 案例

### A. 第三方消费级客户端：“Smart Life Home App”（App Store id6755416566）
- 自称 **Tuya Premium SDK 合作方**，注明“非官方、与 Tuya 无关”。统一控制、高级自动化、远程访问、实时提醒都放在订阅里。
- **价格：$4.99–12.99/月、$14.99–49.99/年、终身 $34.99–119.99、甚至 $6.99/周**（[App Store](https://apps.apple.com/us/app/smart-life-home-app/id6755416566)）。
- 差评原文意思：“说明书让下载这个 App，注册完才发现要付费”——**厂商把它当默认 App，用户被迫订阅**。
- 含义：消费者订阅能赚快钱，但口碑和 App Store 审核风险大。

### B. Homey（Athom，卖中枢硬件 + 软件订阅）
- 2024 与 Tuya 官宣合作；**Tuya 随后收回 API 访问**，要求改用付费的 TUYA CUBE，Homey 称“违约、成本太高”；2025-12 换认证方式重新上线新 App，
  并写明“能否继续工作最终取决于 Tuya 的平台与政策”（[Homey 公告](https://homey.app/en-us/news/official-support-for-tuya/) · [Homey 支持页](https://support.homey.app/hc/en-us/articles/14504423087644-Connect-Tuya-with-Homey)）。
- 含义：**Tuya 平台风险是真实发生过的**，连有正式合作的公司都被断过。

### C. Home Assistant（开源；商业公司 Nabu Casa 卖云订阅和中枢）
- 官方 Tuya 集成：2024.2 起用 Smart Life App 扫码登录，**不再需要开发者账号**（避开了 IoT Core 试用到期问题）。
- 含义：Tuya 对“大生态”给免费通道，对小开发者收高价。

### D. IFTTT（自动化平台）
- 2020 年 IFTTT 开始向合作方收费，Tuya 一度停掉 Smart Life 的 IFTTT 支持、后来达成新协议恢复；eWeLink 则把 IFTTT 变成 **$10/年**的高级版功能转嫁给用户
  （[RedFlagDeals 2020](https://forums.redflagdeals.com/tuya-smart-life-drops-ifttt-support-2371876/)）。
- 含义：集成费层层转嫁，最终由最终用户买单。

### E. HomeKit 桥接
- AddToHomeKit（免费到订阅）、Homebridge/HOOBS（$50–150 硬件或自建）把 Tuya 设备接进 Apple Home（[addtohomekit.com](https://www.addtohomekit.com/blog/tuya-homekit/)）。
- 含义：**“把封闭生态接到用户喜欢的生态”**本身就是一个可收费的小生意。

### F. 短租软件
- Hospitable 的“Tuya Smart Lock”接入需求**挂了 2 年多仍在 Backlog**；Hostaway 有捷克用户 2025 年请求 Tuya（当地 Tuya 锁最常见）
  （[Hospitable 反馈](https://feedback.hospitable.com/p/tuya-smart-lock) · [Hostaway 社区](https://support.hostaway.com/hc/en-us/community/posts/32519850631195-Tuya-SmartLocks-integration)）。
- Seam 列有 Tuya；MyRentalHost 用 TTLock + Tuya 自建（见 41 §2G）。
- 含义：**欧洲中低端市场 Tuya 锁很多，但主流软件没接**——有空档，但原因之一就是 Tuya 接入成本和条款。

### G. 锁厂方案里的软件
- Tuya 给锁厂的方案：云端**一次性收费、终身使用**，模组按设备数收费；附带短信通知、语音平台、App 代上架等增值服务（知乎 2020）。
- 含义：Tuya 的软件主要卖给**锁厂**，不是卖给锁的使用者——使用者侧的管理软件是空白，但要和 Tuya 自己的商业方案竞争。

### H. 本地开源
- localtuya、tuya-local：本地控制，免费，不依赖云（但需要设备本地密钥，有时要刷机）。价格地板 $0。

## 4. 收费模式总表

| # | 模式 | 代表 | 价格锚点 | 适合 AccessX？ |
|---|---|---|---|---|
| 1 | 消费者订阅 | Smart Life Home App | $5–13/月 | ❌ |
| 2 | 中枢硬件 + 软件 | Homey | 硬件一次性 + 订阅 | ❌ 我们不卖硬件 |
| 3 | 开源 + 云订阅 | Home Assistant / Nabu Casa | 小额月费 | ❌ |
| 4 | 集成功能付费档 | eWeLink | $10/年 | ⚠️ 可作为“高级集成”档 |
| 5 | 桥接/转换 | AddToHomeKit | 免费→订阅 | ❌ |
| 6 | 按设备 API | Seam | $5–50/设备/月 | ✅ 作为我们接 Tuya 的**供应商** |
| 7 | 平台卖给厂商 | Tuya 本身 | 一次性 + 按模组 | ❌ |

## 5. 规律与风险

1. Tuya **固定成本高**：直接商用接入约 $25k/年（Flagship 报价）或 SDK $5k 首年；小公司前期不划算。
2. **平台可收回访问**（Homey 先例）；账号与数据中心割裂；锁能力因方案而异。
3. Tuya 自己在做高毛利 SaaS（72.5%），上层软件会和它直接竞争。
4. 需求真实存在（欧洲 PMS 用户在求 Tuya 锁），但这是**短租**场景，不是我们的主场。

## 6. 对 AccessX 的含义

- **现在不直接接 Tuya。** 如果有客户需要，先走 **Seam**（$5/设备/月）：按 Flagship 约 $25k/年算，
  $25,000 ÷ 12 ÷ $5 ≈ **417 台设备**以下，走 Seam 都比直接接 Tuya 便宜（还没算开发和维护成本）。
- 我们的 `vendor-*` 接口（TTLock、Nuki 已经在用）可以加一个 Seam 适配器，一次覆盖 Tuya 和其他品牌。
- 具体排序见 [43](43-MARKET-NEXT.md)。
