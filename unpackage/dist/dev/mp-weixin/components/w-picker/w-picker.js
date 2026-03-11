"use strict";
const common_vendor = require("../../common/vendor.js");
const datePicker = () => "./date-picker.js";
const rangePicker = () => "./range-picker.js";
const halfPicker = () => "./half-picker.js";
const shorttermPicker = () => "./shortterm-picker.js";
const timePicker = () => "./time-picker.js";
const selectorPicker = () => "./selector-picker.js";
const regionPicker = () => "./region-picker.js";
const linkagePicker = () => "./linkage-picker.js";
const _sfc_main = {
  name: "w-picker",
  components: {
    datePicker,
    rangePicker,
    halfPicker,
    timePicker,
    selectorPicker,
    shorttermPicker,
    regionPicker,
    linkagePicker
  },
  props: {
    mode: {
      type: String,
      default: "date"
    },
    value: {
      //默认值
      type: [String, Array, Number],
      default: ""
    },
    current: {
      //是否默认显示当前时间，如果是，传的默认值将失效
      type: Boolean,
      default: false
    },
    themeColor: {
      //确认按钮主题颜色
      type: String,
      default: "#f5a200"
    },
    fields: {
      //日期颗粒度:year、month、day、hour、minute、second
      type: String,
      default: "date"
    },
    disabledAfter: {
      //是否禁用当前之后的日期
      type: Boolean,
      default: false
    },
    second: {
      //time-picker是否显示秒
      type: Boolean,
      default: true
    },
    options: {
      //selector,region数据源
      type: [Array, Object],
      default() {
        return [];
      }
    },
    defaultProps: {
      //selector,linkagle字段转换配置
      type: Object,
      default() {
        return {
          label: "label",
          value: "value",
          children: "children"
        };
      }
    },
    defaultType: {
      type: String,
      default: "label"
    },
    hideArea: {
      //mode=region时，是否隐藏区县列
      type: Boolean,
      default: false
    },
    level: {
      //多级联动层级，表示几级联动,区间2-4;
      type: [Number, String],
      default: 2
    },
    timeout: {
      //是否开启点击延迟,当快速滚动 还没有滚动完毕点击关闭时得到的值是不准确的
      type: Boolean,
      default: false
    },
    expand: {
      //mode=shortterm 默认往后拓展天数
      type: [Number, String],
      default: 30
    },
    startYear: {
      type: [String, Number],
      default: 1970
    },
    endYear: {
      type: [String, Number],
      default: (/* @__PURE__ */ new Date()).getFullYear()
    },
    visible: {
      type: Boolean,
      default: false
    }
  },
  created() {
    this.createKey = Math.random() * 1e3;
  },
  data() {
    return {
      itemHeight: `height: ${common_vendor.index.upx2px(88)}px;`,
      result: {},
      confirmFlag: true
    };
  },
  methods: {
    touchStart() {
      if (this.timeout) {
        this.confirmFlag = false;
      }
    },
    touchEnd() {
      if (this.timeout) {
        setTimeout(() => {
          this.confirmFlag = true;
        }, 500);
      }
    },
    handlerChange(res) {
      this.result = { ...res };
    },
    show() {
      this.$emit("update:visible", true);
    },
    hide() {
      this.$emit("update:visible", false);
    },
    onCancel(res) {
      this.$emit("update:visible", false);
      this.$emit("cancel");
    },
    pickerConfirm() {
      if (!this.confirmFlag) {
        return;
      }
      this.$emit("confirm", this.result);
      this.$emit("update:visible", false);
    }
  }
};
if (!Array) {
  const _component_date_picker = common_vendor.resolveComponent("date-picker");
  const _component_range_picker = common_vendor.resolveComponent("range-picker");
  const _component_half_picker = common_vendor.resolveComponent("half-picker");
  const _component_shortterm_picker = common_vendor.resolveComponent("shortterm-picker");
  const _component_time_picker = common_vendor.resolveComponent("time-picker");
  const _component_selector_picker = common_vendor.resolveComponent("selector-picker");
  const _component_region_picker = common_vendor.resolveComponent("region-picker");
  const _component_linkage_picker = common_vendor.resolveComponent("linkage-picker");
  (_component_date_picker + _component_range_picker + _component_half_picker + _component_shortterm_picker + _component_time_picker + _component_selector_picker + _component_region_picker + _component_linkage_picker)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.visible ? 1 : "",
    b: common_vendor.o((...args) => $options.onCancel && $options.onCancel(...args)),
    c: common_vendor.o(() => {
    }),
    d: common_vendor.o((...args) => $options.onCancel && $options.onCancel(...args)),
    e: $props.themeColor,
    f: common_vendor.o((...args) => $options.pickerConfirm && $options.pickerConfirm(...args)),
    g: common_vendor.o(() => {
    }),
    h: $props.mode == "date"
  }, $props.mode == "date" ? {
    i: common_vendor.o($options.handlerChange),
    j: common_vendor.o($options.touchStart),
    k: common_vendor.o($options.touchEnd),
    l: common_vendor.p({
      startYear: $props.startYear,
      endYear: $props.endYear,
      value: $props.value,
      fields: $props.fields,
      ["item-height"]: $data.itemHeight,
      current: $props.current,
      ["disabled-after"]: $props.disabledAfter
    })
  } : {}, {
    m: $props.mode == "range"
  }, $props.mode == "range" ? {
    n: common_vendor.o($options.handlerChange),
    o: common_vendor.o($options.touchStart),
    p: common_vendor.o($options.touchEnd),
    q: common_vendor.p({
      startYear: $props.startYear,
      endYear: $props.endYear,
      value: $props.value,
      ["item-height"]: $data.itemHeight,
      current: $props.current
    })
  } : {}, {
    r: $props.mode == "half"
  }, $props.mode == "half" ? {
    s: common_vendor.o($options.handlerChange),
    t: common_vendor.o($options.touchStart),
    v: common_vendor.o($options.touchEnd),
    w: common_vendor.p({
      startYear: $props.startYear,
      endYear: $props.endYear,
      value: $props.value,
      ["item-height"]: $data.itemHeight,
      current: $props.current,
      ["disabled-after"]: $props.disabledAfter
    })
  } : {}, {
    x: $props.mode == "shortTerm"
  }, $props.mode == "shortTerm" ? {
    y: common_vendor.o($options.handlerChange),
    z: common_vendor.o($options.touchStart),
    A: common_vendor.o($options.touchEnd),
    B: common_vendor.p({
      startYear: $props.startYear,
      endYear: $props.endYear,
      value: $props.value,
      ["item-height"]: $data.itemHeight,
      current: $props.current,
      expand: "60",
      ["disabled-after"]: $props.disabledAfter
    })
  } : {}, {
    C: $props.mode == "time"
  }, $props.mode == "time" ? {
    D: common_vendor.o($options.handlerChange),
    E: common_vendor.o($options.touchStart),
    F: common_vendor.o($options.touchEnd),
    G: common_vendor.p({
      value: $props.value,
      ["item-height"]: $data.itemHeight,
      current: $props.current,
      ["disabled-after"]: $props.disabledAfter,
      second: $props.second
    })
  } : {}, {
    H: $props.mode == "selector"
  }, $props.mode == "selector" ? {
    I: common_vendor.o($options.handlerChange),
    J: common_vendor.o($options.touchStart),
    K: common_vendor.o($options.touchEnd),
    L: common_vendor.p({
      value: $props.value,
      ["item-height"]: $data.itemHeight,
      options: $props.options,
      ["default-type"]: $props.defaultType,
      ["default-props"]: $props.defaultProps
    })
  } : {}, {
    M: $props.mode == "region"
  }, $props.mode == "region" ? {
    N: common_vendor.o($options.handlerChange),
    O: common_vendor.o($options.touchStart),
    P: common_vendor.o($options.touchEnd),
    Q: common_vendor.p({
      value: $props.value,
      ["hide-area"]: $props.hideArea,
      ["default-type"]: $props.defaultType,
      ["item-height"]: $data.itemHeight
    })
  } : {}, {
    R: $props.mode == "linkage"
  }, $props.mode == "linkage" ? {
    S: common_vendor.o($options.handlerChange),
    T: common_vendor.o($options.touchStart),
    U: common_vendor.o($options.touchEnd),
    V: common_vendor.p({
      value: $props.value,
      options: $props.options,
      level: $props.level,
      ["default-type"]: $props.defaultType,
      ["default-props"]: $props.defaultProps,
      ["item-height"]: $data.itemHeight
    })
  } : {}, {
    W: $props.visible ? 1 : "",
    X: _ctx.createKey,
    Y: _ctx.createKey
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
