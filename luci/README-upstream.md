# OpenWrt / LuCI 前端移植

这套文件把前面的 UniFi OS UI demo **按前端移植到 LuCI**：

- `luci-theme-unifi`：LuCI **登录页**主题（白面板 + 下划线输入框 + 设备图 + 大字主机名）。
- `luci-app-unifi-dashboard`：LuCI **UniFi 仪表盘页面**（顶栏、导航、拓扑/互联网/WiFi/设备/客户端/流量卡片），以菜单项 `UniFi` 出现在 LuCI 中。

> 只有前端：没有新增守护进程、没有 shell/uci/rpc 后端、没有起虚拟机。
> 仪表盘的数据是页面内的静态示例；登录页用的是 **LuCI 自己的 POST 登录流程**（`luci_username` / `luci_password`，以及 `auth_fields` / `auth_html` / `auth_assets`），所以仍然是真实登录。

## 预览（浏览器静态 harness，不是 OpenWrt 实机截图）

- 登录页：[preview/login.png](preview/login.png)
- 仪表盘：[preview/dashboard.png](preview/dashboard.png)

说明见 [preview/README.md](preview/README.md)。按你的要求没有启动 OpenWrt 虚拟机或容器做安装测试。

## 目录

```
openwrt/
├── luci-app-unifi-dashboard/
│   ├── Makefile
│   ├── LICENSE
│   ├── htdocs/luci-static/resources/view/unifi/
│   │   ├── dashboard.js          # LuCI view：Shadow DOM 挂载整页 UI
│   │   ├── unifi-app.css         # 从 demo 适配的样式（含字体）
│   │   └── inter-sub.woff2
│   └── root/usr/share/luci/menu.d/luci-app-unifi-dashboard.json
└── luci-theme-unifi/
    ├── Makefile
    ├── LICENSE
    ├── root/etc/uci-defaults/30_luci-theme-unifi
    ├── ucode/template/themes/unifi/
    │   ├── header.ut             # 基于 luci-theme-bootstrap
    │   ├── footer.ut
    │   └── sysauth.ut            # 新的 UniFi 风格登录页
    └── htdocs/luci-static/
        ├── resources/menu-unifi.js
        └── unifi/
            ├── cascade.css       # 基于 luci-theme-bootstrap
            ├── mobile.css
            ├── unifi.css         # 登录页样式
            ├── inter-sub.woff2
            ├── unifi-os.svg
            ├── udm-pro-max.png
            ├── logo.svg
            └── logo_48.png
```

## 行为说明

### 登录页主题

- 选择主题后，LuCI 登录页由 `ucode/template/themes/unifi/sysauth.ut` 直接输出，**不再使用 Bootstrap 的 modal 登录**。
- 表单仍是标准的 LuCI 登录 POST：用户名、密码、额外的 `auth_fields`、`auth_html`、`auth_assets` 都保留。
- 右侧大字显示的是 LuCI 读到的 `system.board.hostname`（读不到时显示 `OpenWrt`），不是硬编码的 `UniFi Dream Machine Pro Max`。
- 其他 LuCI 页面保持 Bootstrap 的布局；这个主题只替换登录页，避免把未知版本的 LuCI 表单样式改坏。
- 在 LuCI 的 “系统 → 语言和样式” 里选择 **UniFi** 即可生效。

### 仪表盘页面

- 菜单项 `UniFi`（位于顶层，order 5）。
- `dashboard.js` 把整页 UI 放进 Shadow DOM，避免和 LuCI 自带 CSS 互相污染；打开该页时通过 `body.unifi-full` 隐藏 LuCI 的原生 header/footer/侧栏，退出页面后自动清理。
- 支持：
  - 亮/暗主题切换（右上角图标）
  - 头像 → 退出登录（真实跳转 `admin/logout`）
  - 导航、卡片按钮、时间范围控件、提示文案（点击给出“静态演示”提示）
- 数据是前端静态示例（UDM Pro Max、中国电信、842 Mbps 等）；只想看界面时可直接使用，接真实数据时改 `APP_HTML` 中的文本或替换渲染函数即可。

## 安装

### 方式 A：作为 OpenWrt 包编译

把两个目录放到 LuCI feed 的 `applications/` 下（或建立一个使用 `$(TOPDIR)/feeds/luci/luci.mk` 的本地 feed）：

```sh
# 例：复制到 luci feed
cp -a luci-app-unifi-dashboard luci-theme-unifi feeds/luci/applications/
# 在 OpenWrt buildroot 中
make menuconfig    # LuCI -> Applications 选 UniFi ... / LuCI -> Themes 选 UniFi ...
make package/luci-theme-unifi/compile V=s
make package/luci-app-unifi-dashboard/compile V=s
```

安装生成的 ipk/apk 后：

```sh
# 启用主题
uci set luci.main.mediaurlbase=/luci-static/unifi
uci commit luci
/etc/init.d/uhttpd restart

# 清理菜单/模块缓存（如页面没出现）
rm -f /tmp/luci-indexcache* /tmp/luci-modulecache/* 2>/dev/null
```

> 只编译前端包即可；不需要任何后端包或虚拟机。

### 方式 B：手动复制到已运行的 OpenWrt

```sh
# 主题
cp -r luci-theme-unifi/htdocs/luci-static/unifi /www/luci-static/
cp luci-theme-unifi/htdocs/luci-static/resources/menu-unifi.js /www/luci-static/resources/
mkdir -p /usr/share/ucode/luci/template/themes
cp -r luci-theme-unifi/ucode/template/themes/unifi /usr/share/ucode/luci/template/themes/
cp luci-theme-unifi/root/etc/uci-defaults/30_luci-theme-unifi /etc/uci-defaults/
chmod +x /etc/uci-defaults/30_luci-theme-unifi
/etc/uci-defaults/30_luci-theme-unifi

# 仪表盘页面
cp -r luci-app-unifi-dashboard/htdocs/luci-static/resources/view/unifi /www/luci-static/resources/view/
cp luci-app-unifi-dashboard/root/usr/share/luci/menu.d/luci-app-unifi-dashboard.json /usr/share/luci/menu.d/

# 启用主题 & 清缓存
uci set luci.main.mediaurlbase=/luci-static/unifi
uci commit luci
rm -f /tmp/luci-indexcache* /tmp/luci-modulecache/* 2>/dev/null
/etc/init.d/uhttpd restart
```

登录 LuCI 后：菜单栏会出现 **UniFi**；点击进入仪表盘。想回到原生登录页，把 `luci.main.mediaurlbase` 改回 `/luci-static/bootstrap`。

## 验证状态

- `dashboard.js`、菜单 JSON、Makefile、uci-defaults 已做语法/格式检查。
- 仪表盘的 Shadow DOM 版本已在桌面 Chrome 中渲染并通过交互测试（亮/暗主题、菜单、Toast）。
- 登录页按 LuCI Bootstrap 的 sysauth 结构改写，保留真实登录字段；**未在真实 OpenWrt 运行时里做安装测试**（按你的要求没有启动 OpenWrt 虚拟机/容器）。
- 登录页的 CSS 依据 `luci-theme-bootstrap` 当前 master 的模板结构；如果你的 LuCI 版本较旧，字段兼容通常没问题，但如遇登录页异常，把 `luci.main.mediaurlbase` 切回 `/luci-static/bootstrap` 即可回退。

## 使用到的来源

- 登录布局与字体、UniFi OS 字标、UDM Pro Max 图片来自 UDM Pro Max 固件（`unifi-portal 5.9.13-uos60.13` / `unifi-assets 1.0.1`）。
- 登录表单字段与主题框架来自 OpenWrt LuCI `luci-theme-bootstrap`（Apache-2.0，已保留 LICENSE）。
- 仪表盘数据为静态示例，不来自你的路由器。
