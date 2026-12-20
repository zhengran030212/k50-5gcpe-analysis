# This is free software, licensed under the Apache License, Version 2.0 .

include $(TOPDIR)/rules.mk

LUCI_TITLE:=UniFi-style dashboard for LuCI (front-end only)
LUCI_DEPENDS:=+luci-base

PKG_LICENSE:=Apache-2.0

include $(firstword $(wildcard $(TOPDIR)/feeds/luci/luci.mk ../../luci.mk))

# call BuildPackage - OpenWrt buildroot signature
