#
# UniFi-style login page for LuCI (front-end only).
# The login template is derived from luci-theme-bootstrap (Apache-2.0).
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=UniFi Login Theme (front-end only)
LUCI_DEPENDS:=+luci-base

PKG_LICENSE:=Apache-2.0

define Package/luci-theme-unifi/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	uci -q delete luci.themes.UniFi
	uci commit luci
}
endef

include $(firstword $(wildcard $(TOPDIR)/feeds/luci/luci.mk ../../luci.mk))

# call BuildPackage - OpenWrt buildroot signature
