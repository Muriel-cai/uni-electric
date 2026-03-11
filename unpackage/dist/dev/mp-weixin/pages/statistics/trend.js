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
        title: "设备用电趋势"
        // shadow: "0px 8px 8px -4px #999",//阴影box-shadow样式
      },
      dayType: "1",
      dateSel: "",
      trendData: {},
      kwhData: {},
      lastDay: "1",
      nextDay: "",
      pickerType: 1,
      timeVisible: false,
      result: {
        result: ""
      },
      defaultProps: {
        label: "name",
        value: "id"
      },
      selectorList: [],
      opts: {
        color: ["#EA3535", "#FF9500"],
        // padding: [15,10,0,15],
        enableScroll: true,
        xAxis: {
          disableGrid: true,
          scrollShow: true,
          itemCount: 4
        },
        legend: {
          show: false
        },
        yAxis: {
          gridType: "solid",
          dashLength: 1
        },
        extra: {
          line: {
            type: "curve",
            width: 1,
            activeType: "hollow"
          }
        }
      },
      kwhopts: {
        color: ["#02B7DA", "#05CA00"],
        padding: [15, 15, 0, 5],
        enableScroll: false,
        legend: {},
        xAxis: {
          disableGrid: true
        },
        yAxis: {
          data: [{
            min: 0
          }]
        },
        extra: {
          column: {
            type: "group",
            width: "20",
            activeBgColor: "#000000",
            activeBgOpacity: 0.08,
            linearType: "opacity",
            seriesGap: 5,
            linearOpacity: 0.33,
            customColor: [
              "#F9FEF9",
              "#F9FEF9"
            ]
          }
        }
      },
      timeLine: [],
      dateList: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      column: [],
      listData: [
        {
          name: "设备1",
          0: "0",
          1: "2",
          2: ""
        },
        {
          name: "上东2",
          0: "1",
          1: "1",
          2: "0"
        }
      ],
      dateVisible: false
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
    this.setColumn();
    this.setNum();
    this.dateSel = common_index.parseTime(/* @__PURE__ */ new Date(), "{y}-{m}-{d}");
    this.nextDay = common_index.parseTime(/* @__PURE__ */ new Date(), "{d}");
  },
  onReady() {
    this.getTrendData();
    this.getkwhData();
  },
  methods: {
    nvBackTap() {
      console.log("返回按钮--");
    },
    setDayaType(type) {
      this.dayType = type;
    },
    dateSelect() {
      this.dateVisible = true;
    },
    onConfirmDate(res, type) {
      this.dateSel = res.value;
      this.dateVisible = false;
    },
    onCancelDate() {
      this.dateVisible = false;
    },
    // 日期选择
    setNum() {
      let self = this;
      const now = /* @__PURE__ */ new Date();
      let num = now.getDate(0) + 1;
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
    setColumn() {
      this.column = [];
      let num = 23;
      let firstRow = {
        name: "name",
        label: "对象/时间",
        width: 100,
        fixed: true,
        emptyString: "--"
      };
      this.column.push(firstRow);
      for (let i = 0; i < num; i++) {
        let row = {
          with: 60
        };
        row.label = i + ":00-" + i + ":59";
        row.name = i;
        this.timeLine.push(row.label);
        this.column.push(row);
      }
    },
    getTrendData() {
      setTimeout(() => {
        let res = {
          categories: this.timeLine,
          series: [
            {
              name: "目标值",
              data: [35, 36, 31, 33, 13, 34, 35, 36, 31, 33, 13, 34]
            },
            {
              name: "完成量",
              data: [18, 27, 21, 24, 6, 28, 35, 36, 24, 6, 28, 34]
            }
          ]
        };
        this.trendData = JSON.parse(JSON.stringify(res));
      }, 500);
    },
    timeSelect(type) {
      this.pickerType = type;
      this.timeVisible = true;
      if (type == 1) {
        this.selVal = this.lastDay;
      } else {
        this.selVal = this.nextDay;
      }
    },
    onConfirmTime(res, type) {
      if (this.pickerType == 1) {
        this.lastDay = res.value;
      } else {
        this.nextDay = res.value;
      }
      this.timeVisible = false;
    },
    onCancelTime() {
      this.timeVisible = false;
    },
    getkwhData() {
      setTimeout(() => {
        console.log("设备--getkwhData-");
        let res = {
          categories: ["设备1", "设备2"],
          series: [
            {
              name: "本月",
              data: [35, 36]
            },
            {
              name: "上月",
              data: [16, 11]
            }
          ]
        };
        this.kwhData = JSON.parse(JSON.stringify(res));
      }, 500);
    }
  }
};
if (!Array) {
  const _easycom_pyh_nv2 = common_vendor.resolveComponent("pyh-nv");
  const _easycom_qiun_data_charts2 = common_vendor.resolveComponent("qiun-data-charts");
  const _easycom_zb_table2 = common_vendor.resolveComponent("zb-table");
  const _easycom_w_picker2 = common_vendor.resolveComponent("w-picker");
  (_easycom_pyh_nv2 + _easycom_qiun_data_charts2 + _easycom_zb_table2 + _easycom_w_picker2)();
}
const _easycom_pyh_nv = () => "../../components/pyh-nv/pyh-nv.js";
const _easycom_qiun_data_charts = () => "../../uni_modules/qiun-data-charts/components/qiun-data-charts/qiun-data-charts.js";
const _easycom_zb_table = () => "../../uni_modules/zb-table/components/zb-table/zb-table.js";
const _easycom_w_picker = () => "../../components/w-picker/w-picker.js";
if (!Math) {
  (_easycom_pyh_nv + _easycom_qiun_data_charts + _easycom_zb_table + _easycom_w_picker)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("nv", "9d9e0484-0"),
    b: common_vendor.o($options.nvBackTap),
    c: common_vendor.p({
      config: $data.nvConfig
    }),
    d: $options.pageTop + "px",
    e: $data.dayType == "1" ? 1 : "",
    f: common_vendor.o(($event) => $options.setDayaType(1)),
    g: $data.dayType == "2" ? 1 : "",
    h: common_vendor.o(($event) => $options.setDayaType(2)),
    i: common_vendor.t($data.dateSel),
    j: common_vendor.o((...args) => $options.dateSelect && $options.dateSelect(...args)),
    k: common_vendor.p({
      type: "line",
      opts: $data.opts,
      chartData: $data.trendData,
      ontouch: true
    }),
    l: common_vendor.o(_ctx.rowClick),
    m: common_vendor.o(_ctx.buttonEdit),
    n: common_vendor.o(_ctx.dele),
    o: common_vendor.p({
      ["show-header"]: true,
      columns: $data.column,
      stripe: false,
      fit: false,
      ["summary-method"]: _ctx.getSummaries,
      border: true,
      data: $data.listData
    }),
    p: common_vendor.sr("date", "9d9e0484-3"),
    q: common_vendor.o(($event) => $options.onConfirmDate($event, "date")),
    r: common_vendor.o($options.onCancelDate),
    s: common_vendor.p({
      visible: $data.dateVisible,
      mode: "date",
      startYear: "2017",
      endYear: "2029",
      current: true,
      themeColor: "#02B7DA",
      fields: "day",
      ["disabled-after"]: false
    }),
    t: common_vendor.t($data.lastDay),
    v: common_vendor.o(($event) => $options.timeSelect(1)),
    w: common_vendor.t($data.nextDay),
    x: common_vendor.o(($event) => $options.timeSelect(2)),
    y: common_vendor.p({
      type: "column",
      opts: $data.kwhopts,
      chartData: $data.kwhData,
      ontouch: true
    }),
    z: common_vendor.sr("date", "9d9e0484-5"),
    A: common_vendor.o(($event) => $options.onConfirmDate($event, "date")),
    B: common_vendor.o($options.onCancelDate),
    C: common_vendor.p({
      visible: $data.dateVisible,
      mode: "date",
      startYear: "2017",
      endYear: "2045",
      current: true,
      themeColor: "#02B7DA",
      fields: "day",
      ["disabled-after"]: false
    }),
    D: common_vendor.sr("selector", "9d9e0484-6"),
    E: common_vendor.o(($event) => $options.onConfirmTime($event, "selector")),
    F: common_vendor.o($options.onCancelTime),
    G: common_vendor.p({
      visible: $data.timeVisible,
      value: "selVal",
      mode: "selector",
      ["default-type"]: "name",
      themeColor: "#02B7DA",
      ["default-props"]: $data.defaultProps,
      options: $data.selectorList
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9d9e0484"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
