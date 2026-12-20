'use strict';
'require view';
'require rpc';

var APP_HTML = "<div class=\"unifiRoot\" data-theme=\"light\">\n<svg class=\"sprite\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n  <symbol id=\"i-grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.6\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.6\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.6\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.6\"/></symbol>\n  <symbol id=\"i-topology\" viewBox=\"0 0 24 24\"><circle cx=\"5\" cy=\"6\" r=\"2.2\"/><circle cx=\"19\" cy=\"6\" r=\"2.2\"/><circle cx=\"12\" cy=\"18\" r=\"2.2\"/><path d=\"M7.2 6h9.6M6.3 7.9l4.6 8.4M17.7 7.9l-4.6 8.4\"/></symbol>\n  <symbol id=\"i-devices\" viewBox=\"0 0 24 24\"><rect x=\"2.5\" y=\"7\" width=\"19\" height=\"10\" rx=\"2\"/><path d=\"M6.5 12h.01M10 12h.01M13.5 12h.01\"/><path d=\"M12 7V4.5\"/><circle cx=\"12\" cy=\"4\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></symbol>\n  <symbol id=\"i-clients\" viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3.2 19.5c.4-3.1 2.8-5.3 5.8-5.3s5.4 2.2 5.8 5.3\"/><path d=\"M16 5.6a3 3 0 0 1 0 5.8M17.8 14.6c1.7.9 2.9 2.6 3.2 4.9\"/></symbol>\n  <symbol id=\"i-traffic\" viewBox=\"0 0 24 24\"><path d=\"M4 19V5\"/><path d=\"M4 19h16\"/><path d=\"M7.5 15l3.2-4.4 3 2.2 4.5-6\"/><circle cx=\"18.2\" cy=\"6.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></symbol>\n  <symbol id=\"i-shield\" viewBox=\"0 0 24 24\"><path d=\"M12 3l7 2.8v5.4c0 4.5-2.8 8.2-7 10.3-4.2-2.1-7-5.8-7-10.3V5.8L12 3z\"/><path d=\"M9.2 12.1l1.9 1.9 3.7-3.8\"/></symbol>\n  <symbol id=\"i-shield2\" viewBox=\"0 0 24 24\"><path d=\"M12 3l7 2.8v5.4c0 4.5-2.8 8.2-7 10.3-4.2-2.1-7-5.8-7-10.3V5.8L12 3z\"/></symbol>\n  <symbol id=\"i-logs\" viewBox=\"0 0 24 24\"><path d=\"M7 3h7l4 4v14H7z\"/><path d=\"M14 3v4h4\"/><path d=\"M10 12h6M10 16h6\"/></symbol>\n  <symbol id=\"i-gear\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/></symbol>\n  <symbol id=\"i-search\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></symbol>\n  <symbol id=\"i-bell\" viewBox=\"0 0 24 24\"><path d=\"M18 8a6 6 0 0 0-12 0c0 7-2.5 7-2.5 8.5h17C20.5 15 18 15 18 8z\"/><path d=\"M10 20a2.2 2.2 0 0 0 4 0\"/></symbol>\n  <symbol id=\"i-help\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.7 9.2a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.3.9-1.3 1.9\"/><path d=\"M12 17h.01\"/></symbol>\n  <symbol id=\"i-sun\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/></symbol>\n  <symbol id=\"i-moon\" viewBox=\"0 0 24 24\"><path d=\"M20.3 14.2A8.5 8.5 0 0 1 9.8 3.7a8.5 8.5 0 1 0 10.5 10.5z\"/></symbol>\n  <symbol id=\"i-chevron\" viewBox=\"0 0 24 24\"><path d=\"M6 9l6 6 6-6\"/></symbol>\n  <symbol id=\"i-arrow-down\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14M6 13l6 6 6-6\"/></symbol>\n  <symbol id=\"i-arrow-up\" viewBox=\"0 0 24 24\"><path d=\"M12 19V5M6 11l6-6 6 6\"/></symbol>\n  <symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.3 4.3L19 7\"/></symbol>\n  <symbol id=\"i-eye\" viewBox=\"0 0 24 24\"><path d=\"M2.2 12S5.8 5.8 12 5.8 21.8 12 21.8 12 18.2 18.2 12 18.2 2.2 12 2.2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></symbol>\n  <symbol id=\"i-eye-off\" viewBox=\"0 0 24 24\"><path d=\"M4 4l16 16\"/><path d=\"M9.9 5.9A9.7 9.7 0 0 1 12 5.8c6.2 0 9.8 6.2 9.8 6.2a17.3 17.3 0 0 1-3.1 3.9M6.2 7.7A17 17 0 0 0 2.2 12S5.8 18.2 12 18.2c1.2 0 2.3-.2 3.3-.5\"/><path d=\"M10.2 10.2a2.6 2.6 0 0 0 3.6 3.6\"/></symbol>\n  <symbol id=\"i-info\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5.5\"/><path d=\"M12 7.8h.01\"/></symbol>\n  <symbol id=\"i-sliders\" viewBox=\"0 0 24 24\"><path d=\"M4 7h9M17 7h3M14 4v6M4 17h3M11 17h9M8 14v6\"/></symbol>\n  <symbol id=\"i-logout\" viewBox=\"0 0 24 24\"><path d=\"M10 17l5-5-5-5M15 12H3M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5\"/></symbol>\n  <symbol id=\"i-key\" viewBox=\"0 0 24 24\"><circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"M11 12l9-9M16.5 6.5l2 2M14 9l2 2\"/></symbol>\n  <symbol id=\"i-phone\" viewBox=\"0 0 24 24\"><path d=\"M5 3.5h4l2 5-2.5 1.5a12 12 0 0 0 5.5 5.5L15.5 13l5 2v4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z\"/></symbol>\n  <symbol id=\"i-cloud\" viewBox=\"0 0 24 24\"><path d=\"M7 18.5a4.5 4.5 0 0 1-.6-8.9 5.5 5.5 0 0 1 10.6 1.4A4 4 0 0 1 17 18.5z\"/></symbol>\n  <symbol id=\"i-gw\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"7.5\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M6.5 12.5h.01M10 12.5h.01M13.5 12.5h.01\"/><path d=\"M12 7.5V5.3\"/><circle cx=\"12\" cy=\"4.4\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></symbol>\n  <symbol id=\"i-switch\" viewBox=\"0 0 24 24\"><rect x=\"2.5\" y=\"8.3\" width=\"19\" height=\"7.4\" rx=\"1.5\"/><path d=\"M6 12h.01M9 12h.01M12 12h.01M15 12h.01M18 12h.01\"/></symbol>\n  <symbol id=\"i-ap\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.7 5.7a9 9 0 0 0 0 12.6M18.3 5.7a9 9 0 0 1 0 12.6\"/></symbol>\n  <symbol id=\"i-wifi\" viewBox=\"0 0 24 24\"><path d=\"M3.5 9.5a13 13 0 0 1 17 0\"/><path d=\"M6.8 12.8a8 8 0 0 1 10.4 0\"/><path d=\"M10 16a3.2 3.2 0 0 1 4 0\"/><circle cx=\"12\" cy=\"19\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/></symbol>\n</svg>\n<div class=\"appView\" id=\"appView\">\n  <header class=\"topbar\">\n    <div class=\"topbarLeft\">\n      <button class=\"siteBtn\" type=\"button\" data-demo=\"\u6f14\u793a\u4e2d\u53ea\u6709\u4e00\u4e2a\u7ad9\u70b9\uff1a\u9ed8\u8ba4\" aria-label=\"\u7ad9\u70b9\uff1a\u9ed8\u8ba4\">\n        <span class=\"siteMark\" aria-hidden=\"true\">U</span>\n        <span class=\"siteLabel\">\u9ed8\u8ba4</span>\n        <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-chevron\"/></svg>\n      </button>\n      <div class=\"appTabs\" role=\"tablist\" aria-label=\"\u5e94\u7528\">\n        <button class=\"appTab is-active\" type=\"button\" role=\"tab\" aria-selected=\"true\" aria-current=\"page\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-topology\"/></svg><span>\u7f51\u7edc</span>\n        </button>\n        <button class=\"appIconBtn\" type=\"button\" title=\"UniFi Protect\" aria-label=\"UniFi Protect\" data-demo=\"UniFi Protect \u4e0d\u5728\u672c demo \u8303\u56f4\u5185\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-shield2\"/></svg>\n        </button>\n        <button class=\"appIconBtn\" type=\"button\" title=\"UniFi Access\" aria-label=\"UniFi Access\" data-demo=\"UniFi Access \u4e0d\u5728\u672c demo \u8303\u56f4\u5185\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-key\"/></svg>\n        </button>\n        <button class=\"appIconBtn\" type=\"button\" title=\"UniFi Talk\" aria-label=\"UniFi Talk\" data-demo=\"UniFi Talk \u4e0d\u5728\u672c demo \u8303\u56f4\u5185\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-phone\"/></svg>\n        </button>\n        <button class=\"appIconBtn\" type=\"button\" title=\"UniFi Connect\" aria-label=\"UniFi Connect\" data-demo=\"UniFi Connect \u4e0d\u5728\u672c demo \u8303\u56f4\u5185\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-cloud\"/></svg>\n        </button>\n      </div>\n    </div>\n    <span class=\"topbarCenter\" aria-hidden=\"true\">UniFi</span>\n    <div class=\"topbarRight\">\n      <button class=\"iconBtn\" type=\"button\" aria-label=\"\u5e2e\u52a9\" title=\"\u5e2e\u52a9\" data-demo=\"\u6f14\u793a\u754c\u9762\uff0c\u65e0\u5728\u7ebf\u5e2e\u52a9\">\n        <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-help\"/></svg>\n      </button>\n      <button class=\"iconBtn js-theme\" type=\"button\" aria-label=\"\u5207\u6362\u5230\u6df1\u8272\u6a21\u5f0f\" title=\"\u5207\u6362\u5230\u6df1\u8272\u6a21\u5f0f\">\n        <svg class=\"ic ic-moon\" aria-hidden=\"true\"><use href=\"#i-moon\"/></svg>\n        <svg class=\"ic ic-sun\" aria-hidden=\"true\"><use href=\"#i-sun\"/></svg>\n      </button>\n      <button class=\"iconBtn\" type=\"button\" aria-label=\"\u901a\u77e5\" title=\"\u901a\u77e5\" data-demo=\"\u6682\u65e0\u65b0\u901a\u77e5\">\n        <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-bell\"/></svg>\n        <span class=\"notifyDot\" aria-hidden=\"true\"></span>\n      </button>\n      <button class=\"avatar\" id=\"avatar\" type=\"button\" aria-label=\"\u8d26\u6237\uff1a\u7ba1\u7406\u5458\" title=\"\u7ba1\u7406\u5458\" aria-haspopup=\"true\" aria-expanded=\"false\">ZR</button>\n    </div>\n    <div class=\"userMenu\" id=\"userMenu\" role=\"menu\" hidden>\n      <div class=\"userMenu__head\">\n        <div class=\"userMenu__name\">\u7ba1\u7406\u5458</div>\n        <div class=\"userMenu__mail\">admin@unifi.local</div>\n      </div>\n      <button class=\"menuItem\" id=\"logoutBtn\" type=\"button\" role=\"menuitem\">\n        <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-logout\"/></svg>\u9000\u51fa\u767b\u5f55\n      </button>\n    </div>\n  </header>\n\n  <div class=\"appBody\">\n    <aside class=\"sidebar\" aria-label=\"UniFi Network \u5bfc\u822a\">\n      <div class=\"brand\" aria-label=\"UniFi Network\"><b>UniFi</b><span>Network</span></div>\n      <nav class=\"nav\" aria-label=\"\u4e3b\u5bfc\u822a\">\n        <button class=\"navItem is-active\" type=\"button\" title=\"\u4eea\u8868\u76d8\" aria-current=\"page\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-grid\"/></svg><span>\u4eea\u8868\u76d8</span>\n        </button>\n        <button class=\"navItem\" type=\"button\" title=\"\u62d3\u6251\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-topology\"/></svg><span>\u62d3\u6251</span>\n        </button>\n        <button class=\"navItem\" type=\"button\" title=\"\u8bbe\u5907\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-devices\"/></svg><span>\u8bbe\u5907</span><em class=\"navCount\">4</em>\n        </button>\n        <button class=\"navItem\" type=\"button\" title=\"\u5ba2\u6237\u7aef\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-clients\"/></svg><span>\u5ba2\u6237\u7aef</span><em class=\"navCount\">23</em>\n        </button>\n        <button class=\"navItem\" type=\"button\" title=\"\u6d41\u91cf\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-traffic\"/></svg><span>\u6d41\u91cf</span>\n        </button>\n        <button class=\"navItem\" type=\"button\" title=\"\u5b89\u5168\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-shield\"/></svg><span>\u5b89\u5168</span>\n        </button>\n        <div class=\"navSpacer\"></div>\n        <div class=\"navDivider\" aria-hidden=\"true\"></div>\n        <button class=\"navItem\" type=\"button\" title=\"\u65e5\u5fd7\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-logs\"/></svg><span>\u65e5\u5fd7</span>\n        </button>\n        <button class=\"navItem\" type=\"button\" title=\"\u8bbe\u7f6e\" data-demo=\"\u6f14\u793a\u7248\u4ec5\u8fd8\u539f\u4e86\u4eea\u8868\u76d8\u754c\u9762\">\n          <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-gear\"/></svg><span>\u8bbe\u7f6e</span>\n        </button>\n      </nav>\n      <div class=\"sideFoot\">\n        <div class=\"online\"><i class=\"onlineDot\" aria-hidden=\"true\"></i>\u63a7\u5236\u5668\u5728\u7ebf</div>\n        <div class=\"version\">UniFi Network 10.6.109</div>\n      </div>\n    </aside>\n\n    <main class=\"main\">\n      <div class=\"pageHead\">\n        <div>\n          <h1>\u4eea\u8868\u76d8</h1>\n          <div class=\"pageSub\">\u9ed8\u8ba4\u7ad9\u70b9 \u00b7 \u6240\u6709\u7cfb\u7edf\u8fd0\u884c\u6b63\u5e38 \u00b7 \u66f4\u65b0\u4e8e 2 \u79d2\u524d</div>\n        </div>\n        <div class=\"pageActions\">\n          <div class=\"seg\" role=\"group\" aria-label=\"\u65f6\u95f4\u8303\u56f4\">\n            <button type=\"button\" class=\"is-active\" aria-pressed=\"true\">\u5b9e\u65f6</button>\n            <button type=\"button\" aria-pressed=\"false\">24 \u5c0f\u65f6</button>\n          </div>\n          <button class=\"ghostBtn\" type=\"button\" data-demo=\"\u6f14\u793a\u7248\u4e0d\u652f\u6301\u81ea\u5b9a\u4e49\u4eea\u8868\u76d8\">\n            <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-sliders\"/></svg><span>\u81ea\u5b9a\u4e49\u4eea\u8868\u76d8</span>\n          </button>\n        </div>\n      </div>\n\n      <div class=\"dashGrid\">\n        <!-- topology -->\n        <section class=\"card cardTopology\" aria-labelledby=\"tt-topology\">\n          <div class=\"cardHead\">\n            <div>\n              <div class=\"cardTitle\" id=\"tt-topology\">\u7f51\u7edc\u62d3\u6251</div>\n              <div class=\"cardSub\">4 \u53f0\u8bbe\u5907 \u00b7 23 \u4e2a\u5ba2\u6237\u7aef</div>\n            </div>\n            <button class=\"cardLink\" type=\"button\" data-demo=\"\u6f14\u793a\u7248\u672a\u5305\u542b\u62d3\u6251\u8be6\u60c5\">\u67e5\u770b\u62d3\u6251</button>\n          </div>\n          <div class=\"topo\" role=\"group\" aria-label=\"\u7f51\u7edc\u62d3\u6251\u793a\u610f\u56fe\">\n            <div class=\"topoNode topoNode--gw\">\n              <span class=\"nodeIcon\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-gw\"/></svg></span>\n              <div class=\"nodeText\">\n                <div class=\"nodeName\">UDM Pro Max</div>\n                <div class=\"nodeMeta\"><span class=\"onlineDot\" aria-hidden=\"true\"></span>\u7f51\u5173 \u00b7 WAN 1</div>\n              </div>\n              <span class=\"gwChip\"><i aria-hidden=\"true\"></i>\u5728\u7ebf</span>\n            </div>\n            <div class=\"topoStem\" aria-hidden=\"true\"></div>\n            <div class=\"topoRow\">\n              <div class=\"topoBranch\">\n                <div class=\"topoNode\">\n                  <span class=\"nodeIcon\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-switch\"/></svg></span>\n                  <div class=\"nodeText\">\n                    <div class=\"nodeName\">USW Pro 16 PoE</div>\n                    <div class=\"nodeMeta\">\u4ea4\u6362\u673a \u00b7 16 \u7aef\u53e3</div>\n                  </div>\n                </div>\n              </div>\n              <div class=\"topoBranch\">\n                <div class=\"topoNode\">\n                  <span class=\"nodeIcon\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-ap\"/></svg></span>\n                  <div class=\"nodeText\">\n                    <div class=\"nodeName\">U7 Pro</div>\n                    <div class=\"nodeMeta\">\u63a5\u5165\u70b9 \u00b7 5 GHz / 6 GHz</div>\n                  </div>\n                </div>\n              </div>\n              <div class=\"topoBranch\">\n                <div class=\"topoNode\">\n                  <span class=\"nodeIcon\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-ap\"/></svg></span>\n                  <div class=\"nodeText\">\n                    <div class=\"nodeName\">U7 Pro Wall</div>\n                    <div class=\"nodeMeta\">\u63a5\u5165\u70b9 \u00b7 5 GHz</div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n\n        <!-- internet -->\n        <section class=\"card cardInternet\" aria-labelledby=\"tt-internet\">\n          <div class=\"cardHead\">\n            <div>\n              <div class=\"cardTitle\" id=\"tt-internet\">\u4e92\u8054\u7f51</div>\n              <div class=\"cardSub\">\u4e2d\u56fd\u7535\u4fe1 \u00b7 WAN 1</div>\n            </div>\n            <span class=\"status\"><i aria-hidden=\"true\"></i>\u5728\u7ebf</span>\n          </div>\n          <div class=\"netMetrics\">\n            <div class=\"netMetric\">\n              <div class=\"metricLabel\"><span class=\"metricArrow down\" aria-hidden=\"true\"><svg class=\"ic\"><use href=\"#i-arrow-down\"/></svg></span>\u4e0b\u8f7d</div>\n              <div class=\"metricValue\">842<small>Mbps</small></div>\n            </div>\n            <div class=\"netMetric\">\n              <div class=\"metricLabel\"><span class=\"metricArrow up\" aria-hidden=\"true\"><svg class=\"ic\"><use href=\"#i-arrow-up\"/></svg></span>\u4e0a\u4f20</div>\n              <div class=\"metricValue\">126<small>Mbps</small></div>\n            </div>\n          </div>\n          <div class=\"sparkWrap\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 400 80\" preserveAspectRatio=\"none\">\n              <line class=\"gridline\" x1=\"0\" y1=\"22\" x2=\"400\" y2=\"22\"/>\n              <line class=\"gridline\" x1=\"0\" y1=\"56\" x2=\"400\" y2=\"56\"/>\n              <path class=\"sparkArea up\" d=\"M0 70 C40 72 60 66 90 68 C120 70 140 64 170 66 C200 69 225 62 250 64 C280 66 300 60 330 62 C355 63 380 58 400 60 L400 80 L0 80 Z\"/>\n              <path class=\"sparkArea down\" d=\"M0 62 C30 58 45 50 70 52 C100 55 110 38 140 42 C170 46 180 60 210 54 C240 48 250 24 280 28 C310 32 330 44 355 35 C375 28 388 34 400 30 L400 80 L0 80 Z\"/>\n              <path class=\"sparkLine up\" d=\"M0 70 C40 72 60 66 90 68 C120 70 140 64 170 66 C200 69 225 62 250 64 C280 66 300 60 330 62 C355 63 380 58 400 60\"/>\n              <path class=\"sparkLine down\" d=\"M0 62 C30 58 45 50 70 52 C100 55 110 38 140 42 C170 46 180 60 210 54 C240 48 250 24 280 28 C310 32 330 44 355 35 C375 28 388 34 400 30\"/>\n            </svg>\n          </div>\n          <div class=\"netFoot\">\n            <span>\u5ef6\u8fdf <b>8 ms</b></span>\n            <span>ISP \u6d4b\u901f <b>943 / 928 Mbps</b></span>\n          </div>\n        </section>\n\n        <!-- wifi -->\n        <section class=\"card cardWifi\" aria-labelledby=\"tt-wifi\">\n          <div class=\"cardHead\">\n            <div>\n              <div class=\"cardTitle\" id=\"tt-wifi\">WiFi</div>\n              <div class=\"cardSub\">2 \u4e2a\u63a5\u5165\u70b9</div>\n            </div>\n            <button class=\"cardLink\" type=\"button\" data-demo=\"\u6f14\u793a\u7248\u672a\u5305\u542b WiFi \u8be6\u60c5\">\u67e5\u770b</button>\n          </div>\n          <div class=\"wifiBody\">\n            <div class=\"ring\" role=\"img\" aria-label=\"WiFi \u4f53\u9a8c\u8bc4\u5206 96%\">\n              <svg viewBox=\"0 0 80 80\" aria-hidden=\"true\">\n                <circle class=\"ringBg\" cx=\"40\" cy=\"40\" r=\"32\"/>\n                <circle class=\"ringVal\" cx=\"40\" cy=\"40\" r=\"32\" pathLength=\"100\" stroke-dasharray=\"96 100\"/>\n              </svg>\n              <div class=\"ringLabel\"><b>96%</b><span>\u4f53\u9a8c\u8bc4\u5206</span></div>\n            </div>\n            <div class=\"bands\" aria-label=\"\u4fe1\u9053\u5229\u7528\u7387\">\n              <div class=\"band\"><b>2.4 GHz</b><span class=\"bandBar\"><i style=\"width:14%\"></i></span><em>14%</em></div>\n              <div class=\"band\"><b>5 GHz</b><span class=\"bandBar\"><i style=\"width:31%\"></i></span><em>31%</em></div>\n              <div class=\"band\"><b>6 GHz</b><span class=\"bandBar\"><i style=\"width:8%\"></i></span><em>8%</em></div>\n            </div>\n          </div>\n          <div class=\"cardFoot\"><span>\u4fe1\u9053\u5229\u7528\u7387</span><span><b>20</b> \u4e2a\u65e0\u7ebf\u5ba2\u6237\u7aef</span></div>\n        </section>\n\n        <!-- devices -->\n        <section class=\"card cardDevices\" aria-labelledby=\"tt-devices\">\n          <div class=\"cardHead\">\n            <div>\n              <div class=\"cardTitle\" id=\"tt-devices\">\u8bbe\u5907</div>\n              <div class=\"cardSub\">\u5168\u90e8\u5728\u7ebf \u00b7 4 \u53f0</div>\n            </div>\n            <button class=\"cardLink\" type=\"button\" data-demo=\"\u6f14\u793a\u7248\u672a\u5305\u542b\u8bbe\u5907\u7ba1\u7406\">\u7ba1\u7406</button>\n          </div>\n          <div class=\"devList\">\n            <div class=\"devRow\">\n              <span class=\"devIco\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-gw\"/></svg></span>\n              <div class=\"devText\"><div class=\"devName\">UDM Pro Max</div><div class=\"devRole\">\u7f51\u5173</div></div>\n              <span class=\"devState\"><i class=\"onlineDot\" aria-hidden=\"true\"></i>\u5728\u7ebf</span>\n            </div>\n            <div class=\"devRow\">\n              <span class=\"devIco\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-switch\"/></svg></span>\n              <div class=\"devText\"><div class=\"devName\">USW Pro 16 PoE</div><div class=\"devRole\">\u4ea4\u6362\u673a</div></div>\n              <span class=\"devState\"><i class=\"onlineDot\" aria-hidden=\"true\"></i>\u5728\u7ebf</span>\n            </div>\n            <div class=\"devRow\">\n              <span class=\"devIco\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-ap\"/></svg></span>\n              <div class=\"devText\"><div class=\"devName\">U7 Pro</div><div class=\"devRole\">\u63a5\u5165\u70b9</div></div>\n              <span class=\"devState\"><i class=\"onlineDot\" aria-hidden=\"true\"></i>\u5728\u7ebf</span>\n            </div>\n            <div class=\"devRow\">\n              <span class=\"devIco\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#i-ap\"/></svg></span>\n              <div class=\"devText\"><div class=\"devName\">U7 Pro Wall</div><div class=\"devRole\">\u63a5\u5165\u70b9</div></div>\n              <span class=\"devState\"><i class=\"onlineDot\" aria-hidden=\"true\"></i>\u5728\u7ebf</span>\n            </div>\n          </div>\n          <div class=\"cardFoot\"><span>\u56fa\u4ef6\u5747\u4e3a\u6700\u65b0\u7248\u672c</span><span>UniFi 10.6</span></div>\n        </section>\n\n        <!-- clients -->\n        <section class=\"card cardClients\" aria-labelledby=\"tt-clients\">\n          <div class=\"cardHead\">\n            <div>\n              <div class=\"cardTitle\" id=\"tt-clients\">\u5ba2\u6237\u7aef</div>\n              <div class=\"cardSub\">23 \u4e2a\u6d3b\u8dc3</div>\n            </div>\n            <button class=\"cardLink\" type=\"button\" data-demo=\"\u6f14\u793a\u7248\u672a\u5305\u542b\u5ba2\u6237\u7aef\u5217\u8868\">\u67e5\u770b</button>\n          </div>\n          <div class=\"clientBody\">\n            <div class=\"donut\" role=\"img\" aria-label=\"23 \u4e2a\u5ba2\u6237\u7aef\uff1a3 \u4e2a\u6709\u7ebf\uff0c20 \u4e2a\u65e0\u7ebf\">\n              <svg viewBox=\"0 0 80 80\" aria-hidden=\"true\">\n                <circle class=\"donutBg\" cx=\"40\" cy=\"40\" r=\"31\"/>\n                <circle class=\"seg segWired\" cx=\"40\" cy=\"40\" r=\"31\" pathLength=\"100\" stroke-dasharray=\"13 100\" stroke-dashoffset=\"0\"/>\n                <circle class=\"seg seg5\" cx=\"40\" cy=\"40\" r=\"31\" pathLength=\"100\" stroke-dasharray=\"52 100\" stroke-dashoffset=\"-13\"/>\n                <circle class=\"seg seg24\" cx=\"40\" cy=\"40\" r=\"31\" pathLength=\"100\" stroke-dasharray=\"26 100\" stroke-dashoffset=\"-65\"/>\n                <circle class=\"seg seg6\" cx=\"40\" cy=\"40\" r=\"31\" pathLength=\"100\" stroke-dasharray=\"9 100\" stroke-dashoffset=\"-91\"/>\n              </svg>\n              <div class=\"donutLabel\"><b>23</b><span>\u5ba2\u6237\u7aef</span></div>\n            </div>\n            <div class=\"legend\" aria-label=\"\u5ba2\u6237\u7aef\u5206\u5e03\">\n              <div class=\"legendItem\"><i class=\"legendDot ldWired\" aria-hidden=\"true\"></i>\u6709\u7ebf<b>3</b></div>\n              <div class=\"legendItem\"><i class=\"legendDot ld5\" aria-hidden=\"true\"></i>5 GHz<b>12</b></div>\n              <div class=\"legendItem\"><i class=\"legendDot ld24\" aria-hidden=\"true\"></i>2.4 GHz<b>6</b></div>\n              <div class=\"legendItem\"><i class=\"legendDot ld6\" aria-hidden=\"true\"></i>6 GHz<b>2</b></div>\n            </div>\n          </div>\n          <div class=\"cardFoot\"><span>\u6700\u8fd1 24 \u5c0f\u65f6</span><span><b>20</b> \u4e2a\u65e0\u7ebf \u00b7 <b>3</b> \u4e2a\u6709\u7ebf</span></div>\n        </section>\n\n        <!-- traffic -->\n        <section class=\"card cardTraffic\" aria-labelledby=\"tt-traffic\">\n          <div class=\"cardHead\">\n            <div>\n              <div class=\"cardTitle\" id=\"tt-traffic\">\u6d41\u91cf</div>\n              <div class=\"cardSub\">\u6700\u8fd1 24 \u5c0f\u65f6</div>\n            </div>\n            <div class=\"trafficLegend\" aria-hidden=\"true\">\n              <span><i class=\"legendSwatch swDown\"></i>\u4e0b\u8f7d</span>\n              <span><i class=\"legendSwatch swUp\"></i>\u4e0a\u4f20</span>\n            </div>\n          </div>\n          <div class=\"trafficChart\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 800 120\" preserveAspectRatio=\"none\">\n              <line class=\"gridline\" x1=\"0\" y1=\"26\" x2=\"800\" y2=\"26\"/>\n              <line class=\"gridline\" x1=\"0\" y1=\"64\" x2=\"800\" y2=\"64\"/>\n              <line class=\"gridline\" x1=\"0\" y1=\"102\" x2=\"800\" y2=\"102\"/>\n              <path class=\"trafficArea up\" d=\"M0 108 C50 106 80 102 120 104 C160 106 200 100 240 102 C280 104 320 98 360 100 C400 102 440 96 480 98 C520 100 560 94 600 96 C640 98 680 92 720 94 C760 95 780 90 800 92 L800 120 L0 120 Z\"/>\n              <path class=\"trafficArea down\" d=\"M0 96 C40 92 60 78 100 82 C140 86 160 66 200 70 C240 74 260 88 300 80 C340 72 360 44 400 50 C440 56 460 74 500 66 C540 58 560 34 600 38 C640 42 660 58 700 46 C740 34 770 42 800 30 L800 120 L0 120 Z\"/>\n              <path class=\"trafficLine up\" d=\"M0 108 C50 106 80 102 120 104 C160 106 200 100 240 102 C280 104 320 98 360 100 C400 102 440 96 480 98 C520 100 560 94 600 96 C640 98 680 92 720 94 C760 95 780 90 800 92\"/>\n              <path class=\"trafficLine down\" d=\"M0 96 C40 92 60 78 100 82 C140 86 160 66 200 70 C240 74 260 88 300 80 C340 72 360 44 400 50 C440 56 460 74 500 66 C540 58 560 34 600 38 C640 42 660 58 700 46 C740 34 770 42 800 30\"/>\n            </svg>\n          </div>\n          <div class=\"xAxis\" aria-hidden=\"true\"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>\u73b0\u5728</span></div>\n          <div class=\"trafficFoot\">\n            <span>\u4e0b\u8f7d <b>128.4 GB</b></span>\n            <span>\u4e0a\u4f20 <b>18.2 GB</b></span>\n            <span>\u5cf0\u503c <b>842 Mbps</b></span>\n          </div>\n        </section>\n      </div>\n    </main>\n  </div>\n</div>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<div class=\"demoTag\" aria-hidden=\"true\"><i></i>UI \u590d\u523b \u00b7 \u9759\u6001\u6f14\u793a \u00b7 \u65e0\u7f51\u7edc\u8bf7\u6c42</div>\n</div>";


/* ---- live data (ubus / rpc) ---- */

var callSystemBoard = rpc.declare({ object: 'system', method: 'board' });
var callSystemInfo = rpc.declare({ object: 'system', method: 'info' });
var callInterfaceDump = rpc.declare({ object: 'network.interface', method: 'dump', expect: { 'interface': [] } });
var callDHCPLeases = rpc.declare({ object: 'luci-rpc', method: 'getDHCPLeases', expect: { '': {} } });
var callNetworkDevices = rpc.declare({ object: 'luci-rpc', method: 'getNetworkDevices', expect: { '': {} } });
var callIwinfoDevices = rpc.declare({ object: 'iwinfo', method: 'devices' });
var callIwinfoAssoclist = rpc.declare({ object: 'iwinfo', method: 'assoclist', params: [ 'device' ] });

function liveEsc(v) {
  return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function liveBytes(n) {
  if (n == null || isNaN(n)) return '\u2014';
  var u = [ 'B', 'KB', 'MB', 'GB', 'TB' ], i = 0;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return (i ? n.toFixed(1) : n) + ' ' + u[i];
}

function liveUptime(sec) {
  if (sec == null) return '\u2014';
  sec = Math.floor(sec);
  var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60);
  if (d) return d + ' \u5929 ' + h + ' \u5c0f\u65f6 ' + m + ' \u5206';
  if (h) return h + ' \u5c0f\u65f6 ' + m + ' \u5206';
  return m + ' \u5206 ' + (sec % 60) + ' \u79d2';
}

function initLive(shadow) {
  var timer = 0;
  var prev = null;
  var q = function (sel) { return shadow.querySelector(sel); };
  var qa = function (sel) { return shadow.querySelectorAll(sel); };
  var setText = function (sel, txt) { var e = q(sel); if (e) e.textContent = txt; };
  var setHTML = function (sel, html) { var e = q(sel); if (e) e.innerHTML = html; };

  function makeLink(node, path) {
    var clone = node.cloneNode(true);
    node.parentNode.replaceChild(clone, node);
    clone.removeAttribute('data-demo');
    clone.addEventListener('click', function (ev) {
      ev.preventDefault();
      window.location.href = L.url(path);
    });
  }

  function linkify() {
    var navMap = {
      '\u62d3\u6251': 'admin/network',
      '\u8bbe\u5907': 'admin/system',
      '\u5ba2\u6237\u7aef': 'admin/network/dhcp',
      '\u6d41\u91cf': 'admin/status/overview',
      '\u5b89\u5168': 'admin/network/firewall',
      '\u65e5\u5fd7': 'admin/status/logs',
      '\u8bbe\u7f6e': 'admin/system'
    };
    var navs = qa('.navItem');
    for (var i = 0; i < navs.length; i++) {
      var t = (navs[i].getAttribute('title') || '').trim();
      if (navMap[t]) makeLink(navs[i], navMap[t]);
    }
    var cards = [
      [ 'cardTopology', 'admin/network' ],
      [ 'cardWifi', 'admin/network/wireless' ],
      [ 'cardDevices', 'admin/system' ],
      [ 'cardClients', 'admin/network/dhcp' ],
      [ 'cardTraffic', 'admin/status/overview' ]
    ];
    for (var c = 0; c < cards.length; c++) {
      var sec = q('.' + cards[c][0]);
      if (!sec) continue;
      var b = sec.querySelector('.cardLink');
      if (b) makeLink(b, cards[c][1]);
    }
  }

  function applyWifi(wi, ndev) {
    if (!ndev || !wi) {
      setText('.cardWifi .cardSub', '\u65e0\u65e0\u7ebf\u8bbe\u5907');
      setText('.cardWifi .ringLabel b', '\u2014');
      var bands0 = q('.cardWifi .bands'); if (bands0) bands0.style.display = 'none';
      var ring0 = q('.cardWifi .ring'); if (ring0) ring0.style.display = 'none';
      setText('.cardWifi .cardFoot', '');
      return;
    }
    setText('.cardWifi .cardSub', (wi.ssid || 'WiFi') + (wi.channel ? ' \u00b7 \u4fe1\u9053 ' + wi.channel : ''));
    if (wi.quality != null) setText('.cardWifi .ringLabel b', wi.quality + '%');
    var bands = q('.cardWifi .bands'); if (bands) bands.style.display = 'none';
    var ring1 = q('.cardWifi .ring'); if (ring1) ring1.style.display = '';
    setHTML('.cardWifi .cardFoot',
      '<span>' + liveEsc(wi.ssid || '') + '</span><span>\u4fe1\u53f7 <b>' +
      (wi.signal != null ? wi.signal + ' dBm' : '\u2014') + '</b> \u00b7 \u4fe1\u9053 <b>' +
      (wi.channel || '\u2014') + '</b></span>');
  }


  var lastState = { board: null, hostname: '', wan: null, leases: [], wifi: null, wifiCount: 0 };

  function renderTopo() {
    var board = lastState.board || {}, hostname = lastState.hostname || 'OpenWrt';
    var wan = lastState.wan, leases = lastState.leases || [], wi = lastState.wifi, wc = lastState.wifiCount || 0;
    var topo = q('.cardTopology .topo'); if (!topo) return;
    var rel = (board.release ? (board.release.distribution || 'OpenWrt') + ' ' + (board.release.version || '') : 'OpenWrt').trim();
    var wanName = wan ? ('\u4e92\u8054\u7f51 \u00b7 ' + wan.interface.toUpperCase()) : '\u4e92\u8054\u7f51';
    var wanMeta = wan ? ((wan['ipv4-address'] && wan['ipv4-address'][0] && wan['ipv4-address'][0].address) || wan.proto || '\u672a\u8fde\u63a5') : '\u672a\u8fde\u63a5';
    var wifiMeta = wc ? ((wi && wi.ssid) ? wi.ssid : ('\u63a5\u5165\u70b9 ' + wc)) : '\u672a\u542f\u7528';
    var h = '';
    h += '<div class="topoNode" style="width:min(242px,80%)">' +
         '<span class="nodeIcon"><svg class="ic" aria-hidden="true"><use href="#i-cloud"/></svg></span>' +
         '<div class="nodeText"><div class="nodeName">' + liveEsc(wanName) + '</div><div class="nodeMeta">' + liveEsc(wanMeta) + '</div></div></div>';
    h += '<div class="topoStem" aria-hidden="true"></div>';
    h += '<div class="topoNode topoNode--gw">' +
         '<span class="nodeIcon"><svg class="ic" aria-hidden="true"><use href="#i-gw"/></svg></span>' +
         '<div class="nodeText"><div class="nodeName">' + liveEsc(hostname) + '</div>' +
         '<div class="nodeMeta"><span class="onlineDot" aria-hidden="true"></span>\u7f51\u5173 \u00b7 ' + liveEsc(rel) + '</div></div>' +
         '<span class="gwChip"><i aria-hidden="true"></i>\u5728\u7ebf</span></div>';
    h += '<div class="topoStem" aria-hidden="true"></div>';
    h += '<div class="topoRow">' +
         '<div class="topoBranch"><div class="topoNode"><span class="nodeIcon"><svg class="ic" aria-hidden="true"><use href="#i-wifi"/></svg></span>' +
         '<div class="nodeText"><div class="nodeName">WiFi</div><div class="nodeMeta">' + liveEsc(wifiMeta) + '</div></div></div></div>' +
         '<div class="topoBranch"><div class="topoNode"><span class="nodeIcon"><svg class="ic" aria-hidden="true"><use href="#i-switch"/></svg></span>' +
         '<div class="nodeText"><div class="nodeName">LAN</div><div class="nodeMeta">' + leases.length + ' \u4e2a\u5ba2\u6237\u7aef</div></div></div></div>' +
         '</div>';
    topo.innerHTML = h;
  }

  function renderClients(total, wifi) {
    var wired = Math.max(0, total - wifi);
    var donut = q('.cardClients .donut');
    if (donut) {
      var a = total ? (wired / total * 100) : 0;
      var b = total ? (wifi / total * 100) : 0;
      donut.setAttribute('aria-label', total + ' \u4e2a\u5ba2\u6237\u7aef\uff1a' + wifi + ' \u4e2a\u65e0\u7ebf\uff0c' + wired + ' \u4e2a\u6709\u7ebf');
      donut.innerHTML = '<svg viewBox="0 0 80 80" aria-hidden="true">' +
        '<circle class="donutBg" cx="40" cy="40" r="31"/>' +
        '<circle class="seg segWired" cx="40" cy="40" r="31" pathLength="100" stroke-dasharray="' + a + ' 100" stroke-dashoffset="0"/>' +
        '<circle class="seg seg5" cx="40" cy="40" r="31" pathLength="100" stroke-dasharray="' + b + ' 100" stroke-dashoffset="-' + a + '"/>' +
        '</svg><div class="donutLabel"><b>' + total + '</b><span>\u5ba2\u6237\u7aef</span></div>';
    }
    var lg = q('.cardClients .legend');
    if (lg) {
      lg.style.display = '';
      lg.innerHTML = '<div class="legendItem"><i class="legendDot ld5" aria-hidden="true"></i>WiFi<b>' + wifi + '</b></div>' +
        '<div class="legendItem"><i class="legendDot ldWired" aria-hidden="true"></i>\u6709\u7ebf<b>' + wired + '</b></div>';
    }
    var cf = q('.cardClients .cardFoot');
    if (cf) cf.innerHTML = '<span>DHCP \u79df\u7ea6</span><span><b>' + wifi + '</b> \u4e2a\u65e0\u7ebf \u00b7 <b>' + wired + '</b> \u4e2a\u6709\u7ebf</span>';
  }

  function addSettings() {
    var grid = q('.dashGrid'); if (!grid || q('.cardOpenwrt')) return;
    var tiles = [
      [ 'admin/system', '#i-gear', '\u7cfb\u7edf', '\u4e3b\u673a\u540d \u00b7 \u65f6\u95f4 \u00b7 LED' ],
      [ 'admin/network', '#i-topology', '\u7f51\u7edc', '\u63a5\u53e3 \u00b7 \u8def\u7531 \u00b7 \u4ea4\u6362' ],
      [ 'admin/network/wireless', '#i-wifi', '\u65e0\u7ebf', 'SSID \u00b7 \u4fe1\u9053 \u00b7 \u529f\u7387' ],
      [ 'admin/network/dhcp', '#i-clients', 'DHCP / DNS', '\u79df\u7ea6 \u00b7 \u9759\u6001\u5730\u5740' ],
      [ 'admin/network/firewall', '#i-shield', '\u9632\u706b\u5899', '\u533a\u57df \u00b7 \u7aef\u53e3\u8f6c\u53d1' ],
      [ 'admin/system/package-manager', '#i-grid', '\u8f6f\u4ef6\u5305', 'apk \u5b89\u88c5\u4e0e\u66f4\u65b0' ],
      [ 'admin/status/logs', '#i-logs', '\u65e5\u5fd7', '\u7cfb\u7edf / \u5185\u6838\u65e5\u5fd7' ],
      [ 'admin/system/reboot', '#i-shield2', '\u91cd\u542f / \u590d\u4f4d', '\u91cd\u542f\u8bbe\u5907\u6216\u6062\u590d\u9ed8\u8ba4' ]
    ];
    var html = '<div class="cardHead"><div><div class="cardTitle" id="tt-openwrt">OpenWrt \u8bbe\u7f6e</div>' +
      '<div class="cardSub">LuCI \u539f\u7248\u914d\u7f6e\u9875</div></div>' +
      '<a class="cardLink" href="' + L.url('admin/system') + '">\u6253\u5f00 LuCI</a></div><div class="owTiles">';
    for (var i = 0; i < tiles.length; i++) {
      html += '<a class="owTile" href="' + L.url(tiles[i][0]) + '">' +
        '<span class="owIco"><svg class="ic" aria-hidden="true"><use href="' + tiles[i][1] + '"/></svg></span>' +
        '<span class="owLabel">' + tiles[i][2] + '</span><span class="owSub">' + tiles[i][3] + '</span></a>';
    }
    html += '</div>';
    var sec = document.createElement('section');
    sec.className = 'card cardOpenwrt';
    sec.setAttribute('aria-labelledby', 'tt-openwrt');
    sec.innerHTML = html;
    grid.appendChild(sec);
  }

  function refresh() {
    Promise.all([
      L.resolveDefault(callSystemBoard(), {}),
      L.resolveDefault(callSystemInfo(), {}),
      L.resolveDefault(callInterfaceDump(), { interface: [] }),
      L.resolveDefault(callDHCPLeases(), {}),
      L.resolveDefault(callNetworkDevices(), {}),
      L.resolveDefault(callIwinfoDevices(), {})
    ]).then(function (res) {
      var board = res[0] || {}, info = res[1] || {};
      var ifaces = Array.isArray(res[2]) ? res[2] : ((res[2] && res[2].interface) || []);
      var leases = (res[3] && res[3].dhcp_leases) || [];
      var netdevs = res[4] || {};
      var wifiDevs = (res[5] && res[5].devices) || [];

      var hostname = board.hostname || 'OpenWrt';
      var model = board.model || '';
      setText('.siteLabel', hostname);
      setText('.userMenu__name', 'root');
      setText('.userMenu__mail', 'root@' + hostname);

      setText('.cardTopology .cardSub', model);
      lastState.board = board; lastState.hostname = hostname; lastState.leases = leases;

      var want = [ 'wan', 'wan6', 'wwan', 'mobile', 'lte', '5g' ];
      var wan = null;
      for (var i = 0; i < want.length && !wan; i++) {
        for (var j = 0; j < ifaces.length; j++) {
          if (ifaces[j].interface === want[i]) { wan = ifaces[j]; break; }
        }
      }
      if (!wan) {
        for (var k = 0; k < ifaces.length; k++) {
          if (ifaces[k].interface !== 'lan' && ifaces[k].interface !== 'loopback' && ifaces[k].up) { wan = ifaces[k]; break; }
        }
      }
      if (!wan) {
        for (var r2 = 0; r2 < ifaces.length && !wan; r2++) {
          var it2 = ifaces[r2];
          if (!it2.up || it2.interface === 'loopback') continue;
          var rt = it2.route || [];
          for (var z = 0; z < rt.length; z++) {
            if (rt[z].target === '0.0.0.0' && rt[z].mask === 0) { wan = it2; break; }
          }
        }
      }

      lastState.wan = wan;
      lastState.leases = leases;
      renderTopo();

      var rx = 0, tx = 0;
      for (var name in netdevs) {
        if (name === 'lo') continue;
        var st = netdevs[name] && netdevs[name].stats;
        if (st) { rx += st.rx_bytes || 0; tx += st.tx_bytes || 0; }
      }
      var now = Date.now();
      var downM = null, upM = null;
      if (prev && now > prev.t) {
        downM = (rx - prev.rx) * 8 / ((now - prev.t) / 1000) / 1e6;
        upM = (tx - prev.tx) * 8 / ((now - prev.t) / 1000) / 1e6;
        if (downM < 0) downM = 0;
        if (upM < 0) upM = 0;
      }
      prev = { t: now, rx: rx, tx: tx };

      var mvs = qa('.cardInternet .metricValue');
      if (mvs[0]) mvs[0].innerHTML = (downM == null ? '\u2014' : downM.toFixed(1)) + '<small>Mbps</small>';
      if (mvs[1]) mvs[1].innerHTML = (upM == null ? '\u2014' : upM.toFixed(1)) + '<small>Mbps</small>';

      if (wan) {
        var ip = (wan['ipv4-address'] && wan['ipv4-address'][0] && wan['ipv4-address'][0].address) || '\u2014';
        var gw = (wan.route && wan.route[0] && wan.route[0].nexthop) || '\u2014';
        setText('.cardInternet .cardSub', wan.interface.toUpperCase() + ' \u00b7 ' + (wan.proto || ''));
        setHTML('.cardInternet .status', '<i aria-hidden="true"></i>' + (wan.up ? '\u5728\u7ebf' : '\u79bb\u7ebf'));
        setHTML('.cardInternet .netFoot',
          '<span>IP <b>' + liveEsc(ip) + '</b></span><span>\u7f51\u5173 <b>' + liveEsc(gw) +
          '</b></span><span>\u5df2\u8fde\u63a5 <b>' + liveUptime(wan.uptime) + '</b></span>');
      } else {
        setText('.cardInternet .cardSub', '\u672a\u8fde\u63a5');
        setHTML('.cardInternet .status', '<i aria-hidden="true"></i>\u79bb\u7ebf');
        setHTML('.cardInternet .netFoot', '');
      }
      var sp = q('.cardInternet .sparkWrap'); if (sp) sp.style.display = 'none';

      setText('.cardDevices .cardSub', '1 \u53f0\u8bbe\u5907');
      setHTML('.cardDevices .devList',
        '<div class="devRow"><span class="devIco"><svg class="ic" aria-hidden="true"><use href="#i-gw"/></svg></span>' +
        '<div class="devText"><div class="devName">' + liveEsc(hostname) + '</div><div class="devRole">\u7f51\u5173 \u00b7 ' + liveEsc(model) + '</div></div>' +
        '<span class="devState"><i class="onlineDot" aria-hidden="true"></i>\u5728\u7ebf</span></div>');
      setHTML('.cardDevices .cardFoot',
        '<span>' + liveEsc(board.kernel || '') + '</span><span>' +
        liveEsc(board.release ? (board.release.description || '') : '') + '</span>');

      setText('.cardClients .cardSub', leases.length + ' \u4e2a\u6d3b\u8dc3');

      setText('.cardTraffic .cardSub', '\u672c\u6b21\u5f00\u673a\u4ee5\u6765');
      setHTML('.trafficFoot',
        '<span>\u4e0b\u8f7d <b>' + liveBytes(rx) + '</b></span><span>\u4e0a\u4f20 <b>' + liveBytes(tx) +
        '</b></span><span>\u8fd0\u884c <b>' + liveUptime(info.uptime) + '</b></span>');
      var tc = q('.cardTraffic .trafficChart'); if (tc) tc.style.display = 'none';
      var xa = q('.cardTraffic .xAxis'); if (xa) xa.style.display = 'none';

      var tag = q('.demoTag'); if (tag) tag.remove();
      var navEls = qa('.navItem');
      for (var ni = 0; ni < navEls.length; ni++) {
        var ntt = navEls[ni].getAttribute('title');
        var em = navEls[ni].querySelector('.navCount');
        if (!em) continue;
        if (ntt === '\u8bbe\u5907') em.textContent = '1';
        else if (ntt === '\u5ba2\u6237\u7aef') em.textContent = leases.length;
      }
      var ps = q('.pageSub'); if (ps) ps.textContent = '\u7ad9\u70b9 ' + hostname + ' \u00b7 \u542f\u52a8 ' + liveUptime(info.uptime);
      var vv = q('.sideFoot .version');
      if (vv) vv.textContent = (board.release ? (board.release.distribution + ' ' + board.release.version) : 'OpenWrt');

      if (wifiDevs.length) {
        Promise.all(wifiDevs.map(function (wd) {
          return L.resolveDefault(callIwinfoAssoclist(wd), {});
        })).then(function (lists) {
          var wc = 0;
          for (var li = 0; li < lists.length; li++) {
            var rr = lists[li] && lists[li].results;
            if (Array.isArray(rr)) wc += rr.length;
          }
          lastState.wifiCount = wc;
          renderClients(leases.length, wc);
        });
        L.resolveDefault(rpc.declare({ object: 'iwinfo', method: 'info', params: [ 'device' ] })(wifiDevs[0]), {})
          .then(function (wi) { lastState.wifi = wi; applyWifi(wi, wifiDevs.length); renderTopo(); });
      } else {
        lastState.wifiCount = 0;
        applyWifi(null, 0);
        renderClients(leases.length, 0);
        renderTopo();
      }
    }).catch(function () {});
  }

  var brand = q('.brand');
  if (brand) { brand.innerHTML = '<b>K50</b><span>Network</span>'; brand.setAttribute('aria-label', 'K50 Network'); }
  var topcenter = q('.topbarCenter');
  if (topcenter) topcenter.textContent = 'OpenWrt';
  linkify();
  addSettings();
  refresh();
  timer = window.setInterval(function () {
    if (!shadow.host || !shadow.host.isConnected) {
      window.clearInterval(timer);
      return;
    }
    refresh();
  }, 5000);
}

var FULLSCREEN_CSS = [
  'body.unifi-full{margin:0!important;padding:0!important;overflow-x:hidden!important;}',
  'body.unifi-full > header,body.unifi-full > footer,',
  'body.unifi-full #mainmenu,body.unifi-full .main-left,',
  'body.unifi-full #tabmenu,body.unifi-full #modemenu,',
  'body.unifi-full .modemenu-buttons,body.unifi-full .darkMask{display:none!important;}',
  'body.unifi-full .main-right{padding:0!important;margin:0!important;height:auto!important;min-height:100vh!important;}',
  'body.unifi-full #maincontent{padding:0!important;margin:0!important;max-width:none!important;width:100%!important;border:0!important;box-shadow:none!important;background:transparent!important;min-height:100vh!important;}',
  'body.unifi-full #maincontent .container{max-width:none!important;width:auto!important;padding:0!important;margin:0!important;}',
  'body.unifi-full #view{padding:0!important;margin:0!important;max-width:none!important;width:100%!important;}',
  'body.unifi-full #view > .spinning,body.unifi-full .main > .loading{display:none!important;}',
  '#unifi-app-host{display:block;min-height:100vh;margin:0;padding:0;}'
].join('\n');

function initApp(shadow, host) {
  var root = shadow.querySelector('.unifiRoot');
  var toastEl = shadow.querySelector('#toast');
  var toastTimer = 0;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, 2200);
  }

  function applyTheme(theme) {
    if (!root) return;
    root.setAttribute('data-theme', theme);
    var next = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    var buttons = shadow.querySelectorAll('.js-theme');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', next);
      buttons[i].title = next;
    }
  }

  var themeButtons = shadow.querySelectorAll('.js-theme');
  for (var t = 0; t < themeButtons.length; t++) {
    themeButtons[t].addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  var avatar = shadow.querySelector('#avatar');
  var userMenu = shadow.querySelector('#userMenu');
  var logoutBtn = shadow.querySelector('#logoutBtn');

  function closeMenu() {
    if (!userMenu || !avatar) return;
    userMenu.hidden = true;
    avatar.setAttribute('aria-expanded', 'false');
  }

  if (avatar && userMenu) {
    avatar.addEventListener('click', function (event) {
      event.stopPropagation();
      var willOpen = userMenu.hidden;
      userMenu.hidden = !willOpen;
      avatar.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    shadow.addEventListener('click', function (event) {
      if (userMenu.hidden) return;
      if (userMenu.contains(event.target) || avatar.contains(event.target)) return;
      closeMenu();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      window.location.href = L.url('admin', 'logout');
    });
  }

  var demoNodes = shadow.querySelectorAll('[data-demo]');
  for (var d = 0; d < demoNodes.length; d++) {
    demoNodes[d].addEventListener('click', function () {
      toast(this.getAttribute('data-demo') || '这是静态演示');
    });
  }

  var segButtons = shadow.querySelectorAll('.seg button');
  for (var s = 0; s < segButtons.length; s++) {
    segButtons[s].addEventListener('click', function () {
      for (var j = 0; j < segButtons.length; j++) {
        var on = segButtons[j] === this;
        segButtons[j].classList.toggle('is-active', on);
        segButtons[j].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      toast('演示数据为静态示例');
    });
  }

  function onKey(ev) {
    if (ev.key === 'Escape') closeMenu();
  }
  document.addEventListener('keydown', onKey);

  var seenConnected = false;
  var timer = window.setInterval(function () {
    if (host.isConnected) {
      seenConnected = true;
      return;
    }
    if (!seenConnected) return;
    window.clearInterval(timer);
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('unifi-full');
    var styleEl = document.getElementById('unifi-fullscreen-css');
    if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    var styleTag = document.getElementById('unifi-fullscreen-css-inline');
    if (styleTag && styleTag.parentNode) styleTag.parentNode.removeChild(styleTag);
  }, 400);
}

return view.extend({
  render: function () {
    var host = document.createElement('div');
    host.id = 'unifi-app-host';
    host.style.display = 'block';
    host.style.minHeight = '100vh';

    var shadow = host.attachShadow({ mode: 'open' });
    var cssHref = L.resource('view/unifi/unifi-app.css') + (L.env.resource_version ? '?v=' + L.env.resource_version : '');
    shadow.innerHTML = '<link rel="stylesheet" href="' + cssHref + '">' +
      '<style>:host{display:block;min-height:100vh;}</style>' + APP_HTML;

    document.body.classList.add('unifi-full');
    var styleEl = document.createElement('style');
    styleEl.id = 'unifi-fullscreen-css';
    styleEl.textContent = FULLSCREEN_CSS;
    document.head.appendChild(styleEl);

    initApp(shadow, host);
    initLive(shadow);
    return host;
  },

  handleSaveApply: null,
  handleSave: null,
  handleReset: null
});
