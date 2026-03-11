"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      nvConfig: {
        title: "",
        // bgColor:"#ffffff",
        color: "#000000",
        fixedAssist: {
          hide: true
          // bgColor:"#2b9939"
        },
        transparent: {
          // initColor:"#ffffff",
          type: "content"
          //全透明为'content',背景透明不传或填'background'
          // anchor:200,//最终距离
        }
      },
      avatar: "../../static/img/avatar.jpg",
      userName: "张新城",
      phoneNum: "18756123654"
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
  methods: {}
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
    a: common_vendor.sr("nv", "f52d2d81-0"),
    b: common_vendor.p({
      config: $data.nvConfig
    }),
    c: $options.pageTop + "px",
    d: $data.avatar,
    e: common_vendor.t($data.userName),
    f: common_vendor.t($data.phoneNum)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f52d2d81"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
