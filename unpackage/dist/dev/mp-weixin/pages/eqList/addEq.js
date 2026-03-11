"use strict";
const common_vendor = require("../../common/vendor.js");
const fuiInput = () => "../../components/firstui/fui-input/fui-input.js";
const _sfc_main = {
  components: {
    fuiInput
  },
  data() {
    return {
      nvConfig: {
        title: "添加设备"
        // shadow: "0px 8px 8px -4px #999",//阴影 box-shadow样式  写你未写的诗篇
      }
    };
  },
  onPageScroll(e) {
    this.$refs.nv.pageScroll(e);
  },
  computed: {
    pageTop() {
      return parseInt(88 * common_vendor.index.getSystemInfoSync().windowWidth / 750) + common_vendor.index.getSystemInfoSync().statusBarHeight;
    }
  },
  onLoad() {
  },
  methods: {
    nvBackTap() {
      console.log("返回按钮-");
    }
  }
};
if (!Array) {
  const _easycom_pyh_nv2 = common_vendor.resolveComponent("pyh-nv");
  _easycom_pyh_nv2();
}
const _easycom_pyh_nv = () => "../../components/pyh-nv/pyh-nv.js";
if (!Math) {
  _easycom_pyh_nv();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("nv", "20189a9f-0"),
    b: common_vendor.o($options.nvBackTap),
    c: common_vendor.p({
      config: $data.nvConfig
    }),
    d: $options.pageTop + "px"
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
