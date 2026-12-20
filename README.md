# K50 5G CPE 恶意路由器分析 · 交接与教程

> 一台 **MT7628 + ASR1903S（5G RedCap）** 的 5G CPE（项目名 **K50 / MR380R**）的完整分析记录：
> 从固件取证、行为分析，到自建 OpenWrt 固件、UniFi 风格 LuCI 界面，全部可复现。

本仓库是一份**交接文档 + 从零到一的教程**，面向接手这台设备的下一位同学。

> 说明：文中口令、SIM 卡号、设备序列号等均已脱敏（写作 `<...>` 占位），实际操作时替换为本机真实值。
> 术语按「恶意路由器分析」统一口径：**固件取证 → 行为分析 → 风险评估 → 重建替代固件**。

---

## 先选路线：只解 ICCID 锁，还是连 OpenWrt 一起刷？

> 两条线互相独立：**模组**（ASR1903S，16 MiB flash，ThreadX RTOS）管 ICCID 白名单；
> **主控**（MT7628，8/16 MiB flash）管 OpenWrt。只刷主控不修模组，SIM 仍会被模组禁用（掉卡）。

### 路线 A：只想解除 ICCID 锁（主控系统不动）

| 路线 | 做法 | 要拆机 | 状态 |
|---|---|---|---|
| **A1 编程器改 NV（推荐）** | CH341A 读模组 16 MiB flash → 把 `0x96E582` 的 `cfg` 从 `02` 改 `00`（跳过校验），或把 `0x96E000` entry0 号段改成当前卡号段 → 写回并校验 | 要（夹子/焊） | ✅ 实机验证 |
| **A2 AT 通道（不拆机）** | `AT*REGRW` 读 `06B25758`，只把第 3 字节改成 `01` → `AT+MICCIDWL="begin"` → 可选重设号段 → `AT+MICCIDWL="end"` → `AT+RESET` | 不要 | ⚠️ 记录在案，未实机验证 |
| **A3 不动模组** | 用原配 eSIM / 白名单号段内的卡，或找设备商改白名单 | 不要 | — |

- 判据：`AT+CPIN?` 持续 `READY`，`AT+MICCIDWL?` 显示 `cfg:0`（A1）或 `cfg:2` + 新号段（A2）。
- A1 地址只对 `AT_1903_V1R01_20260825 / OpenCPU 1.0.3.26060311` 这版模组固件成立。

### 路线 B：解除 ICCID 锁 + 刷 OpenWrt

1. **模组侧**：先走 A1（已验证）或 A2（不拆机），把 ICCID 锁解掉；
2. **主控侧**：
   - CH341A 整片写 **`k50_full_8M_openwrt25.12.6_final.bin`**（8 MiB 版，✅ 已验证）；16 MiB 的板子用 16M 版；
   - 或原厂 OpenWrt 14.07 里 `sysupgrade -n -F <sysupgrade.bin>`（未实机验证）；
3. **起系统后**：`network.wan.device=eth1`（5G 模组）、WiFi 配置、RAT 切换（`AT+MPSRAT`）→ 见 [docs/07](docs/07-固件使用说明.md)。

| 目标 | 走法 |
|---|---|
| 只要 ICCID 解锁 | A1（拆机、已验证）或 A2（不拆机、未验证） |
| ICCID 解锁 + OpenWrt | A1/A2 + 8M 全片镜像（已验证） |
| 不想动硬件 | A2 或 A3 |

---

## 一眼看懂

| 项目 | 值 |
|---|---|
| 路由器主控 | MediaTek MT7628（MIPS32r2，单核 580 MHz，128 MiB DDR） |
| 5G 模组 | ASR1903S（5G RedCap R17，内置 LPDDR2 32 MB，16 MiB SPI NOR，ThreadX RTOS） |
| 原厂系统 | OpenWrt 14.07（Linux 3.10.14）+ GoAhead 定制 Web，U-Boot 1.1.3 |
| 关键词 | 5G n78、USB ECM（`2c7c:6026`）+ CDC ACM（`/dev/ttyACM0`）、ICCID 白名单 |
| 新系统 | **OpenWrt 25.12.6**（Linux 6.12.112），自写 DTS / 设备定义，8M 与 16M 两版 |
| 界面 | UniFi 风格 LuCI 主题 + 实时仪表盘（数据来自 ubus/rpc） |
| 当前状态 | **8M 版已实机烧录验证**：启动 / WiFi / 5G / NAT 正常；单流 ~2 Mbps（疑似运营商限速，见 [docs/07](docs/07-固件使用说明.md)） |


---

## 界面一览

![登录页](docs/img/login.png)

![仪表盘（上）](docs/img/dashboard-top.png)

![OpenWrt 设置卡片](docs/img/dashboard-openwrt-settings.png)

（以上为 x86 QEMU 预览 VM 截图；数字来自该 VM 的真实 ubus 数据）


---

## 可引导镜像（8M 全片）

Gitee Release（CH341A 整片写入，8 MiB）：

<https://gitee.com/causemyname/k50-5gcpe-analysis/releases/download/k50-8m-v25.12.6/k50_full_8M_openwrt25.12.6_final.bin>

- SHA-256：`8ad7e6dc4a09a00f29acec2523afd35073f9a9618654814c3f6bd411c5b79b74`
- `console=ttyS0,57600n8`（K50 调试口是 uartlite 0x10000c00；原厂 3.10 内核叫 ttyS1，主线编号为 ttyS0）
- 写整片 0x0–0x7fffff，保留原 u-boot / Config / factory 前缀


---

## 目录

```
.
├── README.md                      ← 你在这
├── docs/
│   ├── 01-项目交接.md              项目全景、结论、产物、待办、交接须知
│   ├── 02-从零到一教程.md          硬件 → 取证 → 构建 → 烧录 → 验收 的完整步骤
│   ├── 03-固件分析报告.md          主控侧 / 5G 模组侧 的分析结果与行为判定
│   ├── 04-OpenWrt移植记录.md       DTS、设备定义、board.d、编译与产物
│   ├── 05-UniFi界面移植.md         LuCI 主题 + 仪表盘 + 实时数据 + 缓存注意
│   ├── 06-排障与经验.md            踩过的坑和修复办法（照着做省几小时）
│   └── 07-固件使用说明.md          8M 实机版：烧录、默认配置、5G AT、已知问题
├── openwrt/                       DTS 与源码改动（可直接打进 OpenWrt 25.12.6）
│   ├── mt7628an_k50.dtsi
│   ├── mt7628an_k50-8m.dts
│   ├── mt7628an_k50-16m.dts
│   └── k50-changes.diff
└── luci/                          UniFi 风格 LuCI 包源码
    ├── luci-theme-unifi/          登录页主题
    ├── luci-app-unifi-dashboard/  实时仪表盘（K50 Network / OpenWrt 版）
    └── README-upstream.md         另一 agent 的原始说明
```

---

## 三分钟版

**问题**：原厂固件的 5G 模组在 CP 侧做了一次 **ICCID 白名单**校验——配置只放行出厂 eSIM 的号段，
用户自己的 5G 卡被判定为「不在白名单」，于是反复掉卡（`CPIN: READY` → `+CME ERROR: 10`）。

**分析**：整机固件取证（8 MiB / 16 MiB SPI NOR 全片读取）→ 拆分区 → 主控侧 OpenWrt 14.07 脚本 →
模组侧 ThreadX RTOS 镜像 → 定位到 `iccidwl.cfg`（NV，`cfg` 位于 `0x96E582`）与白名单校验函数。

**整改**：
1. 模组侧把 NV 中的校验使能位 `cfg` 置 `0`（跳过校验），或把当前卡号段加入白名单 —— 两种方法都记录在案；
2. 主控侧换成自建 **OpenWrt 25.12.6**（两版：8M / 16M flash），保留 `u-boot / Config / factory` 分区；
3. 换一套 **UniFi 风格 LuCI 界面**，仪表盘接真实 ubus 数据。

**验证**：固件编译通过；QEMU 预览通过；**8M 版已实机烧录**：启动、WiFi、5G（n78/LTE）、NAT 均正常（见 [docs/07](docs/07-固件使用说明.md)）。

---

## 时间线

| 日期 | 事项 |
|---|---|
| 12-17 | 接手诊断：串口、OpenWrt 14.07、GPIO、USB 模组拓扑、SIM 异常现象取证 |
| 12-18 | 整片 Flash 取证（8 MiB）、分区/脚本/日志分析，确认模组功能分工 |
| 12-19 | 16 MiB 模组 Flash 取证；定位 ICCID 白名单逻辑；写入修正后的 NV 并回读校验 |
| 12-19 | 导出模组 WebUI（CMIOT_MIFI_WEB_V1.0.0）做静态演示 |
| 12-19 | 确定用 OpenWrt 25.12.6 重建，写 DTS / 设备定义 / 网络脚本，完成 8M+16M 首版编译 |
| 12-20 | 换 16 MiB 主控 Flash 后的 16M 版；16M 加 SQM、统计、ttyd、nlbwmon、UPnP、iperf3 等 |
| 12-20 | UniFi 风格 LuCI 主题 + 仪表盘移植进两个镜像；仪表盘改为 ubus/rpc 实时数据 |
| 12-20 | QEMU/KVM 预览 VM；UI 多轮修订（K50 Network / OpenWrt、双色环形图、新拓扑、OpenWrt 设置卡片） |
| 12-20 | 8M 整片烧录实机验证：修 console 为 ttyS0、修 rootfs_data 首次启动、WiFi 开启、WAN 改 eth1（5G）、测速与制式切换 |

---

## 当前状态（交接必读）

**已完成**

- 模组 NV 白名单问题定位 + 修复产物（镜像 + 回读校验）；
- OpenWrt 25.12.6 两版镜像（8M / 16M）；
- UniFi 风格 LuCI 主题 + 实时仪表盘（打进镜像，另附源码）；
- x86 QEMU 预览 VM（可重跑，见教程 §14）；
- **8M 版实机烧录验证**：启动（console=ttyS0）、jffs2 overlay、WiFi、5G（n78 / LTE 可切）、
  WAN=eth1 的 DHCP 与 NAT、DNS 全部正常（详见 [docs/07](docs/07-固件使用说明.md)）。

**待办 / 已知问题**

- 吞吐只有单流 ~2 Mbps（4 流 ~8.5 Mbps），n78 与 LTE 满格时一样 → 疑似 SIM/运营商限速，待换机对比；
- n78 室内信号弱（RSRP −107 ~ −109 dBm）；
- 模组 `dongle-mngr` / `at-mngr` 未移植（RAT 切换用 AT 命令手工做）；
- 16M 版未实机验证；有线 WAN 口（switch port 4）当前未承担 WAN；
- 详见 [docs/01-项目交接.md](docs/01-项目交接.md) 与 [docs/07-固件使用说明.md](docs/07-固件使用说明.md)。

---

## 怎么读

- **接手**：先看 [docs/01-项目交接.md](docs/01-项目交接.md)（结论 / 产物 / 待办 / 注意事项）。
- **复现**：按 [docs/02-从零到一教程.md](docs/02-从零到一教程.md) 从头做一遍。
- **查结论**：看 [docs/03-固件分析报告.md](docs/03-固件分析报告.md)。
- **改固件 / 改界面**：[docs/04](docs/04-OpenWrt移植记录.md)、[docs/05](docs/05-UniFi界面移植.md)。
- **踩坑**：[docs/06-排障与经验.md](docs/06-排障与经验.md)。
- **用固件**：[docs/07-固件使用说明.md](docs/07-固件使用说明.md)（烧录 / 默认配置 / 5G AT / 已知问题）。
