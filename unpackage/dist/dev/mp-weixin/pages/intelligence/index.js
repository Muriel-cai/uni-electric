"use strict";
const common_vendor = require("../../common/vendor.js");
const fuiDropdownMenu = () => "../../components/firstui/fui-dropdown-menu/fui-dropdown-menu.js";
const _sfc_main = {
  components: {
    fuiDropdownMenu
  },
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
      eqName: "切换设备",
      dataList: [
        {
          time: "12:10:00",
          status: 1,
          // 循环定时，单次定时
          data: "周一，周二",
          type: 1,
          // 分闸，合闸
          lineName: "线路1"
        },
        {
          time: "2024-07-13 12:10:00",
          status: 2,
          // 循环定时，单次定时
          data: "周一，周二",
          type: 2,
          // 分闸，合闸
          lineName: "线路1"
        }
      ],
      options1: [{
        text: "默认排序",
        value: 1,
        checked: true
      }, {
        text: "测试11",
        value: 2
      }, {
        text: "测试222",
        value: 3
      }],
      sortShow: false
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
    tagTap() {
      this.$nextTick(() => {
        console.log(this.$refs.ddmSort, "=this.$refs.ddmSort==");
      });
      this.$refs.ddmSort.show();
      this.sortShow = true;
    },
    sortItemClick(e) {
      console.log(e);
      this.sortClose();
    },
    sortClose() {
    }
  }
};
if (!Array) {
  const _easycom_pyh_nv2 = common_vendor.resolveComponent("pyh-nv");
  const _easycom_fui_dropdown_menu2 = common_vendor.resolveComponent("fui-dropdown-menu");
  (_easycom_pyh_nv2 + _easycom_fui_dropdown_menu2)();
}
const _easycom_pyh_nv = () => "../../components/pyh-nv/pyh-nv.js";
const _easycom_fui_dropdown_menu = () => "../../components/firstui/fui-dropdown-menu/fui-dropdown-menu.js";
if (!Math) {
  (_easycom_pyh_nv + _easycom_fui_dropdown_menu)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("nv", "6bc54b8a-0"),
    b: common_vendor.p({
      config: $data.nvConfig
    }),
    c: $options.pageTop + "px",
    d: common_vendor.t($data.eqName),
    e: common_vendor.o((...args) => $options.tagTap && $options.tagTap(...args)),
    f: common_vendor.sr("ddmSort", "6bc54b8a-1"),
    g: common_vendor.o(_ctx.tagItemClick),
    h: common_vendor.o(_ctx.tagClose),
    i: common_vendor.p({
      isCheckbox: false,
      minWidth: 300,
      background: "#000000",
      right: "0",
      size: 28,
      color: "#fff",
      splitLine: true,
      options: $data.options1,
      direction: "down"
    }),
    j: common_vendor.f($data.dataList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.time),
        b: common_vendor.t(item.status == 1 ? "循环定时" : "单次定时"),
        c: common_vendor.n(item.status == 1 ? "isLoop" : "isSingle"),
        d: item.status == 1
      }, item.status == 1 ? {
        e: common_vendor.t(item.data)
      } : {}, {
        f: common_vendor.t(item.type == 1 ? "分闸" : "合闸"),
        g: common_vendor.n(item.type == 1 ? "color-suc" : "color-fail"),
        h: common_vendor.t(item.lineName),
        i: index
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6bc54b8a"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
