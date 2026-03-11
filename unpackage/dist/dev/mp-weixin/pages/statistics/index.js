"use strict";
const common_vendor = require("../../common/vendor.js");
const common_index = require("../../common/index.js");
const wPicker = () => "../../components/w-picker/w-picker.js";
const _sfc_main = {
  components: {
    wPicker
  },
  data() {
    return {
      nvConfig: {
        title: "用电统计",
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
      pickerType: 1,
      dateVisible: false,
      result: {
        result: ""
      },
      defaultProps: {
        label: "name",
        value: "id"
      },
      selectorList: [],
      selVal: "",
      levelNum: "110",
      lastDay: "1",
      nextDay: "",
      lastNum: "22.00",
      nextNum: "15656.23",
      lastMonthPic: "../../static/img/lastMonth.png",
      currentMonthPic: "../../static/img/currentMonth.png",
      lineData: [{
        name: "线路1",
        id: "546432121163",
        state: 1,
        //0 分闸 1 合闸
        evTotalNum: 2451.56,
        lastMonthNum: 30,
        currentMonthNum: 32.5
      }]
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
    this.setNum();
    this.nextDay = common_index.parseTime(/* @__PURE__ */ new Date(), "{d}");
  },
  methods: {
    nvBackTap(e) {
      console.log(e);
    },
    setNum() {
      let self = this;
      const now = /* @__PURE__ */ new Date();
      let num = now.getDate(0) + 1;
      console.log(now.getDate(0), "===now.getDate()", num);
      self.selectorList = [];
      for (let i = 1; i < num; i++) {
        (function(j) {
          let row = {};
          row.name = j + "号";
          row.id = j;
          self.selectorList.push(row);
        })(i);
      }
    },
    toTrend() {
      common_vendor.index.navigateTo({
        url: "/pages/statistics/trend"
      });
    },
    dateSelect(type) {
      this.pickerType = type;
      this.dateVisible = true;
      if (type == 1) {
        this.selVal = this.lastDay;
      } else {
        this.selVal = this.nextDay;
      }
    },
    onConfirm(res, type) {
      console.log(res);
      if (this.pickerType == 1) {
        this.lastDay = res.value;
      } else {
        this.nextDay = res.value;
      }
      this.dateVisible = false;
    },
    onCancel() {
      this.dateVisible = false;
    }
  }
};
if (!Array) {
  const _easycom_pyh_nv2 = common_vendor.resolveComponent("pyh-nv");
  const _easycom_uni_col2 = common_vendor.resolveComponent("uni-col");
  const _easycom_uni_row2 = common_vendor.resolveComponent("uni-row");
  const _easycom_w_picker2 = common_vendor.resolveComponent("w-picker");
  (_easycom_pyh_nv2 + _easycom_uni_col2 + _easycom_uni_row2 + _easycom_w_picker2)();
}
const _easycom_pyh_nv = () => "../../components/pyh-nv/pyh-nv.js";
const _easycom_uni_col = () => "../../uni_modules/uni-row/components/uni-col/uni-col.js";
const _easycom_uni_row = () => "../../uni_modules/uni-row/components/uni-row/uni-row.js";
const _easycom_w_picker = () => "../../components/w-picker/w-picker.js";
if (!Math) {
  (_easycom_pyh_nv + _easycom_uni_col + _easycom_uni_row + _easycom_w_picker)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("nv", "6e199430-0"),
    b: common_vendor.o($options.nvBackTap),
    c: common_vendor.p({
      config: $data.nvConfig
    }),
    d: $options.pageTop + "px",
    e: common_vendor.o((...args) => _ctx.to && _ctx.to(...args)),
    f: common_vendor.t($data.lastDay),
    g: common_vendor.o(($event) => $options.dateSelect(1)),
    h: common_vendor.t($data.nextDay),
    i: common_vendor.o(($event) => $options.dateSelect(2)),
    j: $data.lastMonthPic,
    k: common_vendor.t($data.lastDay),
    l: common_vendor.t($data.nextDay),
    m: common_vendor.t($data.lastNum),
    n: common_vendor.p({
      span: 12
    }),
    o: $data.currentMonthPic,
    p: common_vendor.t($data.lastDay),
    q: common_vendor.t($data.nextDay),
    r: common_vendor.t($data.nextNum),
    s: common_vendor.p({
      span: 12
    }),
    t: common_vendor.f($data.lineData, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.evTotalNum),
        c: common_vendor.t(item.id),
        d: common_vendor.t(item.state > 0 ? "已分闸" : "已合闸"),
        e: common_vendor.n(item.state > 0 ? "isSuit" : "isSerious"),
        f: common_vendor.t(item.lastMonthNum),
        g: common_vendor.t(item.currentMonthNum),
        h: common_vendor.o((...args) => $options.toTrend && $options.toTrend(...args), index),
        i: index
      };
    }),
    v: common_vendor.t($data.lastDay),
    w: common_vendor.t($data.nextDay),
    x: common_vendor.t($data.lastDay),
    y: common_vendor.t($data.nextDay),
    z: common_vendor.sr("selector", "6e199430-4"),
    A: common_vendor.o(($event) => $options.onConfirm($event, "selector")),
    B: common_vendor.o($options.onCancel),
    C: common_vendor.p({
      visible: $data.dateVisible,
      value: "selVal",
      mode: "selector",
      ["default-type"]: "name",
      themeColor: "#02B7DA",
      ["default-props"]: $data.defaultProps,
      options: $data.selectorList
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6e199430"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
