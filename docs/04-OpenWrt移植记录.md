# 04 · OpenWrt 25.12.6 移植记录

> 把 K50（MT7628）从原厂 OpenWrt 14.07 迁到主线 OpenWrt 25.12.6 的全部改动与验证。
> 源文件就在仓库 `openwrt/` 里。

---

## 1. 基线

| 项 | 值 |
|---|---|
| 版本 | OpenWrt **25.12.6**（`r33311-981c978eff`），内核 **6.12.112** |
| Target | `ramips/mt76x8` |
| 工具链 | 源码树自带 |
| 设备 | `k50-8m`、`k50-16m`（`DEVICE_VENDOR K50`） |
| 构建 | `CONFIG_TARGET_MULTI_PROFILE=y` + `CONFIG_TARGET_PER_DEVICE_ROOTFS=y`（两版包不同） |

25.12 默认用 `apk`（不是 opkg），`IMAGE_SIZE` 必须是 `7872k` 这种带后缀的写法，否则
`json_add_image_info.py` 会报 `invalid literal for int()`。

---

## 2. 设备树（DTS）

`mt7628an_k50.dtsi`（公共） + `mt7628an_k50-8m.dts` / `-16m.dts`（只差 firmware 分区大小）。

### 2.1 公共节点

| 节点 | 内容 |
|---|---|
| `chosen.bootargs` | `console=ttyS0,57600n8` |
| `aliases` | `led-boot/led-failsafe/led-running/led-upgrade` → `led_status` |
| `keys` | `reset`：GPIO 38，`KEY_RESTART`，低有效；`wlan`：GPIO 4，`KEY_RFKILL`，低有效 |
| `leds` | `led-0`：GPIO 37，绿色，`LED_FUNCTION_STATUS`，低有效 |
| `&gpio` hog | `sim1-select`：GPIO 0，`output-low`（默认选 SIM1） |
| `&spi0` | `flash@0`：`jedec,spi-nor`，50 MHz，`m25p,fast-read` |

### 2.2 分区（fixed-partitions）

| label | 偏移/大小 | 说明 |
|---|---|---|
| `u-boot` | `0x0` / `0x30000` | `read-only` |
| `Config` | `0x30000` / `0x10000` | `read-only`（board.d 从这里读 MAC 文本） |
| `factory` | `0x40000` / `0x10000` | `read-only`；fixed-layout nvmem：`eeprom@0`（0x400）、`macaddr@28`（6 字节） |
| `firmware` | `0x50000` /（8M）`0x7b0000`（16M）`0xfb0000` | `denx,uimage` |

### 2.3 其它

- `&state_default`：`groups = "i2s", "i2c", "refclk", "wdt"` → `function = "gpio"`（释放 GPIO 0/4/37/38）；
- `&uart1 { status = "okay"; }`（默认禁用，调试串口实际在 uartlite/uart0 上，见下方“串口编号”）；
- `&ethernet { nvmem-cells = <&macaddr_factory_28>; }`；
- `&esw { mediatek,portmap = <0x2f>; mediatek,portdisable = <0x20>; }`（交换机端口 0-3 LAN，4 WAN，6@eth0）；
- `&wmac { status = "okay"; nvmem-cells = <&eeprom_factory_0>; }`（MT7603 射频校准）。

### 2.4 两版差异

```dts
// 16M
&firmware { reg = <0x50000 0xfb0000>; };
```

两条 `compatible`：`k50,k50-8m` / `k50,k50-16m`（都 fallback 到 `mediatek,mt7628an-soc`）。

---

### 2.5 串口编号（重要坑）

原厂 3.10 内核的启动日志：

```
serial8250: ttyS0 at MMIO 0x10000d00 (irq = 21) is a 16550A
serial8250: ttyS1 at MMIO 0x10000c00 (irq = 20) is a 16550A   ← 原厂 console=ttyS1
```

即**原厂 ttyS1 是 0x10000c00（uartlite/uart0）**，调试串口物理上接在这路。

主线 6.12 的 8250_of 编号顺序相反：`10000c00.uart0` → **ttyS0**，`10000d00.uart1` → ttyS1。
所以新 DTS 的 bootargs 必须写 `console=ttyS0,57600n8`；写 ttyS1 的话，
前段靠 MIPS early_printk（按 LCR 非零选 UART，仍是 0xc00）还能看到日志，
等真正的 console 注册到 ttyS1（=0xd00）后输出就跑到没接线的 UART 上，看起来像“启动卡死”。

## 3. 设备定义（mt76x8.mk）

见 `openwrt/k50-changes.diff`：

- `Device/k50-8m`：`IMAGE_SIZE := 7872k`，设备包只有 USB 串口/网卡驱动；
- `Device/k50-16m`：`IMAGE_SIZE := 16064k`，设备包额外含：
  `luci-app-sqm`、`luci-app-statistics`、`luci-app-ttyd`、`luci-app-nlbwmon`、`luci-app-upnp`、
  `iperf3`、`tcpdump`、`ethtool`、`mtr-nojson`、`picocom`、`htop`、`nano`、`luci-i18n-base-zh-cn`、`kmod-tcp-bbr`。

> 两版共用 `DEVICE_PACKAGES` 里必须有 `kmod-usb2 kmod-usb-ohci kmod-usb-net-cdc-ether kmod-usb-acm`
> —— 5G 模组就是走 USB（ECM + ACM）。

---

## 4. 网络与 MAC（02_network）

`target/linux/ramips/mt76x8/base-files/etc/board.d/02_network`：

1. `ramips_setup_interfaces()` 的网口组里加 `k50,k50-8m|k50,k50-16m`，用 `0:lan 1:lan 2:lan 3:lan 4:wan 6@eth0`；
2. `ramips_setup_macs()` 新增 K50 分支：

```sh
k50,k50-8m|k50,k50-16m)
    lan_mac=$(mtd_get_mac_ascii Config lanmac)
    wan_mac=$(mtd_get_mac_ascii Config wanmac)
    label_mac=$(mtd_get_mac_ascii Config WifiMac)
    ;;
```

> `mtd_get_mac_ascii` 要求分区 label 精确叫 `Config`（大写 C）；`WifiMac`、`lanmac`、`wanmac` 都是原厂
> `Config` 分区里已有的键名。

---

## 5. 配置要点

```
CONFIG_TARGET_ramips=y
CONFIG_TARGET_ramips_mt76x8=y
CONFIG_TARGET_MULTI_PROFILE=y
CONFIG_TARGET_PER_DEVICE_ROOTFS=y
CONFIG_TARGET_DEVICE_ramips_mt76x8_DEVICE_k50-8m=y
CONFIG_TARGET_DEVICE_ramips_mt76x8_DEVICE_k50-16m=y
CONFIG_PACKAGE_luci=y
CONFIG_PACKAGE_luci-theme-unifi=y
CONFIG_PACKAGE_luci-app-unifi-dashboard=y
```

`CONFIG_TARGET_PER_DEVICE_ROOTFS=y` 很关键：否则 `DEVICE_PACKAGES` 的差异会被抹平，两版镜像一样大
（16M 的包会全部挤进 8M，直接 check-size 失败）。

---

## 6. 构建

```bash
./scripts/feeds update -a
./scripts/feeds install -a
# 放入 DTS + 应用 diff + 放 theme 包 + 写 .config
make defconfig
make -j16 download
make -j16
```

结果（`bin/targets/ramips/mt76x8/`）：

| 文件 | 大小 | SHA-256 |
|---|---:|---|
| `…-k50-8m-squashfs-sysupgrade.bin` | 5,898,515 | `4b9c980212e38537dcaf3e6162510c8b7e222ac89f3908959bdf5a67d6d4c4ad` |
| `…-k50-16m-squashfs-sysupgrade.bin` | 9,306,391 | `09e8c238a83458fd0e267c489ce8f014e91af8df40a67c074d7a32c3244ee24a` |
| `…-k50-8m-initramfs-kernel.bin` | 5,814,202 | `f8527cf1b46dca94e7c7486481c6493d2e787b37b8f4b3840d634d12dc8b5a16` |
| `…-k50-16m-initramfs-kernel.bin` | 9,220,159 | `6982cb003faf2b2c2e842005f7e7203cba8b5337d7ee7b550c17d60d1a267b5e` |

- 8M 镜像 5.90 MB < `0x7b0000`（8,060,928 B）→ `check-size` 通过；
- 16M 镜像 9.31 MB < `0xfb0000`（16,449,536 B）。

---

## 7. 验证

- `unsquashfs -l`：8M / 16M rootfs 都有 `www/luci-static/unifi/*`、`view/unifi/dashboard.js`、
  `menu-unifi.js`、`template/themes/unifi/*.ut`、`uci-defaults/30_luci-theme-unifi`；
- 16M rootfs 含 `luci-app-sqm/statistics/ttyd/nlbwmon/upnp`、`iperf3`、`tcpdump`、`ethtool`、`mtr`、`htop`；
- DTB 字符串核对：`k50,k50-8m`、`sim1-select`、`Config`、`firmware`、`reset`、`wlan`；
- 权限：`unifi.css` 644、`sysauth.ut` 644（见 06 的 403 问题）；
- QEMU：x86 版在同版本 LuCI 上验证主题/仪表盘运行（见 05）。

---

## 8. 已知待确认

- **WAN 口位序**：假定 switch port 4；实机接错口时在 `02_network` 改端口映射。
- **按键 / LED 电平**：按原厂脚本推测低有效；实机确认。
- **SIM 选卡**：DTS 用 hog 把 GPIO 0 拉低（SIM1）。换 SIM2 时要把 hog 去掉，改由驱动控制。
- **5G 拨号**：新系统只带 `cdc_ether`（eth1）/ `cdc_acm`（ttyACM0），原厂 `dongle-mngr`/`at-mngr` 未移植。
- **未实机烧录**。
