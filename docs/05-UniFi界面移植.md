# 05 · UniFi 风格 LuCI 界面移植

> 用 UniFi 的视觉语言重做 K50 的 LuCI：登录页换成 UniFi OS 风格，另加一个实时仪表盘页面。
> 源码在 `luci/`：`luci-theme-unifi`（登录页主题）+ `luci-app-unifi-dashboard`（仪表盘）。

---

## 1. 来源与思路

- 视觉素材来自对一台 UniFi Dream Machine Pro Max 固件里 Web 资源（UniFi OS 门户、UniFi Network 前端）
  的**内容分析**：字体（Inter）、色板、卡片圆角、布局节奏；
- 登录页结构按 `luci-theme-bootstrap` 的 `sysauth` 模板改写（保留 LuCI 的登录 POST 字段：
  `luci_username` / `luci_password` / `auth_fields` / `auth_html` / `auth_assets`）；
- 仪表盘是一个 LuCI view（`view/unifi/dashboard`）：整页 HTML 放进 Shadow DOM，免得与 LuCI 自带 CSS 打架；
- 只有前端：**没有守护进程、没有新 RPC 接口**，数据全部走 LuCI 自带的 ubus/rpc。

---

## 2. 两个包

### luci-theme-unifi（登录页）

```
luci-theme-unifi/
├── Makefile                       LUCI_DEPENDS:=+luci-base
├── ucode/template/themes/unifi/   header.ut / footer.ut / sysauth.ut（登录页）
├── htdocs/luci-static/unifi/      unifi.css / cascade.css / mobile.css / 图片 / 字体
├── htdocs/luci-static/resources/menu-unifi.js
└── root/etc/uci-defaults/30_luci-theme-unifi   （注册主题，不自动切换）
```

- 登录页：左侧白面板（UniFi OS 字标、下划线输入框、UDM 设备图）、右侧大字主机名（`system.board.hostname`）；
- 其它 LuCI 页面仍用 Bootstrap 布局（只替换登录页，避免把未知版本的 LuCI 样式改坏）；
- 启用：`uci set luci.main.mediaurlbase=/luci-static/unifi` 或 LuCI 系统 → 语言和样式 → UniFi。

### luci-app-unifi-dashboard（仪表盘）

```
luci-app-unifi-dashboard/
├── Makefile
├── htdocs/luci-static/resources/view/unifi/
│   ├── dashboard.js        主视图（APP_HTML + 交互 + 实时数据）
│   ├── unifi-app.css       仪表盘样式（含字体、设置卡片样式）
│   └── inter-sub.woff2
└── root/usr/share/luci/menu.d/luci-app-unifi-dashboard.json   （菜单项 UniFi，order 5）
```

---

## 3. 界面与交互（当前版本）

| 元素 | 说明 |
|---|---|
| 左上品牌 | **K50 Network** |
| 顶栏中间 | **OpenWrt** |
| 侧栏导航 | 仪表盘 / 拓扑 / 设备 / 客户端 / 流量 / 安全 / 日志 / 设置 —— 点击跳对应 LuCI 页面 |
| 网络拓扑 | 实时绘制：互联网 · WAN → 网关 → WiFi / LAN |
| 互联网卡片 | WAN 接口、IP、网关、在线状态、上下行速率、已连接时长 |
| WiFi 卡片 | SSID、信道、信号、质量（无无线设备时显示「未启用」） |
| 设备卡片 | 主机名 + 型号 + 内核/版本 |
| 客户端卡片 | **两色环形图**：WiFi / 有线；数字来自 DHCP 租约 + iwinfo |
| 流量卡片 | 开机以来 rx/tx 字节、运行时长 |
| **OpenWrt 设置** 卡片 | 8 个 UniFi 风格瓦片：系统 / 网络 / 无线 / DHCP·DNS / 防火墙 / 软件包 / 日志 / 重启·复位 → 对应 LuCI 页面 |
| 用户菜单 | 退出登录（`L.url('admin','logout')`） |
| 主题切换 | 深色/浅色 |

### 实时数据来源

| 数据 | ubus / rpc |
|---|---|
| 主机名、型号、内核、版本 | `system.board` |
| 运行时间、负载、内存 | `system.info` |
| 接口（WAN/LAN） | `network.interface.dump` |
| DHCP 租约 | `luci-rpc.getDHCPLeases` |
| 流量/速率（rx/tx 字节） | `luci-rpc.getNetworkDevices` |
| 无线 SSID / 信号 / 信道 | `iwinfo.devices`、`iwinfo.info` |
| 无线客户端数 | `iwinfo.assoclist` |

- 每 **5 秒**轮询一次；
- 首次加载时速率为「—」，第二次起有值；
- WAN 识别顺序：`wan / wan6 / wwan / mobile / lte / 5g`，否则用带默认路由的接口。

---

## 4. 接入构建

把两个目录拷进 `~/openwrt/package/`（或 `feeds/luci/…`），在 `.config` 里：

```
CONFIG_PACKAGE_luci-theme-unifi=y
CONFIG_PACKAGE_luci-app-unifi-dashboard=y
```

`make -j16` 即可。**注意**：从 macOS 拷贝目录时要去掉 `._*` AppleDouble 文件，否则
`package/install` 会报 “trying to overwrite www/luci-static/._resources” （见 06）。

`luci.mk` 会按文件名自动推断 `LUCI_TYPE`：`luci-theme-unifi` → theme，`luci-app-unifi-dashboard` → app。

---

## 5. 缓存（必看）

LuCI 加载 JS/CSS 的 URL 带 `?v=<resource_version>`，`resource_version` 取自 `header.ut` 里
`luci.js?v=…` 那串。只改文件不换版本号时，浏览器会**一直用旧缓存**（CSS 尤其明显）。

- 正常发布：重新编译/打包后版本串自然变；
- 手工热更（比如直接改 `/www/…`）时，编辑
  `/usr/share/ucode/luci/template/header.ut`，在版本号里加个后缀（如 `-k50v2`），刷新即会重新拉取；
- 或强制刷新 `Ctrl+Shift+R` / 无痕窗口。

---

## 6. 预览 VM（本次做法）

构建机上用 QEMU/KVM 跑 OpenWrt 25.12.6 x86_64（步骤见 `02-教程 §8`）：

- 串口控制台：`screen`；`lan` 改成 DHCP（QEMU hostfwd 需要）；
- 从宿主机 10.0.2.2 的临时 HTTP 服务（`python3 -m http.server 8899`）把主题 tar 拉进 VM 安装；
- 端口转发：`8080→80`（LuCI）、`2222→22`（ssh）；
- 登录后访问 `/cgi-bin/luci/admin/unifi/dashboard`，用 Chrome 无头实测截图、DOM 检查。

---

## 7. 与上游（其他 agent）的差异

- 上游是「静态演示」：所有数字都是写死的（UDM Pro Max、842 Mbps、23 客户端…）；
- 本版本已改为**实时数据**；并做了 UI 修订（K50 Network / OpenWrt / 双色环形图 / 新拓扑 / OpenWrt 设置卡片）；
- 原始上游说明另存在 `luci/README-upstream.md`，仅供对照。
