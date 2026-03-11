"use strict";
const common_vendor = require("../../common/vendor.js");
const fuiInput = () => "../../components/firstui/fui-input/fui-input.js";
const fuiList = () => "../../components/firstui/fui-list/fui-list.js";
const fuiListCell = () => "../../components/firstui/fui-list-cell/fui-list-cell.js";
const _sfc_main = {
  components: {
    fuiInput,
    fuiList,
    fuiListCell
  },
  data() {
    return {
      nvConfig: {
        title: "选择线路",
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
      eqNameActive: "当前设备名称",
      eqList: [
        {
          name: "测试111",
          id: "111"
        },
        {
          name: "测试222",
          id: "222"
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
    nvBackTap(e) {
      console.log(e);
    }
  }
};
if (!Array) {
  const _easycom_pyh_nv2 = common_vendor.resolveComponent("pyh-nv");
  const _easycom_fui_input2 = common_vendor.resolveComponent("fui-input");
  const _easycom_fui_list_cell2 = common_vendor.resolveComponent("fui-list-cell");
  const _easycom_fui_list2 = common_vendor.resolveComponent("fui-list");
  (_easycom_pyh_nv2 + _easycom_fui_input2 + _easycom_fui_list_cell2 + _easycom_fui_list2)();
}
const _easycom_pyh_nv = () => "../../components/pyh-nv/pyh-nv.js";
const _easycom_fui_input = () => "../../components/firstui/fui-input/fui-input.js";
const _easycom_fui_list_cell = () => "../../components/firstui/fui-list-cell/fui-list-cell.js";
const _easycom_fui_list = () => "../../components/firstui/fui-list/fui-list.js";
if (!Math) {
  (_easycom_pyh_nv + _easycom_fui_input + _easycom_fui_list_cell + _easycom_fui_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("nv", "36c0bb33-0"),
    b: common_vendor.o($options.nvBackTap),
    c: common_vendor.p({
      config: $data.nvConfig
    }),
    d: $options.pageTop + "px",
    e: common_vendor.t($data.eqName),
    f: common_vendor.o((...args) => _ctx.toEqList && _ctx.toEqList(...args)),
    g: common_vendor.o((...args) => _ctx.getMore && _ctx.getMore(...args)),
    h: common_vendor.o((...args) => _ctx.add && _ctx.add(...args)),
    i: common_vendor.o(($event) => _ctx.text = $event),
    j: common_vendor.p({
      bottomLeft: 0,
      placeholder: "请输入设备号或者设备名称",
      radius: "15",
      inputBorder: "true",
      borderColor: "#666",
      padding: ["10rpx", "22rpx"],
      placeholderStyle: {
        "font-size": "24rpx",
        "line-height": "24rpx"
      },
      modelValue: _ctx.text
    }),
    k: common_vendor.t($data.eqNameActive),
    l: common_vendor.f($data.eqList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: "36c0bb33-3-" + i0 + ",36c0bb33-2"
      };
    }),
    m: common_vendor.p({
      arrow: true,
      padding: ["20rpx", "22rpx"]
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-36c0bb33"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
