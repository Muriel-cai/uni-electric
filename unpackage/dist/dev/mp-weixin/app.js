"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const common_fuiApp = require("./common/fui-app.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/alarm/index.js";
  "./pages/intelligence/index.js";
  "./pages/info/info.js";
  "./pages/eqList/index.js";
  "./pages/eqList/details.js";
  "./pages/eqList/addEq.js";
  "./pages/lineList/details.js";
  "./pages/statistics/index.js";
  "./pages/statistics/trend.js";
  "./pages/message/message.js";
}
const _sfc_main = {
  onLaunch: function() {
    console.warn("当前组件仅支持 uni_modules 目录结构 ，请升级 HBuilderX 到 3.1.0 版本以上！");
    console.log("App Launch");
  },
  onShow: function() {
    console.log("App Show");
  },
  onHide: function() {
    console.log("App Hide");
  }
};
const nv = () => "./components/pyh-nv/pyh-nv.js";
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.config.globalProperties.fui = common_fuiApp.fui;
  app.component("pyh-nv", nv);
  app.component("fui", common_fuiApp.fui);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
