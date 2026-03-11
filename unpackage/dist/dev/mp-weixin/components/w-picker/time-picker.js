"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      pickVal: [],
      range: {},
      checkObj: {}
    };
  },
  props: {
    itemHeight: {
      type: String,
      default: "44px"
    },
    value: {
      type: [String, Array, Number],
      default: ""
    },
    current: {
      //是否默认选中当前日期
      type: Boolean,
      default: false
    },
    second: {
      type: Boolean,
      default: true
    }
  },
  watch: {
    value(val) {
      this.initData();
    }
  },
  created() {
    this.initData();
  },
  methods: {
    formatNum(n) {
      return Number(n) < 10 ? "0" + Number(n) : Number(n) + "";
    },
    checkValue(value) {
      let strReg = /^\d{2}:\d{2}:\d{2}$/, example = "18:00:05";
      if (!strReg.test(value)) {
        console.log(new Error("请传入与mode、fields匹配的value值，例value=" + example));
      }
      return strReg.test(value);
    },
    resetData(year, month, day, hour, minute) {
      let curDate = this.getCurrenDate();
      this.current;
      curDate.curHour;
      curDate.curMinute;
      curDate.curSecond;
      for (let hour2 = 0; hour2 < 24; hour2++) {
        hours.push(this.formatNum(hour2));
      }
      for (let minute2 = 0; minute2 < 60; minute2++) {
        minutes.push(this.formatNum(minute2));
      }
      for (let second = 0; second < 60; second++) {
        seconds.push(this.formatNum(second));
      }
      return {
        hours,
        minutes,
        seconds
      };
    },
    getData(curDate) {
      let hours2 = [], minutes2 = [], seconds2 = [];
      this.current;
      this.disabledAfter;
      this.fields;
      curDate.curHour;
      curDate.curMinute;
      curDate.curSecond;
      for (let hour = 0; hour < 24; hour++) {
        hours2.push(this.formatNum(hour));
      }
      for (let minute = 0; minute < 60; minute++) {
        minutes2.push(this.formatNum(minute));
      }
      for (let second = 0; second < 60; second++) {
        seconds2.push(this.formatNum(second));
      }
      return this.second ? {
        hours: hours2,
        minutes: minutes2,
        seconds: seconds2
      } : {
        hours: hours2,
        minutes: minutes2
      };
    },
    getCurrenDate() {
      let curDate = /* @__PURE__ */ new Date();
      let curHour = curDate.getHours();
      let curMinute = curDate.getMinutes();
      let curSecond = curDate.getSeconds();
      return this.second ? {
        curHour,
        curMinute,
        curSecond
      } : {
        curHour,
        curMinute
      };
    },
    getDval() {
      let value = this.value;
      this.fields;
      let dVal = null;
      let aDate = /* @__PURE__ */ new Date();
      let hour = this.formatNum(aDate.getHours());
      let minute = this.formatNum(aDate.getMinutes());
      let second = this.formatNum(aDate.getSeconds());
      if (value) {
        let flag = this.checkValue(value);
        if (!flag) {
          dVal = [hour, minute, second];
        } else {
          dVal = value ? value.split(":") : [];
        }
      } else {
        dVal = this.second ? [hour, minute, second] : [hour, minute];
      }
      return dVal;
    },
    initData() {
      let curDate = this.getCurrenDate();
      let dateData = this.getData(curDate);
      let pickVal = [], obj = {}, full = "", result = "", hour = "", minute = "", second = "";
      let dVal = this.getDval();
      let curFlag = this.current;
      let disabledAfter = this.disabledAfter;
      let hours2 = dateData.hours;
      let minutes2 = dateData.minutes;
      let seconds2 = dateData.seconds;
      let defaultArr = this.second ? [
        dVal[0] && hours2.indexOf(dVal[0]) != -1 ? hours2.indexOf(dVal[0]) : 0,
        dVal[1] && minutes2.indexOf(dVal[1]) != -1 ? minutes2.indexOf(dVal[1]) : 0,
        dVal[2] && seconds2.indexOf(dVal[2]) != -1 ? seconds2.indexOf(dVal[2]) : 0
      ] : [
        dVal[0] && hours2.indexOf(dVal[0]) != -1 ? hours2.indexOf(dVal[0]) : 0,
        dVal[1] && minutes2.indexOf(dVal[1]) != -1 ? minutes2.indexOf(dVal[1]) : 0
      ];
      pickVal = disabledAfter ? defaultArr : curFlag ? this.second ? [
        hours2.indexOf(this.formatNum(curDate.curHour)),
        minutes2.indexOf(this.formatNum(curDate.curMinute)),
        seconds2.indexOf(this.formatNum(curDate.curSecond))
      ] : [
        hours2.indexOf(this.formatNum(curDate.curHour)),
        minutes2.indexOf(this.formatNum(curDate.curMinute))
      ] : defaultArr;
      this.range = dateData;
      this.checkObj = obj;
      hour = dVal[0] ? dVal[0] : hours2[0];
      minute = dVal[1] ? dVal[1] : minutes2[0];
      if (this.second)
        second = dVal[2] ? dVal[0] : seconds2[0];
      result = this.second ? `${hour + ":" + minute + ":" + second}` : `${hour + ":" + minute}`;
      full = this.second ? `${hour + ":" + minute + ":" + second}` : `${hour + ":" + minute + ":00"}`;
      this.$nextTick(() => {
        this.pickVal = pickVal;
      });
      this.$emit("change", {
        result,
        value: full,
        obj
      });
    },
    handlerChange(e) {
      let arr = [...e.detail.value];
      let data = this.range;
      let hour = "", minute = "", second = "", result = "", full = "", obj = {};
      hour = arr[0] || arr[0] == 0 ? data.hours[arr[0]] || data.hours[data.hours.length - 1] : "";
      minute = arr[1] || arr[1] == 0 ? data.minutes[arr[1]] || data.minutes[data.minutes.length - 1] : "";
      if (this.second)
        second = arr[2] || arr[2] == 0 ? data.seconds[arr[2]] || data.seconds[data.seconds.length - 1] : "";
      obj = this.second ? {
        hour,
        minute,
        second
      } : {
        hour,
        minute
      };
      this.checkObj = obj;
      result = this.second ? `${hour + ":" + minute + ":" + second}` : `${hour + ":" + minute}`;
      full = this.second ? `${hour + ":" + minute + ":" + second}` : `${hour + ":" + minute + ":00"}`;
      this.$emit("change", {
        result,
        value: full,
        obj
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.range.hours, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: index
      };
    }),
    b: common_vendor.f($data.range.minutes, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: index
      };
    }),
    c: $props.second
  }, $props.second ? {
    d: common_vendor.f($data.range.seconds, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: index
      };
    })
  } : {}, {
    e: $props.itemHeight,
    f: $data.pickVal,
    g: common_vendor.o((...args) => $options.handlerChange && $options.handlerChange(...args))
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
