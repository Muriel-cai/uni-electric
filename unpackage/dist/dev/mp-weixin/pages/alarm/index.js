"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      nvConfig: {
        title: "",
        color: "#000000",
        fixedAssist: {
          hide: true
        },
        transparent: {
          type: "content"
          // initColor: ('#FFD333', '#FEEC5F'),
          // bgColor:'#FFD333'
          // type:"content",//全透明为'content',背景透明不传或填'background'
          // anchor:200,//最终距离
        }
      },
      eqName: "切换设备",
      alarmPic1: "../../static/img/alarmPic.png",
      alarmPic2: "../../static/img/waringPic.png",
      alarmList: [
        {
          name: "线路1",
          time: "2024-08-02 10:06:25",
          type: 1,
          alarmName: "掉电报警"
        },
        {
          name: "线路2",
          time: "2024-05-22 20:46:50",
          type: 2,
          alarmName: "过压预警"
        }
      ],
      options1: [{
        text: "线路1",
        value: 1,
        checked: true
      }, {
        text: "线路2",
        value: 2
      }],
      sortShow: false,
      optionsType: [
        {
          text: "全部",
          value: 1,
          checked: true
        },
        {
          text: "报警",
          value: 2
        },
        {
          text: "预警",
          value: 3
        }
      ]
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
    setLine() {
      this.$nextTick(() => {
        this.$refs.ddmSort.show();
      });
    },
    setType() {
      this.$nextTick(() => {
        this.$refs.typeSort.show();
      });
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
    a: common_vendor.sr("nv", "740bffd5-0"),
    b: common_vendor.p({
      config: $data.nvConfig
    }),
    c: $options.pageTop + "px",
    d: common_vendor.t($data.eqName),
    e: common_vendor.o((...args) => $options.setLine && $options.setLine(...args)),
    f: common_vendor.sr("ddmSort", "740bffd5-1"),
    g: common_vendor.o(_ctx.tagClose),
    h: common_vendor.o(_ctx.sortItemClick),
    i: common_vendor.p({
      isCheckbox: false,
      minWidth: 750,
      radius: "0",
      background: "#fff",
      left: -30,
      size: 28,
      color: "#000",
      splitLine: true,
      options: $data.options1,
      isMask: "false",
      direction: "down"
    }),
    j: common_vendor.o((...args) => $options.setType && $options.setType(...args)),
    k: common_vendor.sr("typeSort", "740bffd5-2"),
    l: common_vendor.o(_ctx.tagClose),
    m: common_vendor.o(_ctx.sortItemClick),
    n: common_vendor.p({
      isCheckbox: false,
      minWidth: 750,
      radius: "0",
      background: "#fff",
      left: -325,
      size: 28,
      color: "#000",
      splitLine: true,
      options: $data.optionsType,
      isMask: "false",
      direction: "down"
    }),
    o: common_vendor.o((...args) => _ctx.setTime && _ctx.setTime(...args)),
    p: common_vendor.sr("timeSort", "740bffd5-3"),
    q: common_vendor.o(_ctx.tagClose),
    r: common_vendor.o(_ctx.sortItemClick),
    s: common_vendor.p({
      isCheckbox: false,
      minWidth: 750,
      radius: "0",
      background: "#fff",
      left: -30,
      size: 28,
      color: "#000",
      splitLine: true,
      options: _ctx.optionsTime,
      isMask: "false",
      direction: "down"
    }),
    t: common_vendor.f($data.alarmList, (item, index, i0) => {
      return {
        a: item.type == 1 ? $data.alarmPic1 : $data.alarmPic2,
        b: common_vendor.t(item.name),
        c: common_vendor.t(item.alarmName),
        d: common_vendor.n(item.type == 1 ? "isSerious" : "isSuit"),
        e: common_vendor.t(item.time),
        f: item.type == 1 ? 1 : "",
        g: index
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-740bffd5"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
